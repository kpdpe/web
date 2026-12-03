const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const settings = JSON.parse(fs.readFileSync(path.join(root, 'config/hosted-environments.json'), 'utf8'));
for (const [name, file] of [['dev', 'environment.stage.ts'], ['prod', 'environment.prod.ts']]) {
  const source = fs.readFileSync(path.join(root, 'src/environments', file), 'utf8');
  for (const field of ['siteUrl', 'apiBaseUrl']) {
    // apiBaseUrl also appears inside sampleReporting; select the top-level field.
    const topLevel = source.match(new RegExp(`^  ${field}:\\s*'([^']+)'`, 'm'));
    if (!topLevel || topLevel[1] !== settings.environments[name][field]) {
      throw new Error(`${file}: ${field} must be ${settings.environments[name][field]}`);
    }
  }
}
console.log('Hosted DEV/PROD site URLs and API stages match the stable hostname configuration.');

