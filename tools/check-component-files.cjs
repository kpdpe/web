const fs = require('node:fs');
const path = require('node:path');
const targetRoot = process.env.MIGRATION_TARGET || path.resolve(__dirname, '..');
const ts = require(path.join(targetRoot, 'node_modules/typescript'));
function files(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? files(path.join(directory, entry.name)) : [path.join(directory, entry.name)]);
}
const errors = [];
let componentCount = 0;
for (const file of files(path.join(targetRoot, 'src/app')).filter(file => file.endsWith('.ts') && !file.endsWith('.spec.ts'))) {
  const syntax = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  let classesInFile = 0;
  function visit(node) {
    if (ts.isClassDeclaration(node)) {
      const decorator = (ts.getDecorators(node) || []).find(decorator => ts.isCallExpression(decorator.expression) && decorator.expression.expression.getText(syntax) === 'Component');
      if (decorator) {
        componentCount++;
        classesInFile++;
        const metadata = decorator.expression.arguments[0];
        const properties = new Map(metadata.properties.filter(ts.isPropertyAssignment).map(property => [property.name.getText(syntax), property.initializer]));
        const label = path.relative(targetRoot, file) + '#' + node.name?.text;
        for (const forbidden of ['template', 'styles', 'styleUrls']) if (properties.has(forbidden)) errors.push(label + ': forbidden metadata ' + forbidden);
        for (const [property, extension] of [['templateUrl', '.html'], ['styleUrl', '.css']]) {
          const value = properties.get(property);
          if (!value || !ts.isStringLiteral(value) || !value.text.endsWith(extension)) errors.push(label + ': missing literal ' + property);
          else if (!fs.existsSync(path.resolve(path.dirname(file), value.text))) errors.push(label + ': resource does not exist: ' + value.text);
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(syntax);
  if (classesInFile > 1) errors.push(path.relative(targetRoot, file) + ': multiple component classes');
}
console.log(JSON.stringify({ componentCount, errors }, null, 2));
process.exitCode = errors.length ? 1 : 0;
