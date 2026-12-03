import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=process.cwd(),source='E:/GiveAnywhere/WebApps/GoGiveAnywhere.Web';
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=walk('src').filter(f=>/\.(ts|html|css)$/.test(f)&&!f.endsWith('.spec.ts'));
const missing=[],glyphs=new Set(),inlineSvg=[],unicode=[];
const font=fs.readFileSync('public/assets/bootstrap-icons/bootstrap-icons.css','utf8');
for(const f of files){const s=fs.readFileSync(f,'utf8');for(const m of s.matchAll(/["'`](\/assets\/[^"'`\s<>?#)]+\.(?:png|webp|svg|jpg|woff2?))/g))if(!fs.existsSync('public'+m[1]))missing.push({file:f,asset:m[1]});for(const m of s.matchAll(/\bbi-([a-z0-9]+(?:-[a-z0-9]+)*)/g))if(m[1]!=='weekly'&&!font.includes('.bi-'+m[1]+'::before'))glyphs.add(m[1]);if(s.includes('<svg'))inlineSvg.push(f);if(/&#(?:128274|9993|8635|9965|9825|8230|9678|9745|9684);/.test(s))unicode.push(f);}
const changes=JSON.parse(fs.readFileSync('docs/icon-audit/changes.json','utf8'));
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const assetChecks=changes.ported.map(a=>({asset:a,match:sha('public'+a)===sha(source+'/src'+a)}));
const result={scannedFiles:files.length,missingAssets:missing,missingBootstrapGlyphs:[...glyphs],sourceAssetChecks:assetChecks,inlineSvgFiles:inlineSvg,unicodePlaceholderFiles:unicode};
fs.writeFileSync('docs/icon-audit/validation.json',JSON.stringify(result,null,2));console.log(JSON.stringify({...result,sourceAssetChecks:assetChecks.length},null,2));if(missing.length||glyphs.size||assetChecks.some(a=>!a.match))process.exitCode=1;
