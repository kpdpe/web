const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../src/app');
const publicModules = new Set(['about','auth','campaign-spotlight','contact','email-redirect','home','legal','partners','platform','pricing','resources','spotlight']);
const publicTemplates = new Set(['crm/unsubscribe.page.html', 'community/community-accept.page.html']);
function walk(dir) { return fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
const entries = walk(path.join(root,'features')).filter(p => p.endsWith('.page.html')).map(p => {
 const relative = path.relative(path.join(root,'features'),p).replaceAll('\\','/');
 const source = fs.readFileSync(p,'utf8');
 return {file:'features/'+relative, excluded:(publicModules.has(relative.split('/')[0]) && relative !== 'resources/resource-editor.page.html') || publicTemplates.has(relative), headingCount:(source.match(/<app-tab-section-heading\b|<h[1-6]\b[^>]*class="[^"]*platform-section-title-bar/g)||[]).length, sharedSurfaces:[...new Set(source.match(/<app-(?:channel-guided-creation|channel-downloads|newui-downloads|intake-editor|sponsorship-packages|sponsorship-orders|teams|add-outside-contribution)\b/g)||[])].map(s=>s.slice(1)), legacyBodies:(source.match(/crm-data-imp-box/g)||[]).length, informationCards:source.includes('platform-information-grid')};
}).filter(e => !e.excluded).map(({excluded,...e})=>e);
const shared = walk(path.join(root,'shared')).filter(p=>p.endsWith('.html')).map(p=>({file:path.relative(root,p).replaceAll('\\','/'),headingCount:(fs.readFileSync(p,'utf8').match(/<app-tab-section-heading\b|<h[1-6]\b[^>]*class="[^"]*platform-section-title-bar/g)||[]).length})).filter(e=>e.headingCount);
const result={scope:'Static audit of authenticated feature page templates; public marketing/auth/invitation templates excluded. Runtime state and computed-style verification require authentication.', pages:entries.length, files:[...entries,...shared].length, headings:[...entries,...shared].reduce((n,e)=>n+e.headingCount,0), entries, shared};
const json=JSON.stringify(result,null,2)+'\n';
if(process.argv.includes('--write')) fs.writeFileSync(path.resolve(__dirname,'../docs/migration-contract/postlogin-surface-inventory.json'),json);
console.log(json);