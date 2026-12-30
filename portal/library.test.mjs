import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {articleAccess} from '../src/lib/portal-access.ts';
import {navigation} from '../src/lib/portal-shell.ts';
import {buildLibrary} from './library.mjs';
const reading=JSON.parse(readFileSync(new URL('reading.json',import.meta.url)));

test('both live headers expose the collection without reintroducing a sales link',()=>{
 for(const study of [false,true]){
  const base=study?navigation.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/,reading.nav)
    .replace(/<a class="consult"[^>]*>[\s\S]*?<\/a>/g,''):navigation;
  const top=articleAccess(base,study?'/journal':'/news/live');
  assert.equal(top.match(/class="quick-news" href="\/news"/g)?.length,1);
  assert.equal(top.match(/class="news-root" href="\/news"/g)?.length,1);
  assert.match(top,/\/zy-v6\/library.css/);
  if(study)assert.doesNotMatch(top,/href="\/contact"|class="consult"/);
 }
});

test('only public rows reach the dated shelf, latest headlines and clinical return link',()=>{
 const routes={'/':'home','/news':'archive','/news/clinical':'clinical'};
 const home=navigation+'<main><div class="hg-home">guide</div></main>';
 const rows=['older','clinical'].map((k,i)=>'<a class="readrow" data-cat="企业动态" data-label="'+
  (i?'临床案例':'公司动态')+'" href="/news/'+k+'" hidden><time>2026.12.0'+(i+1)+'</time><h3>'+k+'</h3></a>');
 const files=new Map([['home',home],['archive',navigation+'<main>'+rows.join('')+'</main>'],
  ['clinical',navigation+'<main><a href="/news?channel=企业动态"><span>企业动态</span></a></main>']]);
 for(const name of ['shanghai-sixth','tianjin','henan','xiaogan','guangyuan','inner-mongolia']){
  routes['/centers/'+name]=name;
  routes['/research/'+name]=name+'-study';
  files.set(name,navigation+'<a href="/news?center='+name+'">本院相关文章</a>');
  files.set(name+'-study',navigation);
 }
 buildLibrary(files,routes);
 const shelf=files.get('archive');
 assert.match(shelf,/class="news-root" href="\/news" aria-current="page"/);
 assert.match(shelf,/data-cat="临床案例" data-label="临床案例"/);
 assert.equal(shelf.match(/class="readrow"/g)?.length,2);
 assert.ok(shelf.indexOf('href="/news/clinical"')<shelf.indexOf('href="/news/older"'));
 assert.match(files.get('home'),/id="brief-list"[^>]*><a href="\/news\/clinical"/);
 assert.match(files.get('clinical'),/channel=临床案例/);
});
