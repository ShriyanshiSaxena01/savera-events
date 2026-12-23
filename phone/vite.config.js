import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const phoneRoot = fileURLToPath(new URL('.', import.meta.url));
const projectRoot = resolve(phoneRoot, '..');

export default defineConfig({
  root: projectRoot,
  base: process.env.GITHUB_ACTIONS ? '/savera-events/' : '/',
  plugins: [react()],
  build: {
    assetsDir: 'phone/assets',
    rollupOptions: {
      input: resolve(phoneRoot, 'index.html'),
    },
    outDir: resolve(projectRoot, 'dist'),
    emptyOutDir: false,
  },
});
