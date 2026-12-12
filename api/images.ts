import type { Request, Response } from 'express';
import { galleryImages } from '../src/data/gallery';

export default function handler(_request: Request, response: Response) {
  response.status(200).json(galleryImages);
}
