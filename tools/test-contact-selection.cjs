const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const source = fs.readFileSync(path.resolve(__dirname,'../src/app/shared/contacts/contact-selection.ts'),'utf8');
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod = {exports:{}};
new Function('exports','require','module',compiled)(mod.exports,require,mod);
const {contactChoices,matchingContacts,updateContactSelection}=mod.exports;
let count=0;
function test(name,fn){fn();count++;console.log('PASS '+name);}
const rows=contactChoices([
{id:'2',name:'Zoe Davis',first_name:'Zoe',last_name:'Davis',email_address:'zoe@example.org'},
{id:'1',name:'Anna Davis',first_name:'Anna',last_name:'Davis'},
{id:'3',name:'Maria Éclair',last_name:'Éclair',email:'maria@example.org'},
{id:'4',name:'200 Club'},
{id:'5',name:'solo@example.org'},
{id:'2',name:'Duplicate'},
{id:'',name:'No ID'}]);
test('deduplicates IDs and excludes missing IDs',()=>assert.equal(rows.length,5));
test('sorts by last name then first name',()=>assert.deepEqual(rows.filter(r=>r.lastName==='Davis').map(r=>r.id),['1','2']));
test('A-Z handles accented last names',()=>assert.equal(matchingContacts(rows,'','E')[0].id,'3'));
test('email-only contacts use # instead of inventing a surname',()=>assert.equal(rows.find(r=>r.id==='5').letter,'#'));
test('search matches email without case sensitivity',()=>assert.equal(matchingContacts(rows,'ZOE@','All')[0].id,'2'));
test('combines letter and search filters',()=>assert.equal(matchingContacts(rows,'Maria','D').length,0));
test('show selected respects current filters',()=>assert.deepEqual(matchingContacts(rows,'','D',new Set(['2','3'])).map(r=>r.id),['2']));
test('bulk selection preserves other pages and unavailable IDs',()=>assert.deepEqual([...updateContactSelection(new Set(['unavailable','3']),['1','2'],true)],['unavailable','3','1','2']));
test('deselecting a page does not clear other pages',()=>assert.deepEqual([...updateContactSelection(new Set(['1','2','3']),['1','2'],false)],['3']));
test('repeated selection cannot duplicate IDs',()=>assert.equal(updateContactSelection(new Set(['1']),['1','1'],true).size,1));
test('selection updates do not mutate draft or saved state',()=>{const original=new Set(['1']);updateContactSelection(original,['2'],true);assert.deepEqual([...original],['1']);});
test('supports more than 200 contacts with cross-page matching',()=>{const large=contactChoices(Array.from({length:218},(_,i)=>({id:String(i),name:`Name ${i}`,last_name:'Davis'})));assert.equal(matchingContacts(large,'','D').length,218);assert.equal(updateContactSelection(new Set(),large.map(r=>r.id),true).size,218);});
console.log(`${count} contact-selection checks passed.`);