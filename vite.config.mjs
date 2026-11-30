import { defineConfig } from 'vite';
import { benchDir, entries, outDir, platform, tsconfig } from './bench.config.mjs';

// Vite bundles with Rolldown; unlike plain Rolldown it also bundles CSS
// (including CSS modules) and emits imported assets as files.
export default defineConfig({
  root: benchDir,
  logLevel: 'warn',
  // No public/ copy step or HTML entry: build the same JS entries as the other tools.
  publicDir: false,
  resolve: { tsconfigPaths: !!tsconfig },
  build: {
    outDir: outDir('vite'),
    emptyOutDir: true,
    target: 'esnext',
    ssr: platform === 'node',
    sourcemap: true,
    minify: true,
    cssMinify: true,
    // Emit assets as files like the other tools instead of inlining small ones.
    assetsInlineLimit: 0,
    reportCompressedSize: false,
    chunkSizeWarningLimit: Infinity,
    modulePreload: false,
    rolldownOptions: {
      input: entries,
      checks: { moduleLevelDirective: false },
      // Skip unused re-exports of side effect free barrel files. Parcel and Rspack do this by default.
      experimental: { lazyBarrel: true },
      output: { entryFileNames: '[name].js' },
    },
  },
});
