import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {paths} from '../src/routing.mjs';
const root = path.resolve(import.meta.dirname,'..','.build/serve/preview');
const read = file=>fs.readFile(path.join(root,file),'utf8');
const pages = Object.values(paths).flatMap(p=>Object.values(p));
const pageId=pathname=>pathname.replace(/\/$/,'').replaceAll('/','-');
const origin='https://ai.math.ms/preview/';
const contents=[], titles={}, ids=new Set(), targets=new Set();
for (const location of pages) {
  const page=await read(location+'index.html');
  const id=pageId(location);
  const title=page.match(/<title>(.*?)<\/title>/s)[1];
  titles[id]=title;
  ids.add(id);
  const content=page.match(/<div id="root">([\s\S]+?)<\/div><script id="page-route"/)[1]
    .replace(/\b(href|src)="([^"]+)"/g,(match,attr,link)=>{
      const u=new URL(link,new URL(location, origin));
      if(!u.href.startsWith(origin))return match;
      const to=pageId(u.pathname.slice('/preview/'.length))+(u.hash?'--'+decodeURIComponent(u.hash.slice(1)):'');
      targets.add(to);
      return attr+'="#'+to+'"';
    })
    .replace(/\s(id|aria-labelledby|aria-describedby|aria-controls|for)="([^"]+)"/g,(match,key,value)=>{
      const next=value.split(' ').map(item=>id+'--'+item).join(' ');
      if(key==='id'){assert(!ids.has(next),next);ids.add(next);}
      return ' '+key+'="'+next+'"';
    });
  contents.push('<div id="'+id+'" class="offline-page" lang="'+location.slice(0,2)+'">'+content+'</div>');
}
for(const t of targets)assert(ids.has(t),t);
const css=await read('assets/'+(await fs.readdir(path.join(root,'assets'))).find(f=>f.endsWith('.css')));
const icon=await read('assets/favicon.svg');
const output=`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titles.de}</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="data:image/svg+xml;base64,${Buffer.from(icon).toString('base64')}">
<style>${css}
#root>.offline-page{display:none}
#root>.offline-page:target,#root>.offline-page:has(:target),#root:not(:has(:target))>#de{display:block}
#root>.offline-page.active{display:block}
#root.has-selection>.offline-page:not(.active){display:none}
</style></head>
<body><div id="root">${contents.join('\n')}</div>
<script>
const titles=${JSON.stringify(titles).replaceAll('<','\\u003c')};
const root=document.getElementById('root');
function update(){
  const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const active=target?.closest('.offline-page')||document.getElementById('de');
  const anchor=target?.id.split('--').slice(1).join('--')||'';
  root.querySelector('.active')?.classList.remove('active');
  active.classList.add('active');
  root.classList.add('has-selection');
  document.title=titles[active.id];
  document.documentElement.lang=active.lang;
  for(const a of active.querySelectorAll('.global-language a')){
    const next=a.hash.split('--')[0];
    a.hash=anchor && document.getElementById(next.slice(1)+'--'+anchor)?next+'--'+anchor:next;
  }
  if(anchor==='main')target.focus();
  if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}));
}
window.addEventListener('hashchange',update);
document.addEventListener('click',event=>{if(event.target.closest('.paper-toolbar button'))window.print()});
update();
</script></body></html>`;
assert(!output.includes('src="./'));
await fs.writeFile(process.argv[2],output);
await fs.writeFile(path.resolve(root,'..','offline.html'),output);
console.log('offline document:',pages.length,'pages,',targets.size,'internal targets verified,',Buffer.byteLength(output),'bytes');
