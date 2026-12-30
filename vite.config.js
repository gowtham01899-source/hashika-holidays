
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/hashika-holidays/',

  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true
  },

  build: {
    rollupOptions: {
      input: [
        'index.html',
        'gallery.html',
        'reviews.html'
      ]
    }
  }
});
