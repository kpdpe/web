// Check app-owned action controls. Vendor-generated toolbars retain vendor icons.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const errors = [];
let controls = 0;
let exemptions = 0;
const allowedExemptions = new Set(['backdrop', 'content-preview', 'image-preview', 'letter-filter']);
const buttonPattern = /<(button|a)\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/\1\s*>/gi;

function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) { inspect(filename); continue; }
    if (!filename.endsWith('.html')) continue;
    const html = fs.readFileSync(filename, 'utf8');
    for (const match of html.matchAll(buttonPattern)) {
      const attributes = match[2];
      if (match[1] === 'a' && !/ejs-button|(?:class|role)="[^"]*(?:btn|button)/.test(attributes)) continue;
      controls++;
      const location = `${path.relative(root, filename)}:${html.slice(0, match.index).split('\n').length}`;
      const exemption = attributes.match(/data-button-icon-exempt="([^"]+)"/)?.[1];
      if (exemption) {
        if (!allowedExemptions.has(exemption)) errors.push(`${location}: undocumented button exemption`);
        exemptions++;
        continue;
      }
      // These controls already have a CSS-drawn hamburger or a dynamic eye icon.
      if (/menu-toggle|auth-password-toggle/.test(attributes)) continue;
      const hasIcon = /iconCss|<i\b|<svg\b|<img\b|e-icons|(?:\[?class\]?="[^"]*\bbi\b)|[←→↑↓×✕✓✔＋−☰]|web-action-icon/.test(match[0]);
      if (!hasIcon) errors.push(`${location}: button needs a meaningful action icon`);
      if (!/platform-action-(?:forward|stop|back|primary|secondary)|ga-back-button|platform-image-delete/.test(attributes)) {
        errors.push(`${location}: button needs a shared semantic color class`);
      }
    }
  }
}
inspect(path.join(root, 'src/app'));
for (const relative of ['src/app/shared/ui/confirm-action.ts', 'src/app/features/my-account/my-account.page.ts']) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  for (const match of source.matchAll(/(?:okButton|cancelButton):\s*\{([\s\S]*?)click:/g)) {
    if (!/icon:[^\n]*'bi bi-/.test(match[1]) || !/platform-action-(forward|stop|back)/.test(match[1])) {
      errors.push(`${relative}: dialog action needs an icon and shared color`);
    }
  }
}
console.log(JSON.stringify({ appButtons: controls, documentedExemptions: exemptions, errors }, null, 2));
if (errors.length) process.exitCode = 1;
