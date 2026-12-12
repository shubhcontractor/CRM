import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
      '@core': path.resolve(__dirname, 'core'),
      '@segments': path.resolve(__dirname, 'segments'),
    },
  },
  test: {
    environment: 'node',
    include: ['core/**/tests/**/*.test.ts', 'segments/**/tests/**/*.test.ts'],
    hookTimeout: 30000,
    testTimeout: 30000,
    maxWorkers: 4,
  },
});
