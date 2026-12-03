import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
export const root=process.cwd(), source='E:/GiveAnywhere/WebApps/GoGiveAnywhere.Web';
export function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
export const codeFiles=walk(root+'/src').filter(f=>/\.(ts|html|css)$/.test(f)&&!f.endsWith('.spec.ts'));
const occurrences=[];
for(const file of codeFiles){const lines=fs.readFileSync(file,'utf8').split('\n');lines.forEach((line,i)=>{if(/<img|<svg|url\(|\bcontent\s*:|mask-image|bi-[\w-]+|e-icons|iconCss|icon:|web-action-|&#\d+;|[✓✕✎🔍]/u.test(line))occurrences.push({file:path.relative(root,file).replaceAll('\\','/'),line:i+1,context:line.trim()});});}
const sourceMenu=fs.readFileSync(source+'/src/app/shared/sub-menu/sub-menu.component.html','utf8');
const sourceMappings=[...sourceMenu.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>\s*<span>([^<]+)<\/span>/g)].map(m=>({label:m[2].trim(),asset:'/'+m[1].slice(m[1].indexOf('assets/'))}));
const hashes=new Map();for(const file of walk(root+'/public/assets')){if(!/\.(png|svg|webp|jpg|woff2?)$/i.test(file))continue;const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');hashes.set(hash,[...(hashes.get(hash)||[]),path.relative(root,file).replaceAll('\\','/')]);}
fs.mkdirSync(root+'/docs/icon-audit',{recursive:true});
fs.writeFileSync(root+'/docs/icon-audit/inventory.json',JSON.stringify({scannedFiles:codeFiles.length,modules:[...new Set(codeFiles.map(f=>path.relative(root+'/src/app/features',f).split(path.sep)[0]).filter(m=>m!=='..'))],occurrences,sourceMappings,duplicateAssets:[...hashes.values()].filter(a=>a.length>1)},null,2));
console.log(JSON.stringify({files:codeFiles.length,occurrences:occurrences.length,sourceMappings},null,2));
