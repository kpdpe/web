import { defineConfig } from 'vitest/config';
export default defineConfig({
  resolve: { extensions: ['.ts', '.tsx', '.mjs', '.js', '.json'] },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tools/account-support-test-setup.ts'],
    include: ['src/app/features/event/event-attribute-selection.spec.ts', 'src/app/features/event/event-attribute-options.spec.ts'],
  },
});

