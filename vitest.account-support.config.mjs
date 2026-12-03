export default {
  resolve: { extensions: ['.ts', '.tsx', '.mjs', '.js', '.json'] },
  test: { globals: true, environment: 'jsdom', setupFiles: ['./tools/account-support-test-setup.ts'], maxWorkers: 2 },
};
