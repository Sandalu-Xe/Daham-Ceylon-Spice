/** Optimized card images; full-resolution sources remain available in the preview. */
export function productThumbnail(image: string, width: 480 | 960 = 480): string {
  return image.replace('/images/', '/images/optimized/').replace(/\.png$/, `-${width}.webp`);
}

export function productSrcSet(image: string): string {
  return `${productThumbnail(image, 480)} 480w, ${productThumbnail(image, 960)} 960w`;
}
