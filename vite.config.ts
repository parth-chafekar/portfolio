import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures assets resolve cleanly on GitHub Pages
// whether hosted at a root domain or /<repo-name>/ subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
