import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Production build configuration: sourcemaps off, vendor chunks split for caching.
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          i18n: ['i18next', 'react-i18next'],
          leaflet: ['leaflet'],
        },
      },
    },
  },
});
