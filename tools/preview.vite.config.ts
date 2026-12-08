import path from 'node:path';
import { getRequestListener } from '@hono/node-server';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = path.resolve(import.meta.dirname, '..');

export default defineConfig(({ command }) => ({
  root: path.join(root, 'src/client'),
  resolve: {
    alias: {
      '@devvit/web/client': path.join(root, 'tools/preview/devvit-client.ts'),
      ...(command === 'build' && {
        './api-transport': path.join(
          root,
          'tools/preview/browser-transport.ts'
        ),
      }),
    },
  },
  build: {
    outDir: path.join(root, 'dist/demo'),
    emptyOutDir: true,
    rolldownOptions: {
      input: [
        path.join(root, 'src/client/splash.html'),
        path.join(root, 'src/client/game.html'),
      ],
    },
  },
  server: { port: 5199, strictPort: true, fs: { allow: [root] } },
  plugins: [
    react(),
    {
      name: 'preview-api',
      async configureServer(server) {
        const { createPreviewApp } = await server.ssrLoadModule(
          path.join(root, 'tools/preview/server.ts')
        );
        const listen = getRequestListener(createPreviewApp().fetch);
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
}));
