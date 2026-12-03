const fs = require('node:fs');
const path = require('node:path');

const sourceRoot = path.resolve('src/app');
const files = fs.readdirSync(sourceRoot, { recursive: true })
  .filter(file => /\.(?:ts|html)$/.test(file) && !file.endsWith('.spec.ts'));
const deprecated = /\b(?:NgIf|NgFor|NgForOf)\b|\*ngIf\b|\*ngFor\b|\[ngIf\]|\[ngForOf\]/;
const errors = [];
for (const file of files) {
  const lines = fs.readFileSync(path.join(sourceRoot, file), 'utf8').split(/\r?\n/);
  lines.forEach((line, index) => {
    if (deprecated.test(line)) errors.push(`${file}:${index + 1}: deprecated structural directive`);
  });
}
console.log(JSON.stringify({ sourceFiles: files.length, errors }, null, 2));
process.exitCode = errors.length ? 1 : 0;
