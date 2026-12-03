// Read-only checks for the approved shared UI conventions. Browser QA is still required.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const errors = [];
let grids = 0;
let dateGrids = 0;
function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) { inspect(filename); continue; }
    if (!filename.endsWith('.html')) continue;
    const html = fs.readFileSync(filename, 'utf8');
    for (const match of html.matchAll(/<ejs-grid\b[\s\S]*?<\/ejs-grid\s*>/g)) {
      grids++;
      const grid = match[0];
      if (/<e-column\b[^>]*\bfield="[^"]*(?:date|Date)[^"]*"/.test(grid)) {
        dateGrids++;
        const serverSort = grid.match(/data-server-sort="([^"]+):Descending"/)?.[1];
        const remoteDateSort = serverSort && grid.includes('field="' + serverSort + '"') && grid.includes('[allowSorting]="false"');
        if (!grid.includes('[sortSettings]') && !remoteDateSort) errors.push(`${path.relative(root, filename)}: date grid needs explicit default sort`);
      }
      for (const column of grid.matchAll(/<e-column\b[^>]*>/g)) {
        const markup = column[0];
        if (!/\bfield="/.test(markup) || /type="(?:checkbox|Sum|Count)"/.test(markup)) continue;
        if (/textAlign="Center"/.test(markup)) errors.push(`${path.relative(root, filename)}: data column is centered: ${markup.match(/field="[^"]+"/)?.[0]}`);
        if (!/headerTextAlign/.test(markup)) errors.push(`${path.relative(root, filename)}: data column lacks matching header alignment`);
      }
    }
  }
}
inspect(path.join(root, 'src/app'));
if (!fs.readFileSync(path.join(root, 'angular.json'), 'utf8').includes('src/platform-ui.css')) errors.push('Shared UI stylesheet is not globally loaded');
console.log(JSON.stringify({ grids, literalDateGrids: dateGrids, errors }, null, 2));
if (errors.length) process.exitCode = 1;

require('./check-workflow-actions.cjs');

require('./check-button-presentation.cjs');
