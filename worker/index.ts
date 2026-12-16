import { galleryImages } from '../src/data/gallery';
import { handleInquiry, type InquiryEnv } from './inquiries';

interface Env extends InquiryEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/inquiries') return handleInquiry(request, env);

    if (pathname === '/api/images') {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return Response.json(
          { error: 'Method not allowed' },
          { status: 405, headers: { Allow: 'GET, HEAD' } },
        );
      }

      return new Response(request.method === 'HEAD' ? null : JSON.stringify(galleryImages), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    if (pathname.startsWith('/api/')) {
      return Response.json({ error: 'Not found' }, { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
