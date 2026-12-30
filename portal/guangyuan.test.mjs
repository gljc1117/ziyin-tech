import {strict as assert} from 'node:assert';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {publicCatalog} from './catalog-source.mjs';
import {gyId,projectGuangyuan} from './guangyuan.mjs';
import {syncEditorial,needsReview} from './editorial.mjs';

const catalog=await publicCatalog();
const article=catalog.articles.find(item=>item.id===gyId);
const path='/news/'+gyId;
const reading=JSON.parse(readFileSync('portal/reading.json'));
function fixture(){
 const list='<a class="readrow" href="/news/old"></a>';
 return new Map([['home','<div class="journal-grid"></div>'],['archive',list],['search',list],['index-text.js','window.siteText={};']]);
}
async function check(articles,options={},read){
 const files=fixture();
 const routes={'/':'home','/news':'archive','/search':'search'};
 const model=await projectGuangyuan({...catalog,articles,...options},files,read);
 const delta=syncEditorial(files,routes,model,reading,'2026-12-30');
 return {files,routes,delta};
}

test('only the reviewed editorial projection reaches a single URL and the two indexes',async()=>{
 assert(article&&needsReview(article));
 const {files,delta}=await check([article]);
 assert.deepEqual(Object.keys(delta),[path]);
 const page=files.get(delta[path]);
 assert.equal((page.match(/data-zoom /g)||[]).length,6);
 assert.equal([...files.keys()].filter(k=>k.includes('gy-bone-')).length,6);
 assert.equal((page.match(/https:\/\/doi.org\//g)||[]).length,3);
 for(const entry of ['archive','search','index-text.js']){
  const body=files.get(entry);
  assert.equal(body.split(path).length,2);
 }
 for(const [name,body] of files){
  if(typeof body!=='string')continue;
  assert(!body.includes(article.title)&&!body.includes(article.summary),name);
  assert(!/\d+\s*岁|住院号|就诊日期|就诊时间|姓名|\/images\/news\//.test(body),name);
 }
 assert(!/href="(?:\/contact|tel:|mailto:)|data-inquiry/.test(page));
});

test('withdrawal, changed source, duplicate, block, or bad photo leave neither files nor links',async()=>{
 for(const group of [[],[{...article,status:'candidate'}],[{...article,summary:'revised'}],
   [{...article,category:'公司动态'}],[article,article]]){
  const {files,delta}=await check(group);
  assert.deepEqual(delta,{});
  assert.deepEqual(files,fixture());
 }
 for(const [option,reader] of [[{canDisplayNews:()=>false}], [{},()=>Buffer.from('wrong image')], [{},()=>{throw Object.assign(new Error(),{code:'ENOENT'})}]]){
  const {files,delta}=await check([article],option,reader);
  assert.deepEqual(delta,{});
  assert.deepEqual(files,fixture());
 }
 const legacy=readFileSync('src/app/news/[id]/page.tsx','utf8');
 assert(legacy.includes(gyId));
 assert.equal((legacy.match(/if \(id === staticEdition\)/g)||[]).length,2);
});
