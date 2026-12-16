// Enforce the shared Back, Cancel, and Generate Email action conventions.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const errors = [];
let controls = 0;
const buttonPattern = /<(button|a)\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/\1\s*>/gi;

function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      inspect(filename);
      continue;
    }
    if (!filename.endsWith('.html')) continue;
    const html = fs.readFileSync(filename, 'utf8');
    for (const match of html.matchAll(buttonPattern)) {
      const label = match[3].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!/\b(cancel|back)\b|\bgenerate emails?\b/i.test(label)) continue;
      controls++;
      const kind = /\bcancel\b/i.test(label) ? 'stop' : /\bback\b/i.test(label) ? 'back' : 'forward';
      const icon = kind === 'stop' ? 'bi-x-lg' : kind === 'back' ? 'bi-arrow-left' : 'bi-stars';
      const attributes = match[2];
      const hasClass = new RegExp(`(?:class|cssClass)="[^"]*\\bplatform-action-${kind}\\b`).test(attributes)
        || attributes.includes(`[class.platform-action-${kind}]`);
      if (!hasClass || !match[0].includes(icon)) {
        errors.push(`${path.relative(root, filename)}: ${label} needs platform-action-${kind} and ${icon}`);
      }
    }
  }
}

inspect(path.join(root, 'src/app'));
// The progress component owns the heading even when the step navigation is hidden.
for (const page of ['crm/crm-edit', 'operations/marketing-emails']) {
  const source = fs.readFileSync(path.join(root, 'src/app/features', page + '.page.html'), 'utf8');
  if ((source.match(/<app-email-workflow-progress\b/g) || []).length !== 1 ||
      /\bemail-workflow-header\b|Review your message before sending it to your audience|<h[1-6]\b[^>]*>[^<]*Review &(?:amp;)? send/i.test(source)) {
    errors.push(page + ': use one shared email workflow heading and no page-level copy');
  }
}
for (const relative of ['src/app/shared/ui/confirm-action.ts', 'src/app/features/my-account/my-account.page.ts']) {
  const source = fs.readFileSync(path.join(root, relative), 'utf8');
  for (const match of source.matchAll(/cancelButton:\s*\{([\s\S]*?)click:/g)) {
    if (!match[1].includes('platform-action-stop') || !match[1].includes('bi-x-lg')) {
      errors.push(`${relative}: dialog Cancel needs the shared red style and close icon`);
    }
  }
}
console.log(JSON.stringify({ workflowActions: controls, errors }, null, 2));
if (errors.length) process.exitCode = 1;
