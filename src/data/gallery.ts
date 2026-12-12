import { products } from './products';

/** Shared by the local Express endpoint and the deployed serverless endpoint. */
export const galleryImages = products.map((product) => ({
  id: product.id,
  url: product.image,
  images: product.images ?? [product.image],
  title: product.title,
  description: product.description,
  category: 'Spices',
}));
