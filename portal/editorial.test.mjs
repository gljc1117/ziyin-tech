import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {syncEditorial} from './editorial.mjs';

const article={
 id:'sample-20260109',category:'合作动态',status:'approved',title:'项目说明',summary:'内容简介',
 sourcePublishedAt:'2025-12-29',dateLabel:'2025年12月29日 · 来源单位',
 sections:[{heading:'### 概要',paragraphs:['检索用的正文词语']}],
 sectionTables:{'### 概要':{caption:'进度表',columns:['事项'],rows:[['表内检索词']]}},
 references:[{title:'手册',url:'https://example.org/manual'},{title:'不作为链接',url:'javascript:invalid'}],
 cover:{url:'/images/not-public.png'},gallery:[]
};
const path='/news/'+article.id;
function run(articles,dates={},now='2026-01-10'){
 const routes={'/':'home','/news':'list','/search':'search','/news/archived':'old'};
 const base='<a class="readrow" href="/news/archived"></a>';
 const files=new Map([['list',base],['search',base],['index-text.js','window.siteText={};'],
  ['home','<div class="journal-grid"></div>']]);
 const source={articles,dates,canDisplayNews:a=>a.title!=='禁止条目',
  navigation:'<script src="/zy-v6/more.js"></script></head><body>',footer:'</body></html>'};
 const added=syncEditorial(files,routes,source,{},now);
 return {added,files,text:[...files.values()].join(' '),page:files.get(routes[path])};
}
test('new, amended, withdrawn and removed source rebuild from the same base',()=>{
 const fresh=run([article]);
 assert.deepEqual(Object.keys(fresh.added),[path]);
 for(const name of ['home','search','list','index-text.js']){
  assert(fresh.files.get(name).includes(path));assert(fresh.files.get(name).includes('项目说明'));
 }
 assert(fresh.files.get('index-text.js').includes('表内检索词'));
 assert(fresh.page.includes('2026.01.09')&&!fresh.page.includes('###'));
 assert(fresh.page.includes('https://example.org/manual')&&!fresh.text.includes('javascript:'));
 assert(!fresh.text.includes(article.cover.url));
 const update=run([{...article,title:'修订标题'}]);
 assert(!update.text.includes(article.title)&&update.page.includes('修订标题'));
 for(const input of [[],[{...article,status:'withdrawn'}]])assert(!run(input).text.includes(path));
});
test('preview, archived, invalid and not-yet-published sources never enter the delta',()=>{
 for(const delta of [{status:'candidate'},{status:undefined},{title:'禁止条目'},{id:'archived'},
   {id:'../outside'},{id:'00000000-0000-4000-8000-000000000001'},{id:'tomorrow-20260111'}]){
  assert.deepEqual(run([{...article,...delta}]).added,{});
 }
 assert.throws(()=>run([article,article]),/Duplicate/);
 assert(run([article],{[article.id]:'2026-01-08'}).page.includes('2026.01.08'));
});
test('clinical and restricted records do not enter public markup or the search index',()=>{
 for(const delta of [{category:'临床案例'},{caseProfile:{}},{referenceNote:'不同意公开'},
  {sections:[{heading:'记录',paragraphs:['单病例']}]},
  {sections:[{heading:'记录',paragraphs:[],items:['住 院 号']}]},
  {gallery:[{alt:'报告二维码'}]},{sectionTables:{x:{rows:[['仅供内部']]}}}]){
   const result=run([{...article,...delta}]);
   assert(!result.text.includes(article.title)&&!result.text.includes(article.id));
 }
});
test('source strings cannot inject markup in lists, reader or home',()=>{
 const r=run([{...article,title:'<em>literal</em>',sections:[{heading:'<img>',paragraphs:['<script>bad</script>']}]}]);
 assert(!r.page.includes('<img>')&&!r.page.includes('<script>bad'));
 for(const name of ['home','search','list'])assert(!r.files.get(name).includes('<em>'));
});
test('both Next consumers use the fresh manifest',()=>{
 for(const file of ['next.config.ts','src/app/sitemap.ts']){
  const s=readFileSync(new URL('../'+file,import.meta.url),'utf8');
  assert(s.includes('portal/synced.json')&&s.includes('...synced'));
 }
});
