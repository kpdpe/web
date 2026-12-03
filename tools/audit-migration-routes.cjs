const fs = require('fs');
const path = require('path');
const vm = require('vm');
const target = path.resolve(__dirname, '..').replaceAll('\\', '/');
const source = path.resolve(process.argv[2] || path.join(target, '../GoGiveAnywhere.Web')).replaceAll('\\', '/');
const ts = require(target + '/node_modules/typescript');
const out = target + '/docs/migration-contract';
fs.mkdirSync(out, { recursive: true });
const slash = s => s.replace(/\\/g, '/');
function files(dir) { return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? files(path.join(dir,e.name)) : [slash(path.join(dir,e.name))]); }
function parse(file) { return ts.createSourceFile(file, fs.readFileSync(file,'utf8'), ts.ScriptTarget.Latest, true); }
function arrays(file) { const sf=parse(file); const result=[]; function visit(n) { if(ts.isVariableDeclaration(n)&&n.initializer&&ts.isArrayLiteralExpression(n.initializer)&&(n.name.getText(sf)==='routes'||n.type?.getText(sf)==='Routes'))result.push(n.initializer); ts.forEachChild(n,visit); } visit(sf);return {sf,result}; }
function sourceRoutes(file) {
 const {sf,result}=arrays(file); const imports={};
 for(const s of sf.statements) if(ts.isImportDeclaration(s)&&s.importClause?.namedBindings&&ts.isNamedImports(s.importClause.namedBindings))for(const e of s.importClause.namedBindings.elements)imports[e.name.text]=slash(path.resolve(path.dirname(file),s.moduleSpecifier.text))+'.ts';
 function obj(n) { const r={}; for(const p of n.properties||[]) { if(!ts.isPropertyAssignment(p))continue; const k=p.name.getText(sf); const v=p.initializer; if(ts.isStringLiteral(v))r[k]=v.text; else if(k==='children'&&ts.isArrayLiteralExpression(v))r.children=v.elements.map(obj); else if(k==='canActivate')r.guards=v.elements.map(x=>x.getText(sf)); else if(k==='component'){r.component=v.getText(sf);r.componentFile=imports[r.component];}else if(k==='loadChildren'){ const m=v.getText(sf).match(/import\(['"]([^'"]+)/); if(m)r.moduleFile=slash(path.resolve(path.dirname(file),m[1]))+'.ts'; } }return r; }
 return result.flatMap(a=>a.elements.filter(ts.isObjectLiteralExpression).map(obj));
}
const sourceFiles=files(source+'/src/app');
const routerFiles=sourceFiles.filter(f=>/routing\.modules?\.ts$/.test(f));
const routerInventory=routerFiles.map(file=>({file:slash(path.relative(source,file)),routes:sourceRoutes(file)}));
const leaves=[];const visited=new Set();
function walk(file,prefix='',parentGuards=[]) { if(!fs.existsSync(file))return; visited.add(file); for(const r of sourceRoutes(file)){ const full=[prefix,r.path].filter(Boolean).join('/'); const guards=[...parentGuards,...(r.guards||[])]; if(r.moduleFile){ const text=fs.readFileSync(r.moduleFile,'utf8'); const candidates=[...text.matchAll(/from\s+['"]([^'"]*routing[^'"]*)['"]/g)]; for(const m of candidates)walk(slash(path.resolve(path.dirname(r.moduleFile),m[1]))+'.ts',full,guards); }else if(r.children){function child(rs,p){for(const c of rs){const f=[p,c.path].filter(Boolean).join('/');if(c.children)child(c.children,f);else leaves.push({...c,path:f,guards:[...guards,...(c.guards||[])],router:slash(path.relative(source,file))});}}child(r.children,full);}else leaves.push({...r,path:full,guards,router:slash(path.relative(source,file))}); } }
walk(source+'/src/app/app-routing.module.ts');
const guardNames=['authGuard','individualAuthGuard','organizationAuthGuard','staffManagementGuard','operationsAccessGuard'];
const context=Object.fromEntries(guardNames.map(n=>[n,n]));
function targetRoutes(file) { const {sf,result}=arrays(file); return result.flatMap(a=>vm.runInNewContext(a.getText(sf),context)); }
context.legacyRedirects=targetRoutes(target+'/src/app/data/routes.model.ts');
function flatten(file,prefix=''){return targetRoutes(file).flatMap(r=>{const full=[prefix,r.path].filter(Boolean).join('/');if(r.loadChildren){const m=r.loadChildren.toString().match(/import\(['"]([^'"]+)/);return flatten(slash(path.resolve(path.dirname(file),m[1]))+'.ts',full);}const load=r.loadComponent?.toString();const m=load?.match(/import\(['"]([^'"]+)/);return [{path:full,guards:r.canActivate||[],redirectTo:typeof r.redirectTo==='function'?r.redirectTo.toString().match(/createUrlTree\(\['([^']+)'/)?.[1]:r.redirectTo?('/'+r.redirectTo.replace(/^\//,'')):undefined,pathMatch:r.pathMatch,data:r.data,title:r.title,componentFile:m?slash(path.relative(target,path.resolve(path.dirname(file),m[1])))+'.ts':undefined,router:slash(path.relative(target,file))}];});}
const targets=flatten(target+'/src/app/app.routes.ts');
if(!fs.existsSync(out+'/target-routes-before.json'))fs.writeFileSync(out+'/target-routes-before.json',JSON.stringify(targets,null,2));
const shape=p=>p.replace(/:[^/]+/g,':param');
const rows=leaves.map(s=>{const t=targets.find(t=>t.path===s.path)||targets.find(t=>shape(t.path)===shape(s.path));return {source:s,target:t||null,status:t?(t.redirectTo?'Redirect: workflow verification required':s.path===t.path?'URL present: workflow verification required':'Parameter names differ: inspect consumer'):'No direct URL match: inspect aliases/workflow'};});
fs.writeFileSync(out+'/route-inventory.json',JSON.stringify({sourceRouters:routerInventory,unmountedRouters:routerFiles.filter(f=>!visited.has(f)).map(f=>slash(path.relative(source,f))),sourceLeaves:leaves,targetLeaves:targets,mapping:rows},null,2));
const esc=s=>String(s??'—').replace(/\|/g,'\\|');
function table(head,rs){return '| '+head.join(' | ')+' |\n|'+head.map(()=>'---').join('|')+'|\n'+rs.map(r=>'| '+r.map(esc).join(' | ')+' |').join('\n')+'\n';}
fs.writeFileSync(out+'/structural-migration-map.md','# Structural migration map\n\nStatic route-to-page discovery, not certification of functional/API parity. Includes every mounted source route and separately inventories unmounted routers. Component paths are source evidence; no functionality is inferred from filenames. Existing target folders are retained pending workflow review.\n\n'+table(['web URL','web component','web2.0 component / redirect','Status','Structure / API action'],rows.map(r=>[r.source.path,r.source.componentFile?.replace(source+'/','')||r.source.redirectTo,r.target?.componentFile||r.target?.redirectTo,r.status,'Trace full page, dependencies, models and workflow; not yet verified'])));
fs.writeFileSync(out+'/router-migration-map.md','# Router migration map\n\nEvery discovered source router is listed, including unmounted modules. URL presence does not establish guard equivalence or workflow parity. Target authGuard has URL-based organization checks; differing guard names require semantic review.\n\n'+table(['web router','Mounted leaves','web2.0 route owners','Guards / parameters / deep links','Action'],routerInventory.map(r=>{const matches=rows.filter(x=>x.source.router===r.file);return [r.file,matches.length,[...new Set(matches.map(x=>x.target?.router||'unmatched'))].join(', '),'See per-route evidence below; browser refresh/history pending',matches.length?'Preserve module ownership; trace unmatched routes':'Inspect mount/reachability before porting'];}))+'\n'+table(['URL','web guards','web2.0 guards','web2.0 URL','Action'],rows.map(r=>[r.source.path,r.source.guards.join(', '),r.target?.guards.join(', '),r.target?.path,r.status])));
const sfInventory=sourceFiles.filter(f=>/\.(ts|html)$/.test(f)).map(f=>({file:slash(path.relative(source,f)),kind:/service\.ts$/.test(f)?'service':/component\.ts$/.test(f)?'component':/routing\.modules?\.ts$/.test(f)?'router':/\.html$/.test(f)?'template':'model/utility/other'}));
fs.writeFileSync(out+'/source-files.json',JSON.stringify(sfInventory,null,2));
console.log(JSON.stringify({sourceRouters:routerInventory.length,sourceLeafRoutes:leaves.length,targetLeafRoutes:targets.length,unmatched:rows.filter(r=>!r.target).length,parameterDifferences:rows.filter(r=>r.target&&r.target.path!==r.source.path).map(r=>[r.source.path,r.target.path]),sourceFiles:sfInventory.length},null,2));
