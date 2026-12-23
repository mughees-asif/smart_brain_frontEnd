import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // index.html lives in src/, not the repo root, because GitHub Pages serves the root README
  root: 'src',
  publicDir: '../public',
  cacheDir: '../node_modules/.vite',
  plugins: [react()],
  server: { port: 3000 },
  // tachyons ships an old IE-only `*zoom` rule that the CSS minifier rejects; drop it instead of failing
  css: { lightningcss: { errorRecovery: true } },
  build: { outDir: '../build', emptyOutDir: true },
  test: { environment: 'jsdom', globals: true, setupFiles: './setupTests.js' },
});
