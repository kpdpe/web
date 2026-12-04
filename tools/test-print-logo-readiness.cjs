const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const source = ts.createSourceFile('publisher.ts', fs.readFileSync('src/app/features/store/store-pod-publisher.component.ts', 'utf8'), ts.ScriptTarget.Latest, true);
const component = source.statements.find(node => ts.isClassDeclaration(node) && node.name.text === 'StorePodPublisherComponent');
function method(name) {
  const member = component.members.find(node => node.name?.getText(source) === name);
  return new Function(ts.transpile(member.body.getText(source).slice(1, -1)));
}
const canSave = method('canSavePrintLogo');
const canPublish = method('canPublish');
const ready = () => ({ canUseOrganizationLogo: true, current: () => true, loading: () => false, busy: () => false, locked: () => false, artworkBase64: 'validated-artwork', status: () => 'not_started', pricing: () => null, product: () => ({ variants: [{variant_id: 'one'}] }), variantId: () => '' });
assert.equal(canSave.call(ready()), true, 'Valid artwork can be saved without a variant or price');
assert.equal(canPublish.call(ready()), false, 'Publishing still requires variant and price');
for (const changes of [{canUseOrganizationLogo:false}, {current:()=>false}, {loading:()=>true}, {busy:()=>true}, {locked:()=>true}, {artworkBase64:''}]) {
  assert.equal(canSave.call({...ready(), ...changes}), false);
}
const publishing = {...ready(), pricing:()=>({proceeds:5}), variantId:()=> 'one'};
assert.equal(canPublish.call(publishing), true);
assert.match(component.members.find(node => node.name?.getText(source) === 'savePrintLogo').body.getText(source), /if \(!this.canSavePrintLogo\(\)\) return;/);
assert.match(fs.readFileSync('src/app/features/store/store-pod-publisher.component.html','utf8'), /\[disabled\]="!canSavePrintLogo\(\)"\s+\(click\)="savePrintLogo\(\)"/);
console.log('Print logo readiness checks passed: no variant or price required; safety gates and publishing requirements preserved.');
