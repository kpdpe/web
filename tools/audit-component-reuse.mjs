import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HtmlParser } from '@angular/compiler';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(root, 'src/app');
function files(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? files(path.join(directory, entry.name)) : [path.join(directory, entry.name)],
  );
}
const sources = files(sourceRoot).filter(file => /\.(ts|html|css)$/.test(file) && !file.endsWith('.spec.ts'));
const relative = file => path.relative(root, file).replaceAll('\\', '/');
const normalize = text => text.replace(/\s+/g, ' ').trim();
const templates = new Map();
const components = new Map();
for (const file of sources) {
  const text = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.ts') && text.includes('@Component(')) {
    const template = text.match(/templateUrl:\s*['"]([^'"]+)['"]/);
    const style = text.match(/styleUrl:\s*['"]([^'"]+)['"]/);
    if (template && style) {
      // Include resources: matching empty class scaffolds do not imply matching components.
      const content = [text, ...[template[1], style[1]].map(resource => fs.readFileSync(path.resolve(path.dirname(file), resource), 'utf8'))].map(normalize).join('\n');
      components.set(content, [...(components.get(content) ?? []), relative(file)]);
    }
  }
  if (!file.endsWith('.html')) continue;
  const visit = nodes => nodes.forEach(node => {
    if (node.name && node.sourceSpan) {
      const content = normalize(text.slice(node.sourceSpan.start.offset, node.sourceSpan.end.offset));
      // Surface reusable sections, not individual controls or grid column declarations.
      if (content.length >= 800 && !['e-columns', 'e-column', 'ng-template'].includes(node.name)) {
        const entries = templates.get(content) ?? [];
        if (!entries.some(entry => entry.file === relative(file))) {
          entries.push({ file: relative(file), line: node.sourceSpan.start.line + 1, tag: node.name, characters: content.length });
        }
        templates.set(content, entries);
      }
    }
    if (node.children) visit(node.children);
  });
  visit(new HtmlParser().parse(text, file).rootNodes);
}
const result = {
  sourceFiles: sources.length,
  duplicateComponents: [...components.values()].filter(group => group.length > 1),
  duplicateTemplateSections: [...templates.values()].filter(group => group.length > 1),
  scope: 'Whitespace-normalized exact matches. Near duplicates and behavioral equivalence require review against Web.',
};
console.log(JSON.stringify(result, null, 2));
if (process.argv.includes('--check') && (result.duplicateComponents.length || result.duplicateTemplateSections.length)) process.exitCode = 1;
