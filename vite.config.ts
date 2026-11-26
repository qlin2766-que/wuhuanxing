import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {cpSync} from 'node:fs';
import path from 'path';
import {defineConfig} from 'vite';

const preserveRuntimeAssetPaths = () => ({
  name: 'preserve-runtime-asset-paths',
  apply: 'build' as const,
  closeBundle() {
    cpSync(
      path.resolve(__dirname, 'src/assets'),
      path.resolve(__dirname, 'dist/src/assets'),
      {recursive: true},
    );
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), preserveRuntimeAssetPaths()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
