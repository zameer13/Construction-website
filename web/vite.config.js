import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Source lives in web/. The build writes the finished pages to the repo root, which GitHub Pages serves
// (index.html, about.html, ..., build/ for scripts and styles, img/ for photographs).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'build',
    rolldownOptions: { input: ['index.html', 'about.html', 'pricing.html', 'contact.html', 'credits.html'] },
  },
  server: { port: 5520, host: '127.0.0.1' },
  preview: { port: 5521, host: '127.0.0.1' },
});
