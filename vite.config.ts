import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' so the production build can be hosted from any path
// (a domain root, a subfolder, or even opened directly from disk).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
  },
});
