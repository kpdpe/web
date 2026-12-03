const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const specs = JSON.parse(
  fs.readFileSync(path.join(root, 'tsconfig.postlogin-reuse.spec.json'), 'utf8'),
).include;
// Vendor dialog mocks and real Syncfusion rendering require separate Angular/Vitest processes.
const isolated = specs.filter((file) =>
  /registration-additional-info.component.spec|sponsor-team-fundraising.component.spec|sms-campaigns.component.spec|shared-editor-ui.spec/.test(
    file,
  ),
);
const groups = [
  specs.filter((file) => !isolated.includes(file)),
  ...isolated.map((file) => [file]),
];
for (const group of groups) {
  const args = [
    'node_modules/@angular/cli/bin/ng.js',
    'test',
    '--watch=false',
    '--ts-config',
    'tsconfig.postlogin-reuse.spec.json',
    '--runner-config',
    'vitest.reuse.config.mjs',
  ];
  for (const file of group) args.push('--include', file);
  const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
