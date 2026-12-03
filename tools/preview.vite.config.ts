import path from 'node:path';
import { getRequestListener } from '@hono/node-server';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = path.resolve(import.meta.dirname, '..');

export default defineConfig({
  root: path.join(root, 'src/client'),
  resolve: {
    alias: {
      '@devvit/web/client': path.join(root, 'tools/preview/devvit-client.ts'),
    },
  },
  server: { port: 5199, strictPort: true, fs: { allow: [root] } },
  plugins: [
    react(),
    {
      name: 'preview-api',
      async configureServer(server) {
        const { app } = await server.ssrLoadModule(
          path.join(root, 'tools/preview/server.ts')
        );
        const listen = getRequestListener(app.fetch);
        server.middlewares.use((req, res, next) => {
          if (req.url?.startsWith('/api/')) void listen(req, res);
          else next();
        });
        server.config.logger.info(
          'LOCAL PREVIEW: demo data in memory, not connected to Reddit.'
        );
      },
    },
  ],
});
