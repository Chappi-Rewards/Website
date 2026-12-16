import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      // The home page, and the download page for Android and iPhone at /download/.
      input: {
        main: 'index.html',
        download: 'download/index.html',
      },
    },
  },
});
