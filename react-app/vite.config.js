import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Сборка кладётся в /react внутри репозитория byteshop,
// поэтому base соответствует фактическому пути на GitHub Pages.
export default defineConfig({
  base: '/byteshop/react/',
  plugins: [react()],
  build: {
    outDir: '../react',
    emptyOutDir: true,
  },
  server: {
    fs: {
      allow: ['..'],
    },
  },
});
