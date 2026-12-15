const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8', maxBuffer: 8000000 }).split('\0').filter(Boolean);
const broken = /\u00e2(?:\u20ac|[\u0080-\u009f])|\u00c3\u00a2|\u00c2\u00b7|\u00c3\u201a\u00c2/u;
let checked = 0;
for (const file of files) {
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) continue;
  const data = fs.readFileSync(file);
  if (data.includes(0)) continue;
  checked++;
  const content = data.toString('utf8');
  const invalid = text => broken.test(text) || (file.startsWith('src/') && text.includes('\ufffd'));
  if (!invalid(content)) continue;
  content.split('\n').forEach((line, index) => {
    if (invalid(line)) console.error(file + ':' + (index + 1) + ' possible encoding error');
  });
  process.exitCode = 1;
}
console.log('Checked ' + checked + ' tracked text files for broken punctuation.');
