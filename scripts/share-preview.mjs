// Build to a clean staging directory. Never change indexing or the language
// preference on the normal site. Only the files below preview/ are shareable.
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root = path.resolve(import.meta.dirname, '..');
const stage = await fs.mkdtemp(path.join(root, '.build', 'share-'));
for (const name of ['src','scripts','package.json','CNAME'])
  await fs.cp(path.join(root,name),path.join(stage,name),{recursive:true});
await fs.symlink(await fs.realpath(path.join(root,'node_modules')),path.join(stage,'node_modules'),'dir');
for (const [file,key] of [['src/routing.mjs','ai-mathematics-language'],['src/components/Layout.tsx','ai-mathematics-language-transfer']]) {
  const filePath = path.join(stage,file);
  let txt = await fs.readFile(filePath,'utf8');
  assert(txt.includes('"'+key+'"'));
  await fs.writeFile(filePath,txt.replace('"'+key+'"','"preview-'+key+'"'));
}
const address='https://ai.math.ms/preview/';
execFileSync(process.execPath,['scripts/build.mjs'],{cwd:stage,env:{...process.env,SITE_URL:address},stdio:'inherit'});
const files=JSON.parse(await fs.readFile(path.join(stage,'generated-files.json'),'utf8'));
const dest=path.join(root,'.build','serve','preview');
await fs.rm(dest,{recursive:true,force:true});
for (const file of files) {
  if (!file.endsWith('.html') && !/^assets\/[^/]+\.(?:png|svg|js|css)$/.test(file)) continue;
  const target=path.join(dest,file);
  await fs.mkdir(path.dirname(target),{recursive:true});
  if (!file.endsWith('.html')) {await fs.copyFile(path.join(stage,file),target);continue;}
  let html=await fs.readFile(path.join(stage,file),'utf8');
  const label=html.includes('lang="de"') ? 'Vorschau' : 'Preview';
  html=html.replace('content="index,follow"','content="noindex,nofollow"')
    .replace('<title>','<title>'+label+' · ')
    .replace(/((?:property="og:title"|name="twitter:title") content=")/g,'$1'+label+' · ');
  assert(html.includes('name="robots" content="noindex,nofollow"'), file);
  assert(!html.includes('content="index,follow"'), file);
  if (!file.includes('404') && file!=='index.html') assert(html.includes(address),file);
  await fs.writeFile(target,html);
}
await fs.rm(stage,{recursive:true,force:true});
console.log(dest);
