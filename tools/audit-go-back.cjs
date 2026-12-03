const fs = require('node:fs');
const path = require('node:path');

async function main() {
  const { parseTemplate } = await import('@angular/compiler');
  const controls = [];
  const violations = [];
  function scan(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) { scan(file); continue; }
      if (!file.endsWith('.html')) continue;
      const source = fs.readFileSync(file, 'utf8');
      const parsed = parseTemplate(source, file);
      function visit(nodes, ancestors = []) {
        for (const node of nodes || []) {
          const classes = node.attributes?.find(attribute => attribute.name === 'class')?.value || '';
          if (['a', 'button'].includes(node.name) && /Go Back/i.test(node.sourceSpan.toString())) {
            const record = { file: file.replaceAll('\\', '/'), line: node.sourceSpan.start.line + 1 };
            controls.push(record);
            if (ancestors.some(parent => parent.name === 'form' || /\b(crm-sms-workspace|crm-social-workspace|tab-content)\b/.test(parent.classes) || parent.sidebarLayout)) {
              violations.push(record);
            }
          }
          const sidebarLayout = /\baccounts-tabs\b/.test(classes) && (node.children || []).some(child => child.name === 'aside' || ['app-class-navigation', 'app-store-navigation'].includes(child.name));
          const next = [...ancestors, { name: node.name, classes, sidebarLayout }];
          for (const key of ['children', 'branches', 'cases']) visit(node[key], next);
          if (node.body) visit([node.body], next);
          if (node.empty) visit([node.empty], next);
        }
      }
      visit(parsed.nodes);
    }
  }
  scan('src/app/features');
  scan('src/app/shared');
  const inventory = { controls: controls.length, templates: new Set(controls.map(control => control.file)).size, violations, locations: controls };
  if (process.argv.includes('--write')) fs.writeFileSync('docs/migration-contract/go-back-inventory.json', JSON.stringify(inventory, null, 2) + '\n');
  console.log(JSON.stringify({ controls: inventory.controls, templates: inventory.templates, violations }, null, 2));
  if (violations.length) process.exitCode = 1;
}
main().catch(error => { console.error(error); process.exitCode = 1; });
