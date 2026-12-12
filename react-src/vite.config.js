import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Собираем один бандл React-блоков и кладём его в копию сайта.
export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: '../react/assets',
    emptyOutDir: false,
    lib: {
      entry: 'src/mount.jsx',
      formats: ['es'],
      fileName: () => 'features.js',
    },
  },
});
