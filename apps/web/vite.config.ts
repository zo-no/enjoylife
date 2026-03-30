import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const legacyApiOrigin = process.env.ENJOYLIFE_LEGACY_API_ORIGIN || 'http://127.0.0.1:7760';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/api': legacyApiOrigin,
      '/ws': {
        target: legacyApiOrigin.replace(/^http/i, 'ws'),
        ws: true,
      },
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    emptyOutDir: true,
  },
});
