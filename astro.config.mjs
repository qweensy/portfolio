import { defineConfig } from 'astro/config';

export default defineConfig({
  compressHTML: true,
  vite: {
    build: {
      sourcemap: false,
      minify: 'esbuild'
    }
  }
});
