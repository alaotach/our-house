import { createRelay } from './relay.js';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'house-peer',
      configureServer(server) {
        server.middlewares.use(createRelay());
      },
      configurePreviewServer(server) {
        server.middlewares.use(createRelay());
      },
    },
  ],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    target: 'es2020',
  },
});
