import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../worker/index';

const env = {
  ASSETS: { fetch: async () => new Response('asset') },
  RESEND_API_KEY: 'test-placeholder',
  INQUIRY_FROM: 'Daham Ceylon Spice <inquiries@dahamceylonspices.com>',
  INQUIRY_RATE_LIMIT: { limit: async () => ({ success: true }) },
};
const request = (
  body: unknown = { email: 'customer@example.com', message: 'Bulk cinnamon order' },
) =>
  new Request('https://dahamceylonspices.com/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://dahamceylonspices.com' },
    body: JSON.stringify(body),
  });

test('inquiries send only to business Gmail with customer Reply-To and plain-text content', async (context) => {
  const fetchMock = context.mock.method(
    globalThis,
    'fetch',
    async (url: string | URL | Request, options?: RequestInit) => {
      assert.equal(url, 'https://api.resend.com/emails');
      assert.equal(new Headers(options?.headers).get('Authorization'), 'Bearer test-placeholder');
      const body = JSON.parse(String(options?.body));
      assert.deepEqual(body.to, ['dahamceylonspice@gmail.com']);
      assert.equal(body.from, env.INQUIRY_FROM);
      assert.equal(body.reply_to, 'customer@example.com');
      assert.ok(body.text.includes('<script>plain text only</script>'));
      assert.equal(body.html, undefined);
      return Response.json({ id: 'mock-email-id' });
    },
  );
  const response = await worker.fetch(
    request({
      email: ' customer@example.com ',
      message: '<script>plain text only</script>',
      to: ['attacker@example.com'],
      from: 'attacker@example.com',
    }),
    env,
  );
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(fetchMock.mock.callCount(), 1);
});

test('invalid email, empty message, malformed JSON, and oversized bodies never send', async (context) => {
  const fetchMock = context.mock.method(globalThis, 'fetch', async () =>
    Response.json({ id: 'unexpected' }),
  );
  for (const body of [
    null,
    {},
    { email: 'bad', message: 'hello' },
    { email: 'x@example.com\r\nBcc:a@b.com', message: 'hello' },
    { email: 'x@example.com', message: ' ' },
    { email: 'x@example.com', message: 'x'.repeat(5001) },
  ]) {
    assert.equal((await worker.fetch(request(body), env)).status, 400);
  }
  const malformed = new Request(request().url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{',
  });
  assert.equal((await worker.fetch(malformed, env)).status, 400);
  assert.equal(
    (await worker.fetch(request({ email: 'x@example.com', message: 'x'.repeat(25000) }), env))
      .status,
    413,
  );
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('method, origin, content type, missing credentials, and rate limit are enforced', async (context) => {
  const fetchMock = context.mock.method(globalThis, 'fetch', async () =>
    Response.json({ id: 'unexpected' }),
  );
  assert.equal((await worker.fetch(new Request(request().url), env)).status, 405);
  const foreign = request();
  foreign.headers.set('Origin', 'https://example.net');
  assert.equal((await worker.fetch(foreign, env)).status, 403);
  const form = request();
  form.headers.set('Content-Type', 'text/plain');
  assert.equal((await worker.fetch(form, env)).status, 415);
  assert.equal((await worker.fetch(request(), { ...env, RESEND_API_KEY: undefined })).status, 503);
  const limited = await worker.fetch(request(), {
    ...env,
    INQUIRY_RATE_LIMIT: { limit: async () => ({ success: false }) },
  });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '60');
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('Resend errors, incomplete confirmations, and network failures never report success', async (context) => {
  for (const response of [
    Response.json({ message: 'private provider error' }, { status: 403 }),
    Response.json({}),
    Response.json({ id: '' }),
  ]) {
    context.mock.method(globalThis, 'fetch', async () => response);
    const result = await worker.fetch(request(), env);
    assert.equal(result.status, 502);
    assert.ok(!(await result.text()).includes('private provider error'));
    context.mock.restoreAll();
  }
  context.mock.method(globalThis, 'fetch', async () => {
    throw new Error('timeout');
  });
  assert.equal((await worker.fetch(request(), env)).status, 502);
});
