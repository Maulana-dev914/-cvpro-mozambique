import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths are required for a GitHub Pages project site.
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // Broader syntax support for older Android browsers and WebViews.
    target: 'es2015',
  },
});
