import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 127.0.0.1 (not "localhost"): the backend binds to IPv4 loopback by default and Node 18+
// may resolve "localhost" to ::1 first.
const backend = 'http://127.0.0.1:5000';

export default defineConfig({
  plugins: [react()],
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
  },
});
