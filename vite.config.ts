import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Connect } from 'vite';
import { galleryImages } from './src/data/gallery';

const galleryApi: Connect.NextHandleFunction = (request, response, next) => {
  const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
  if (pathname === '/api/inquiries') return next();
  if (!pathname.startsWith('/api/')) return next();
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (pathname !== '/api/images') {
    response.statusCode = 404;
    return response.end(JSON.stringify({ error: 'Not found' }));
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.statusCode = 405;
    response.setHeader('Allow', 'GET, HEAD');
    return response.end(JSON.stringify({ error: 'Method not allowed' }));
  }
  response.end(request.method === 'HEAD' ? undefined : JSON.stringify(galleryImages));
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'local-gallery-api',
      configureServer(server) {
        server.middlewares.use(galleryApi);
      },
      configurePreviewServer(server) {
        server.middlewares.use(galleryApi);
      },
    },
  ],
  server: {
    port: 3001,
    strictPort: true,
    hmr: process.env.DISABLE_HMR !== 'true',
    proxy: {
      '/api/inquiries': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
        headers: { Origin: 'http://127.0.0.1:8787' },
      },
    },
  },
});
