import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const relative = (file) => path.relative(root, file).replaceAll('\\', '/');
const files = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith('.ts') && !file.endsWith('.spec.ts')) files.push(file);
  }
}
// A superset of authenticated routes: include public siblings, directives, services and shared/core logic.
for (const directory of ['features', 'shared', 'core']) walk(path.join(root, 'src/app', directory));
const routines = [];
const exactGroups = new Map();
for (const file of files) {
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  );
  const sharedImports = new Map();
  for (const node of source.statements) {
    if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) continue;
    const specifier = node.moduleSpecifier.text;
    if (!specifier.startsWith('.')) continue;
    const bindings = node.importClause?.namedBindings;
    if (bindings && ts.isNamedImports(bindings)) {
      for (const imported of bindings.elements) sharedImports.set(imported.name.text, specifier);
    }
  }
  function visit(node) {
    if ((ts.isMethodDeclaration(node) || ts.isFunctionDeclaration(node)) && node.body) {
      const body = node.body.getText(source);
      if (body.length >= 100) {
        const entry = {
          file: relative(file),
          name: node.name?.getText(source),
          line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1,
          characters: body.length,
          ...classify(node, sharedImports, source),
        };
        const normalized = body.replace(/\s+/g, ' ').trim();
        const group = exactGroups.get(normalized) ?? [];
        group.push(entry);
        exactGroups.set(normalized, group);
        if (body.length >= 200)
          routines.push({
            entry,
            literal: shingles(body, false),
            structural: shingles(body, true),
          });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

function classify(node, imports, source) {
  const statements = node.body.statements;
  const last = statements.at(-1);
  const terminal =
    last && ts.isIfStatement(last) && !last.elseStatement ? last.thenStatement : last;
  let expression =
    terminal && (ts.isExpressionStatement(terminal) || ts.isReturnStatement(terminal))
      ? terminal.expression
      : undefined;
  if (expression && ts.isAwaitExpression(expression)) expression = expression.expression;
  if (
    expression &&
    ts.isCallExpression(expression) &&
    ts.isIdentifier(expression.expression) &&
    imports.has(expression.expression.text)
  ) {
    // Never classify a routine with its own subscription/loop as a thin adapter.
    const prefix = statements
      .slice(0, -1)
      .map((statement) => statement.getText(source))
      .join('\n');
    if (!/\.subscribe\s*\(|\b(?:for|while)\s*\(/.test(prefix)) {
      return {
        classification: 'shared-adapter',
        owner: imports.get(expression.expression.text),
        sharedFunction: expression.expression.text,
      };
    }
  }
  if (
    statements.length === 1 &&
    expression &&
    ts.isCallExpression(expression) &&
    ts.isReturnStatement(last)
  ) {
    return { classification: 'single-call-adapter', owner: expression.expression.getText(source) };
  }
  if (
    statements.length === 1 &&
    ts.isReturnStatement(last) &&
    last.expression &&
    ts.isElementAccessExpression(last.expression) &&
    ts.isObjectLiteralExpression(last.expression.expression)
  ) {
    return {
      classification: 'declarative-labels',
      review: 'Module labels and keys differ; this is page configuration, not a repeated workflow.',
    };
  }
  if (
    node.name?.getText(source) === 'columns' &&
    statements.length === 1 &&
    ts.isSwitchStatement(statements[0])
  ) {
    return {
      classification: 'declarative-grid-columns',
      review:
        'Common group columns are shared; other fields, formats and labels describe different records.',
    };
  }
  return { classification: 'implementation' };
}

function shingles(body, normalizeLiterals) {
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    ts.LanguageVariant.Standard,
    body,
  );
  const tokens = [];
  for (let token = scanner.scan(); token !== ts.SyntaxKind.EndOfFileToken; token = scanner.scan()) {
    if (
      [
        ts.SyntaxKind.WhitespaceTrivia,
        ts.SyntaxKind.NewLineTrivia,
        ts.SyntaxKind.SingleLineCommentTrivia,
        ts.SyntaxKind.MultiLineCommentTrivia,
      ].includes(token)
    )
      continue;
    tokens.push(
      token === ts.SyntaxKind.Identifier
        ? 'identifier'
        : normalizeLiterals && token === ts.SyntaxKind.StringLiteral
          ? 'string'
          : scanner.getTokenText(),
    );
  }
  const result = new Set();
  for (let index = 0; index < tokens.length - 5; index++)
    result.add(tokens.slice(index, index + 6).join(' '));
  return result;
}
function similarity(a, b) {
  let matched = 0;
  for (const item of a) if (b.has(item)) matched++;
  return a.size + b.size ? (2 * matched) / (a.size + b.size) : 0;
}

function reviewPair(a, b, literalScore) {
  if (a.classification !== 'implementation' && b.classification !== 'implementation') {
    return 'Shared/configuration adapters; owners and permitted module differences are recorded on each routine.';
  }
  if ([a.file, b.file].every((file) => /reporting-(crm|operational)-queries\.ts$/.test(file))) {
    return 'Reviewed SQL metric definitions: email attribution/conversion/averages and promo/forecast metrics have different joins, aggregation and grouping. Calendar-date formatting is shared; their SQL remains domain-owned.';
  }
  if (
    [a.file, b.file].every((file) => /store-(attribute|item)-edit\.page\.ts$/.test(file)) &&
    a.name === 'ngOnInit' &&
    b.name === 'ngOnInit'
  ) {
    return 'Reviewed route initialization: attribute editor loads an attribute; item editor loads its item and attribute choices. Different identifiers and domain loads.';
  }
  return null;
}

const exactDuplicates = [...exactGroups.values()].filter(
  (group) => new Set(group.map((entry) => entry.file)).size > 1,
);
const exactImplementations = exactDuplicates.filter(
  (group) => group.filter((entry) => entry.classification === 'implementation').length > 1,
);
const nearDuplicates = [];
let sharedAdapterPairs = 0;
for (let i = 0; i < routines.length; i++) {
  for (let j = i + 1; j < routines.length; j++) {
    const a = routines[i],
      b = routines[j];
    if (
      a.entry.file === b.entry.file ||
      Math.min(a.entry.characters, b.entry.characters) /
        Math.max(a.entry.characters, b.entry.characters) <
        0.55
    )
      continue;
    const literalScore = similarity(a.literal, b.literal);
    const structuralScore = similarity(a.structural, b.structural);
    if (Math.max(literalScore, structuralScore) < 0.8) continue;
    if (
      a.entry.classification === 'shared-adapter' &&
      b.entry.classification === 'shared-adapter'
    ) {
      sharedAdapterPairs++;
      continue;
    }
    nearDuplicates.push({
      literalSimilarity: Math.round(literalScore * 100),
      structuralSimilarity: Math.round(structuralScore * 100),
      a: a.entry,
      b: b.entry,
      review: reviewPair(a.entry, b.entry, literalScore),
    });
  }
}
nearDuplicates.sort(
  (a, b) => b.literalSimilarity - a.literalSimilarity || b.a.characters - a.a.characters,
);
const moduleCoverage = {};
for (const file of files) {
  const name = relative(file).split('/').slice(2, 4).join('/');
  moduleCoverage[name] = (moduleCoverage[name] ?? 0) + 1;
}
const summary = {
  sourceFiles: files.length,
  substantiveRoutines: routines.length,
  exactDuplicateGroups: exactDuplicates.length,
  exactImplementationGroups: exactImplementations.length,
  sharedAdapterPairs,
  reviewedNearPairs: nearDuplicates.filter((pair) => pair.review).length,
  unreviewedNearPairs: nearDuplicates.filter((pair) => !pair.review).length,
};
const result = {
  summary,
  moduleCoverage,
  exactDuplicates,
  nearDuplicates,
  scope:
    'All non-test TypeScript in features/shared/core, including public siblings so authenticated pages/directives are not omitted. Exact bodies >=100 characters; identifier-normalized and structural 6-token-shingle similarity >=80% for bodies >=200 characters. Thin adapters are reported separately, not evidence that every behavior is equivalent. Semantic review and UI audit remain required.',
};
console.log(JSON.stringify(process.argv.includes('--summary') ? summary : result, null, 2));
if (
  process.argv.includes('--check') &&
  (exactImplementations.length || summary.unreviewedNearPairs)
)
  process.exitCode = 1;
