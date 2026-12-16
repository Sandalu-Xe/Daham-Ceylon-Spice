import assert from 'node:assert/strict';
import test from 'node:test';
import { submitInquiry } from '../src/services/inquiries';

test('submits named fields and accepts the provider success response', async (context) => {
  const fetchMock = context.mock.method(
    globalThis,
    'fetch',
    async (url: string | URL | Request, options?: RequestInit) => {
      assert.equal(url, '/api/inquiries');
      assert.equal(options?.method, 'POST');
      const body = JSON.parse(String(options?.body));
      assert.equal(body.email, 'test@example.com');
      assert.equal(body.message, 'Bulk inquiry');
      return new Response(JSON.stringify({ success: true }));
    },
  );
  await submitInquiry({ email: ' test@example.com ', message: ' Bulk inquiry ' });
  assert.equal(fetchMock.mock.callCount(), 1);
});

test('rejects failed and unconfirmed submissions rather than showing false success', async (context) => {
  context.mock.method(globalThis, 'fetch', async () => new Response('{}', { status: 503 }));
  await assert.rejects(submitInquiry({ email: 'test@example.com', message: 'Test' }));
  context.mock.restoreAll();
  context.mock.method(
    globalThis,
    'fetch',
    async () => new Response(JSON.stringify({ success: false })),
  );
  await assert.rejects(submitInquiry({ email: 'test@example.com', message: 'Test' }));
});

test('invalid input never sends a request', async (context) => {
  const fetchMock = context.mock.method(globalThis, 'fetch', async () => new Response('{}'));
  await assert.rejects(submitInquiry({ email: 'test@example.com', message: '   ' }));
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('passes cancellation through to fetch', async (context) => {
  const controller = new AbortController();
  controller.abort();
  context.mock.method(
    globalThis,
    'fetch',
    async (_url: string | URL | Request, options?: RequestInit) => {
      assert.equal(options?.signal, controller.signal);
      options?.signal?.throwIfAborted();
      return new Response('{}');
    },
  );
  await assert.rejects(
    submitInquiry({ email: 'test@example.com', message: 'Test' }, controller.signal),
  );
});
