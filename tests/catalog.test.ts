import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import test from 'node:test';
import { products } from '../src/data/products';
import { galleryImages } from '../src/data/gallery';
import { certificates } from '../src/data/certificates';
import { productThumbnail } from '../src/utils/productImages';
import { navigation, whatsappInquiryUrl } from '../src/config/site';

const assetPath = (url: string) => resolve('public', url.slice(1));

test('catalog preserves all products with unique IDs, names and source images', () => {
  assert.equal(products.length, 15);
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  assert.equal(new Set(products.map((p) => p.title)).size, products.length);
  const photos = products.flatMap((p) => p.images ?? [p.image]);
  assert.equal(photos.length, 23);
  const hashes = photos.map((photo) =>
    createHash('sha256')
      .update(readFileSync(assetPath(photo)))
      .digest('hex'),
  );
  assert.equal(new Set(hashes).size, photos.length);
  for (const product of products) {
    if (product.images) assert.equal(product.image, product.images[0]);
  }
});

test('every product image has both responsive thumbnails and full-resolution source', () => {
  for (const product of products)
    for (const photo of product.images ?? [product.image]) {
      for (const url of [
        photo,
        productThumbnail(photo, 320),
        productThumbnail(photo, 480),
        productThumbnail(photo, 960),
      ]) {
        assert.ok(existsSync(assetPath(url)), `Missing ${url}`);
      }
    }
  for (const certificate of certificates) {
    assert.ok(existsSync(assetPath(certificate.url)));
    assert.ok(existsSync(assetPath(certificate.preview)));
  }
  assert.ok(existsSync(assetPath('/assets/images/optimized/logo-192.webp')));
});

test('API gallery uses the same catalog and has no remote placeholder photos', () => {
  assert.deepEqual(
    galleryImages.map((image) => image.id),
    products.map((product) => product.id),
  );
  assert.ok(galleryImages.every((image) => image.url.startsWith('/assets/images/')));
});

test('navigation contains gallery and certifications; inquiry messages are URL-encoded', () => {
  assert.ok(navigation.some((link) => link.href === '/gallery'));
  assert.ok(navigation.some((link) => link.href === '/certification'));
  const title = 'Spice & Pepper #1';
  assert.equal(
    new URL(whatsappInquiryUrl(title)).searchParams.get('text'),
    `Inquiry about ${title}`,
  );
});
