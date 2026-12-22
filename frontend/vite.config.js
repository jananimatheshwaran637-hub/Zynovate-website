import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seoPlugin from './vite-plugin-seo.js';

// 127.0.0.1 (not "localhost"): the backend binds to IPv4 loopback by default and Node 18+
// may resolve "localhost" to ::1 first.
const backend = 'http://127.0.0.1:5000';

export default defineConfig({
  plugins: [react(), seoPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': backend,
      '/uploads': backend,
    },
  },
  build: {
    sourcemap: false, // never publish source maps of the production bundle
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        // Split rarely-changing libraries into their own cached files.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
