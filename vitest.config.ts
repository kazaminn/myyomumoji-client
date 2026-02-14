import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    alias: {
      '@': 'src',
    },
    globals: true,
    environment: 'jsdom',
    setupFiles: "./src/test/setup.ts"
  },
});
