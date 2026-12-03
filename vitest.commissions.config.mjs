import base from './vitest.reuse.config.mjs';

export default {
  ...base,
  // Legacy emitted .js files exist beside the source; verify the edited TypeScript.
  resolve: { extensions: ['.ts', '.tsx', '.mjs', '.js', '.json'] },
};
