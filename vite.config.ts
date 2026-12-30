import Sonda from 'sonda/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  // Relative paths work for any repository name on GitHub Pages
  base: './',
  plugins: [
    mode === 'analyze' &&
      Sonda({
        outputDir: 'dist',
        filename: 'bundle-report',
        format: ['html', 'json'],
        open: false,
        gzip: true,
      }),
  ],
  build: {
    // Sonda needs source maps, the published build does not include them
    sourcemap: mode === 'analyze',
    chunkSizeWarningLimit: 1600,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'babylonjs',
              test: /node_modules\/@babylonjs\/core/,
              // Lazily loaded parts such as WebGPU shaders keep their own chunks
              tags: ['$initial'],
            },
            {
              name: 'lit',
              test: /node_modules\/(?:lit|lit-html|lit-element|@lit)\//,
            },
          ],
        },
      },
    },
    // Show detailed chunk information in analyze mode
    reportCompressedSize: mode === 'analyze',
  },
}));
