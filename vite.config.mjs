import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // tachyons ships an old IE-only `*zoom` rule that the CSS minifier rejects; drop it instead of failing
  css: { lightningcss: { errorRecovery: true } },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' },
});
