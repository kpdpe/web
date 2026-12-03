const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const inferredTarget = path.resolve(__dirname, '..');
const targetRoot = process.env.MIGRATION_TARGET || (fs.existsSync(path.join(inferredTarget, 'angular.json')) ? inferredTarget : 'E:/GiveAnywhere/WebApps/Web2.0');
const sourceRoot = process.env.MIGRATION_SOURCE || path.resolve(targetRoot, '../GoGiveAnywhere.Web');
const outputRoot = process.argv[2] || (inferredTarget === targetRoot ? path.join(targetRoot, 'docs') : path.join(__dirname, 'reports'));
const ts = require(path.join(targetRoot, 'node_modules/typescript'));
const normalize = file => file.replaceAll('\\', '/');
function git(root, ...arguments_) {
  return execFileSync('git', ['-C', root, ...arguments_], { encoding: 'utf8', maxBuffer: 24 * 1024 * 1024 }).trim();
}
function listFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(file) : [normalize(file)];
  });
}
const sourcePaths = git(sourceRoot, 'ls-tree', '-r', '--name-only', 'origin/develop', '--', 'src/app').split('\n');
const changedSourcePaths = new Set(git(sourceRoot, 'diff', '--name-only', 'HEAD', 'origin/develop').split('\n'));
function readSource(relativePath) {
  return changedSourcePaths.has(relativePath)
    ? execFileSync('git', ['-C', sourceRoot, 'show', `origin/develop:${relativePath}`], { encoding: 'utf8' })
    : fs.readFileSync(path.join(sourceRoot, relativePath), 'utf8');
}
function inventory(root, relativePaths, read) {
  const components = [];
  const declarations = [];
  const apiCalls = [];
  const routeFiles = [];
  for (const file of relativePaths.filter(file => file.endsWith('.ts') && !file.endsWith('.spec.ts'))) {
    const text = read(file);
    const syntax = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    const imports = syntax.statements.filter(ts.isImportDeclaration).map(statement => ({
      from: statement.moduleSpecifier.text,
      names: statement.importClause?.getText(syntax) || '',
    }));
    function visit(node) {
      if (ts.isClassDeclaration(node) || ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node) || ts.isFunctionDeclaration(node)) {
        declarations.push({ file, name: node.name?.getText(syntax), kind: ts.SyntaxKind[node.kind] });
      }
      if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression)) {
        const method = node.expression.name.text;
        if (['get', 'post', 'put', 'patch', 'delete', 'request', 'fetch'].includes(method)) {
          apiCalls.push({ file, line: syntax.getLineAndCharacterOfPosition(node.getStart()).line + 1,
            receiver: node.expression.expression.getText(syntax), method,
            arguments: node.arguments.map(argument => argument.getText(syntax)) });
        }
      }
      if (ts.isVariableDeclaration(node) && node.initializer && ts.isArrayLiteralExpression(node.initializer) &&
        (node.type?.getText(syntax) === 'Routes' || /routes$/i.test(node.name.getText(syntax)))) {
        routeFiles.push({ file, name: node.name.getText(syntax), definition: node.initializer.getText(syntax) });
      }
      if (ts.isClassDeclaration(node)) {
        const decorators = ts.canHaveDecorators(node) ? ts.getDecorators(node) || [] : [];
        const componentDecorator = decorators.find(decorator => ts.isCallExpression(decorator.expression) && decorator.expression.expression.getText(syntax) === 'Component');
        if (componentDecorator) {
          const metadata = componentDecorator.expression.arguments[0];
          const properties = new Map(metadata.properties.filter(ts.isPropertyAssignment).map(property => [property.name.getText(syntax), property.initializer]));
          const stringValue = name => properties.get(name)?.text;
          const resolve = relative => normalize(path.posix.normalize(path.posix.join(path.posix.dirname(file), relative)));
          const templateFile = stringValue('templateUrl') ? resolve(stringValue('templateUrl')) : null;
          const styleFiles = stringValue('styleUrl') ? [resolve(stringValue('styleUrl'))] :
            (properties.get('styleUrls')?.elements || []).map(element => resolve(element.text));
          const template = templateFile ? read(templateFile) : stringValue('template') || '';
          const name = node.name?.text;
          components.push({ file, name, selector: stringValue('selector'),
            line: syntax.getLineAndCharacterOfPosition(node.getStart()).line + 1,
            templateFile, styleFiles, inlineTemplate: properties.has('template'), inlineStyles: properties.has('styles'),
            pluralStyleUrls: properties.has('styleUrls'), imports,
            members: node.members.map(member => ({ name: member.name?.getText(syntax), kind: ts.SyntaxKind[member.kind],
              decorators: (ts.canHaveDecorators(member) ? ts.getDecorators(member) || [] : []).map(decorator => decorator.getText(syntax)) })),
            actions: [...template.matchAll(/\(([^)]+)\)\s*=\s*["']([^"']*)["']/g)].map(match => ({ event: match[1], expression: match[2] })),
            links: [...template.matchAll(/(?:\[?routerLink\]?|href)\s*=\s*"([^"]*)"/g)].map(match => match[1]),
            childElements: [...new Set([...template.matchAll(/<(app-[\w-]+|ejs-[\w-]+)/g)].map(match => match[1]))],
            assets: [...new Set([...template.matchAll(/(?:src|poster)\s*=\s*"([^"]*)"/g)].map(match => match[1]))],
            status: 'Not inspected', visualVerification: 'Not performed', runtimeVerification: 'Not performed',
          });
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(syntax);
  }
  const selectorConsumers = components.flatMap(parent => parent.childElements.map(selector => ({ selector, parent: parent.name, file: parent.file })));
  for (const component of components) component.selectorConsumers = selectorConsumers.filter(consumer => consumer.selector === component.selector);
  return { components, declarations, apiCallCandidates: apiCalls, routeFiles, files: relativePaths };
}
const targetFiles = listFiles(path.join(targetRoot, 'src/app')).map(file => normalize(path.relative(targetRoot, file)));
const source = inventory(sourceRoot, sourcePaths, readSource);
const target = inventory(targetRoot, targetFiles, file => fs.readFileSync(path.join(targetRoot, file), 'utf8'));
const mappings = source.components.map(component => ({ sourceFile: component.file, sourceClass: component.name,
  targetCandidates: target.components.filter(candidate => candidate.name === component.name || candidate.selector === component.selector)
    .map(candidate => ({ file: candidate.file, name: candidate.name, reason: candidate.name === component.name ? 'Class name matches; behavior unverified' : 'Selector matches; behavior unverified' })),
  status: 'Not inspected', note: 'No candidate is not proof of missing behavior; route, renamed component, and delegated usage tracing required.' }));
// Keep reviewed evidence separate from regenerated discovery so reruns cannot erase it.
const verificationFile = path.join(targetRoot, 'docs/web-to-web20-verification.json');
const verificationRecords = fs.existsSync(verificationFile)
  ? JSON.parse(fs.readFileSync(verificationFile, 'utf8')).components
  : [];
for (const mapping of mappings) {
  const evidence = verificationRecords.find(record => record.sourceFile === mapping.sourceFile);
  if (!evidence) continue;
  if (!target.components.some(component => component.file === evidence.targetFile)) {
    mapping.note = 'Recorded target is missing; previous verification must be reviewed.';
    continue;
  }
  Object.assign(mapping, evidence);
}
const result = {
  generatedAt: new Date().toISOString(),
  baseline: { sourceRoot, targetRoot, sourceHead: git(sourceRoot, 'rev-parse', 'HEAD'), sourceReference: git(sourceRoot, 'rev-parse', 'origin/develop'),
    targetHead: git(targetRoot, 'rev-parse', 'HEAD'), sourceStatus: git(sourceRoot, 'status', '--short'), targetStatus: git(targetRoot, 'status', '--short') },
  limitations: ['Static AST inventory, not functional certification.', 'HTTP method-name candidates include non-HTTP get/set-like methods; inspect receiver before classifying.', 'Dynamic component creation and indirect dependencies require semantic tracing.', 'Name/selector matches are candidates only.'],
  source, target, mappings,
};
fs.mkdirSync(outputRoot, { recursive: true });
fs.writeFileSync(path.join(outputRoot, 'web-to-web20-component-inventory.json'), JSON.stringify(result, null, 2) + '\n');
const table = (headings, rows) => '| ' + headings.join(' | ') + ' |\n|' + headings.map(() => '---').join('|') + '|\n' + rows.map(row => '| ' + row.map(value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ')).join(' | ') + ' |').join('\n') + '\n';
fs.writeFileSync(path.join(outputRoot, 'web-to-web20-component-inventory.md'),
  '# Current component inventory\n\nSource reference: `' + result.baseline.sourceReference + '` (origin/develop). Target HEAD: `' + result.baseline.targetHead + '`.\n\n' +
  `${source.components.length} source component classes; ${target.components.length} target component classes. Counts use TypeScript class decorators, not filenames.\n\n` +
  'Name/selector matches below are candidates only. All workflows remain subject to source tracing and verification. No candidate does not establish missing behavior.\n\n' +
  table(['Source class', 'Source file', 'Target candidates', 'Status'], mappings.map(mapping => [mapping.sourceClass, mapping.sourceFile, mapping.targetCandidates.map(candidate => candidate.file + '#' + candidate.name).join('; '), mapping.status])) +
  '\n## Target file compliance\n\n' + table(['Class', 'File', 'HTML', 'CSS', 'Issues'], target.components.map(component => [component.name, component.file, component.templateFile, component.styleFiles.join('; '), [component.inlineTemplate && 'inline template', component.inlineStyles && 'inline styles', component.pluralStyleUrls && 'plural styleUrls', !component.styleFiles.length && 'missing CSS reference'].filter(Boolean).join('; ')])));
fs.writeFileSync(path.join(outputRoot, 'web-to-web20-api-matrix.md'), '# API discovery\n\nCandidates require receiver/service tracing; this is not a verified HTTP-call count. Full arguments are available in the JSON inventory.\n\n' + table(['Repository', 'File', 'Line', 'Receiver', 'Method', 'Status'], [source, target].flatMap((repository, index) => repository.apiCallCandidates.map(call => [index ? 'Web2.0' : 'Web', call.file, call.line, call.receiver, call.method, 'Not inspected']))));
fs.writeFileSync(path.join(outputRoot, 'web-to-web20-action-inventory.md'), '# Action discovery\n\nTemplate bindings only; links are recorded separately in JSON. Native and delegated actions require workflow inspection.\n\n' + table(['Repository', 'Component', 'Event', 'Expression', 'Status'], [source, target].flatMap((repository, index) => repository.components.flatMap(component => component.actions.map(action => [index ? 'Web2.0' : 'Web', component.name, action.event, action.expression, 'Not inspected'])))));
fs.writeFileSync(path.join(outputRoot, 'web-to-web20-route-matrix.md'), '# Route discovery\n\nCurrent route-array definitions are inventoried below. Mounted URL expansion, redirect resolution, guard semantics, and component mappings require verification; see the existing tools/audit-migration-routes.cjs for the established route comparison.\n\n' + table(['Repository', 'Route owner', 'Array'], [source, target].flatMap((repository, index) => repository.routeFiles.map(route => [index ? 'Web2.0' : 'Web', route.file, route.name]))));
console.log(JSON.stringify({ source: source.components.length, target: target.components.length, inlineTemplates: target.components.filter(component => component.inlineTemplate).length,
  inlineStyles: target.components.filter(component => component.inlineStyles).length, multipleComponentFiles: Object.entries(target.components.reduce((counts, component) => ({ ...counts, [component.file]: (counts[component.file] || 0) + 1 }), {})).filter(([, count]) => count > 1), outputRoot }, null, 2));
