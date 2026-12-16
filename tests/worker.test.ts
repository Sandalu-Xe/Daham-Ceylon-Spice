import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../worker/index';
import { galleryImages } from '../src/data/gallery';

const env = { ASSETS: { fetch: async () => new Response('static asset') } };
const request = (path: string, method = 'GET') =>
  new Request(`https://example.com${path}`, { method });

test('Worker returns the full product catalog for GET and headers only for HEAD', async () => {
  const response = await worker.fetch(request('/api/images'), env);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /application\/json/);
  assert.deepEqual(await response.json(), galleryImages);
  const head = await worker.fetch(request('/api/images', 'HEAD'), env);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
});

test('Worker rejects writes and returns JSON 404 for unknown API routes', async () => {
  const response = await worker.fetch(request('/api/images', 'POST'), env);
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET, HEAD');
  const missing = await worker.fetch(request('/api/missing'), env);
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: 'Not found' });
});

test('Worker delegates website and image requests to the static asset binding', async () => {
  for (const path of ['/', '/gallery', '/assets/images/curry-powder.png']) {
    let received: Request | undefined;
    const original = request(path);
    const response = await worker.fetch(original, {
      ASSETS: {
        fetch: async (value) => {
          received = value;
          return new Response('asset');
        },
      },
    });
    assert.equal(received, original);
    assert.equal(await response.text(), 'asset');
  }
});
