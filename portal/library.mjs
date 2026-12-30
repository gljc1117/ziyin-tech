import assert from 'node:assert/strict';
import {articleAccess} from '../src/lib/portal-access.ts';

const channels=['全部','临床案例','技术进展','学术观点','合作动态','学术动态','公司动态','视频科普'];
const centers=[
 ['shanghai-sixth','上海六院','上海市第六人民医院|上海六院|上海交通大学医学院附属第六人民医院|上海第六人民医院'],
 ['tianjin','天津医院','天津医院|天津市天津医院|天津医科大学天津医院'],
 ['henan','河南中医一附院','河南中医药大学第一附属医院|河南中医一附院|河南中医一附|河南中医药大学一附院|河南中医药大学第一附院'],
 ['xiaogan','孝感市中心医院','孝感市中心医院|孝感中心医院|孝感中心|孝感市中心院'],
 ['guangyuan','广元市第一人民医院','广元市第一人民医院|广元第一人民医院|广元中心|广元一院|广元市一院|广元骨科'],
 ['inner-mongolia','内蒙古医大二附院','内蒙古医科大学第二附属医院|内蒙古医科大二附院|内蒙古医科大学二附院|内蒙古医大二附院|内医大二附院|内医大二附|内蒙古医科大学第二附院']
];
const topics=[
 ['/products/chcomct-si#evidence','医学建模','骨盆模型交给科室前，如何复核？'],
 ['/research/shanghai-sixth#evidence','科研方法','跟骨复位研究中，哪些结果可以验证？'],
 ['/hospital-guide#center','中心共建','试点如何约定交付与验收？']
];
function ticker(row){
 return '<section class="brief21" aria-label="最新文章"><div class="wrap"><h2>最新文章</h2>'+
 '<div id="brief-list" aria-live="polite" aria-atomic="true"><a href="'+row.path+'"><time>'+row.date+'</time><span>'+row.title+'</span></a></div>'+
 '<div class="brief-buttons" hidden><button type="button" aria-label="上一篇最新文章">←</button><button type="button" aria-label="下一篇最新文章">→</button></div>'+
 '<a class="brief-all" href="/news">全部文章 <span aria-hidden="true">↗</span></a></div></section>';
}
function catalogue(rows) {
 const opts=channels.map((c,i)=>'<button type="button" data-type="'+c+'" aria-pressed="'+(!i)+'">'+c+'</button>').join('');
 const panel=topics.map(([url,tag,title])=>'<a href="'+url+'"><small>'+tag+'</small><span>'+title+'</span></a>').join('');
 return `<section class="desk21"><div class="wrap">
 <div><h1>全部文章</h1><a href="/journal#column">瑜秀瞳芯讲医学工程 · 系列目录 <span aria-hidden="true">↗</span></a></div>
 <form role="search" action="/news"><label><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" name="q" id="lookup" maxlength="90" autocomplete="off" aria-label="搜索文章" placeholder="搜标题、摘要、作者或关键词"></label><button>搜索</button></form>
 </div></section>
 <div id="shelf21" class="wrap filtration" data-unit="篇" data-limit="12">
 <div class="filteropts" role="group" aria-label="文章分类">${opts}</div>
 <div class="shelf-body"><section aria-label="文章列表"><div class="shelf-filters">
 <select id="institution" aria-label="按医院关键词筛选"><option value="">全部医院</option>${centers.map(([id,name,aka])=>'<option value="'+id+'" data-terms="'+aka+'">'+name+'</option>').join('')}</select>
 <select id="month21" aria-label="按发表月份筛选"><option value="">全部月份</option></select>
 <button id="sorter" type="button" aria-pressed="false">最新优先 ↓</button></div>
 <div id="hospital21" hidden></div>
 <div class="hits"><span id="total" aria-live="polite">共 ${rows.length} 篇</span><button type="button" id="reset">清除筛选</button></div>
 <div class="records">${rows.map(r=>r.html).join('')}</div>
 <p id="none" hidden>没有符合条件的文章。可清除筛选，或扩大到正文检索。</p><div class="pages" aria-label="文章分页"></div>
 <noscript>当前展示最近收录的文章。开启 JavaScript 后可使用分类检索、翻页并查看在线更新。</noscript></section>
 <aside class="notes21"><h2>专题导读</h2>${panel}<div><a id="full21" href="/search?channel=文章">检索文章全文 →</a><a href="/centers#practice">六家医院项目现场 →</a></div></aside>
 </div></div>`;
}
// Use only projected HTML cards. No raw manuscript, authoring data or cached
// online article is copied to a second collection.
export function buildLibrary(files,routes) {
 const source=files.get(routes['/news']);
 const raw=source.match(/<a class="readrow"[^>]*>[\s\S]*?<\/a>/g);
 assert(raw?.length && raw.length===(source.match(/class="readrow"/g)||[]).length);
 const rows=raw.map(html=>{
  const path=html.match(/href="(\/news\/[^"]+)"/)[1];
  const title=html.match(/<h3>([^<]+)<\/h3>/)[1];
  const date=html.match(/<time>(\d{4}\.\d\d\.\d\d)<\/time>/)[1];
  const label=html.match(/data-label="([^"]+)"/)[1];
  const group=label==='临床案例'?'临床案例':label==='学术观点'?'子殷洞察':label==='公司动态'?'企业动态':'项目实践';
  html=html.replace(/data-cat="[^"]+"/,'data-cat="'+group+'"').replace(/<strong[^>]*>.*?<\/strong>/,'<strong aria-hidden="true">↗</strong>');
  return {html,path,date,title,label};
 }).sort((a,b)=>b.date.localeCompare(a.date));
 assert.equal(new Set(rows.map(r=>r.path)).size,rows.length);
 const byPath=new Map(rows.map(r=>[r.path,r]));
 rows.forEach((r,i)=>{
  r.html=r.html.replace(/^<a [^>]*>/,a=>a.replace(/ hidden(?:="")?/,'').replace(/>$/,i<12?'>':' hidden>'));
 });
 for(const [slug] of centers){
  assert(routes['/research/'+slug]&&files.get(routes['/centers/'+slug]).includes('/news?center='+slug),slug);
 }
 const seen=new Set();
 for(const [path,file] of Object.entries(routes)){
  if(seen.has(file))continue;
  seen.add(file);
  let html=articleAccess(files.get(file),path);
  assert(html.includes('class="quick-news"')&&html.includes('class="news-root"'),path);
  if(path==='/news'){
   html=html.replace(/(<main\b[^>]*>)[\s\S]*?<\/main>/,(_,open)=>open+catalogue(rows)+'</main>');
   assert(html.includes('id="shelf21"'));
  }
  if(path==='/'){
   html=html.replace('<div class="hg-home">',()=>ticker(rows[0])+'<div class="hg-home">');
   const newest=rows.slice(0,5).map(r=>'<a href="'+r.path+'"><time>'+r.date+'</time><span>'+r.title+'</span></a>').join('');
   html=html.replace(/<template id="editorial-latest">[\s\S]*?<\/template>/,'');
   html=html.replace('</main>',()=>'<template id="editorial-latest">'+newest+'</template></main>');
   assert(html.includes('id="brief-list"'));
  }
  if(path==='/journal'){
   html=html.replace('<span>医学工程科普　·　现场手记</span>','<a class="arrowlink" href="/news"><span>全部文章</span><b aria-hidden="true">→</b></a>')
     .replace('<div class="reading-links">','<div class="reading-links"><a class="arrowlink" href="/news"><span>浏览全部文章</span><b aria-hidden="true">→</b></a>');
  }
  if(byPath.get(path)?.label==='临床案例')html=html.replace(/href="\/news\?channel=企业动态"><span>企业动态<\/span>/g,'href="/news?channel=临床案例"><span>临床案例</span>');
  if(path==='/'||path==='/news')html=html.replace('</head>','<script defer src="/zy-v6/library.js"></script></head>');
  if(html.includes('id="evidence"'))html=html.replace('</head>','<link rel="stylesheet" href="/zy-v6/pathways.css"></head>');
  html=html.replace('src="/zy-v6/more.js"','src="/zy-v6/more.js?v=21"');
  files.set(file,html);
 }
}
