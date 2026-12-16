import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanLegacyRoute } from '../src/utils/legacyRoutes';

test('old shared hash links retain the route and query when converted to clean URLs', () => {
  assert.equal(cleanLegacyRoute('#/collection'), '/collection');
  assert.equal(cleanLegacyRoute('#/gallery?product=cinnamon'), '/gallery?product=cinnamon');
  assert.equal(cleanLegacyRoute('#/'), '/');
  assert.equal(cleanLegacyRoute('#contact'), null);
  assert.equal(cleanLegacyRoute(''), null);
});

test('hash migration cannot redirect to an external host', () => {
  assert.equal(cleanLegacyRoute('#//example.com'), null);
  assert.equal(cleanLegacyRoute('#/\\example.com'), null);
});
