import assert from 'node:assert/strict';
import {annualId,projectAnnualReview} from './annual-2026.mjs';

// All surfaces use the very same public projection. Never copy the raw catalogue,
// operational notes, cover images, files or case profiles into public/ or JSON.
const domain='https://www.chcomct.cn';
const pathOf=id=>'/news/'+id;
const str=value=>String(value??'').replaceAll('瑜秀曈芯','瑜秀瞳芯');
const escape=value=>str(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
 .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const isUUID=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
export function needsReview(a){
 if(a.caseProfile||/临床案例|临床病例|病例分享|病例报告|病例展示|病例总结|单病例|病例信息已经脱敏|患者知情同意|住院号|报告二维码/.test(
  [a.category,a.title,a.dateLabel,a.sourceAttribution,a.summary,a.referenceNote].join(' ')))return true;
 // A mislabelled article can still contain case markers anywhere in its text.
 // These checks are a backstop, not a substitute for the human release review.
 const text=JSON.stringify([a.id,a.title,a.dateLabel,a.byline,a.summary,a.sourceAttribution,
  a.sections,a.sectionTables,a.referenceNote,a.references,a.gallery,a.sectionImages,a.cover])
  .normalize('NFKC').replace(/[\s\u200b-\u200d\ufeff]/gu,'');
 return /单病例|本病例|该患者|病例已脱敏|个案报告|报告二维码|病历号|住院号|门诊号|就诊号|患者编号|患者姓名|病人姓名|身份证号|患者电话|Patient(?:ID|Name)|禁止公开|不予公开|不得公开|不允许公开|不同意公开|未经授权|未获授权|禁止外传|仅供内部|待脱敏|待授权|禁止发布|暂缓发布|未脱敏/i.test(text);
}
// Match the original editorial publication date, rather than the event date.
function publication(a,dates){
 const suffix=/-([0-9]{4})([0-9]{2})([0-9]{2})$/.exec(a.id);
 const value=dates[a.id]||(suffix?suffix.slice(1).join('-'):a.sourcePublishedAt||a.eventDate);
 const day=str(value).slice(0,10);
 assert(/^\d{4}-\d{2}-\d{2}$/.test(day)&&!isNaN(Date.parse(day))&&new Date(day).toISOString().startsWith(day),'Invalid editorial publication date');
 return day;
}
export function candidates({articles,dates,canDisplayNews},routes,now){
 const results=new Map(),counts={existing:0,review:0,scheduled:0};
 for(const a of articles){
  if(a.status!=='approved'||!a.title?.trim()||!canDisplayNews({title:a.title.trim()}))continue;
  if(!/^[a-z0-9][a-z0-9_-]{0,186}$/.test(a.id)||isUUID.test(a.id))continue;
  if(Object.hasOwn(routes,pathOf(a.id))){counts.existing++;continue}
  // Editorial approval cannot silently expand a clinical grant or identify a hospital.
  if(needsReview(a)){counts.review++;continue}
  const date=publication(a,dates);
  if(date>now){counts.scheduled++;continue}
  assert(!results.has(a.id),'Duplicate new editorial slug');
  assert(a.sections?.length&&a.sections.every(s=>Array.isArray(s.paragraphs)),'Missing editorial body');
  const by=str(a.byline||a.dateLabel?.split(/\s*·\s*/).slice(1).join(' · ')||'子殷科技');
  const category=str(a.category||'公司动态');
  const channel=category==='学术观点'?'子殷洞察':['合作动态','技术进展','学术动态','视频科普','项目实践'].includes(category)?'项目实践':'企业动态';
  results.set(a.id,{a,by,category,channel,date:date.replaceAll('-','.'),path:pathOf(a.id)});
 }
 // Feature the year-end report among same-day entries; later dates still lead.
 const rows=[...results.values()].sort((x,y)=>y.date.localeCompare(x.date)||
  Number(y.a.id===annualId)-Number(x.a.id===annualId)||x.path.localeCompare(y.path));
 return {rows,counts};
}
function reference(r){
 const name=escape(r.title);
 try{
  const u=new URL(r.url,domain);
  if(!/^https:\/\//i.test(r.url)||u.protocol!=='https:'||u.username||u.password||
    /\.(png|jpg|jpeg|webp|svg|gif)(?:$|\?)/i.test(u.href)||u.pathname.startsWith('/images/'))return name;
  return '<a href="'+escape(u.href)+'" rel="noreferrer noopener" target="_blank">'+name+'</a>';
 }catch{return name}
}
function grid(t){
 assert(t?.columns?.length&&Array.isArray(t.rows)&&t.rows.every(row=>row.length===t.columns.length),'Bad editorial table');
 const cells=(r,tag)=>r.map(x=>'<'+tag+(tag==='th'?' scope="col"':'')+'>'+escape(x)+'</'+tag+'>').join('');
 return '<div class="catalog-table" role="region" tabindex="0" aria-label="'+escape(t.caption||'数据表')+'"><table>'+
  '<caption>'+escape(t.caption)+'<small class="catalog-scroll">表格较宽时可横向滑动</small></caption>'+
  '<thead><tr>'+cells(t.columns,'th')+'</tr></thead><tbody>'+
  t.rows.map(row=>'<tr>'+cells(row,'td')+'</tr>').join('')+'</tbody></table></div>';
}
// Preserve the limitation itself, changing the internal lead-in only.
const publicLabels=value=>str(value).replace(/(^|[。！？])限定(?:必)?须保留：/gu,'$1证据局限：')
 .replace(/(^|[。！？])时间必须标明：/gu,'$1时间说明：');
const lead=a=>publicLabels(a.summary);
function render(row,source,reading){
 const {a,path,category,date,by}=row;
 const title=escape(a.title),summary=escape(lead(a));
 const annualSocial=row.annualCover?`<meta property="og:type" content="article">
 <meta property="og:title" content="${title}"><meta property="og:description" content="${summary}">
 <meta property="og:url" content="${domain}${path}"><meta property="og:image" content="${domain}/zy-v6/${row.annualCover.file}">
 <meta property="og:image:width" content="${row.annualCover.width}"><meta property="og:image:height" content="${row.annualCover.height}">
 <meta property="og:image:alt" content="${escape(row.annualCover.caption)}"><meta property="article:published_time" content="${escape(a.sourcePublishedAt)}">`:'';
 const heads=[],grids=new Map(Object.entries(a.sectionTables||{}));
 const sections=a.sections.map((s,i)=>{
  const h=escape(str(s.heading).replace(/^\s*#{1,6}\s+/u,'')),tag=s.headingLevel===3?'h3':'h2';
  if(h)heads.push('<a href="#s'+i+'">'+h+'</a>');
  const t=grids.get(s.heading);grids.delete(s.heading);
  return (row.sectionSeparators?.includes(i)?'<hr>':'')+(h?'<'+tag+' id="s'+i+'">'+h+'</'+tag+'>':'')+
   s.paragraphs.map((p,j)=>{
    const text=escape(publicLabels(p));
    return '<p>'+(row.paragraphStrong?.[i]?.includes(j)?'<strong>'+text+'</strong>':text)+'</p>'+(row.paragraphFigures?.[i]?.[j]||'');
   }).join('')+
   (s.items?.length?'<ul>'+s.items.map(x=>'<li>'+escape(x)+'</li>').join('')+'</ul>':'')+(t?grid(t):'')+
   (row.figures?.[i]||'');
 }).join('')+[...grids.values()].map(grid).join('');
 const refs=(a.references||[]).map(r=>'<li>'+reference(r)+'</li>').join('');
 const notes=[a.referenceNote,a.sourceAttribution].filter(Boolean).map(n=>'<p>'+escape(n)+'</p>').join('');
 const issue=a.id.startsWith('yuxiutongxin-medical-engineering-');
 const protect=!!row.caseNav||issue||category==='学术观点'||/医学工程科普|瑜秀瞳芯讲医学工程|健康科普/.test(by+title);
 let top=source.navigation,foot=source.footer;
 if(protect){
  top=top.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/,()=>row.caseNav||reading.nav)
   .replace(/<a class="consult"[^>]*>[\s\S]*?<\/a>/g,'');
  foot=foot.replace(/<footer\b[\s\S]*?<\/footer>/,()=>row.caseNav?reading.foot.replace('瑜秀瞳芯讲医学工程','子殷科技 · 医学工程案例'):reading.foot);
 }
 const content='<div class="abstract">'+summary+'</div>'+sections+
  (notes?'<div class="catalog-source">'+notes+'</div>':'')+
  (refs?'<details class="extra refs"><summary>参考资料（'+a.references.length+'）</summary><ol>'+refs+'</ol></details>':'')+(row.related||'');
 const page=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
 <link rel="canonical" href="${domain}${path}"><script src="/zy-v6/entry.js"></script>
 <meta name="theme-color" content="#041728"><meta name="description" content="${escape(Array.from(lead(a)||a.title).slice(0,155).join(''))}">
 <title>${title}｜子殷科技</title>${annualSocial}<link rel="stylesheet" href="/zy-v6/editorial.css">${top}
 <main id="main" tabindex="-1" class="inner articlepage"><section class="headline wrap">
 <div class="crumbs"><a href="/">首页</a><i>/</i><a href="/news">全部文章</a><i>/</i><span>${escape(category)}</span></div>
 <h1>${title}</h1><div class="by"><time>${date}</time><span>${escape(by)}</span></div>
 ${heads.length?'<details class="catalog-jump"><summary>本文目录</summary>'+heads.join('')+'</details>':''}</section>
 <div class="wrap storybody"><article class="prose">${content}<div class="endlinks"><a class="internal" href="/news">← 返回全部文章</a></div></article>
 <aside><div class="sticky-side"><strong>文章目录</strong><div class="contents">${heads.join('')}</div></div></aside></div>
 ${issue?'<section class="inside-block fog"><div class="wrap"><div class="overline"><i></i>继续阅读</div><div class="morelinks"></div></div></section>':''}</main>${foot}`;
 assert(page.includes('</html>')&&page.includes('/zy-v6/more.js'));
 if(protect)assert(!/href="(?:\/contact|tel:|mailto:)|class="consult"/.test(page),'Unexpected educational CTA');
 const text=content.replace(/<[^>]+>/g,' ').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&#39;',"'")
  .replaceAll('&quot;','"').replaceAll('&amp;','&').replace(/\s+/g,' ').trim();
 return {page,text:[a.title,by,category,date,text].map(str).join(' ')};
}
function card({a,path,category,date,by,channel},global){
 const intro=Array.from(lead(a));
 return `<a class="readrow" href="${path}" data-cat="${global?'文章':channel}" data-label="${escape(category)}" data-date="${date}" data-author="${escape(by)}" hidden><div><span>${escape(category)}</span><time>${date}</time></div><div><h3>${escape(a.title)}</h3><p>${escape(intro.slice(0,145).join(''))}${intro.length>145?'…':''}</p></div><strong>${global?'查看':'阅读'} →</strong></a>`;
}
export function syncEditorial(files,routes,source,reading,now=new Date(Date.now()+8*3600000).toISOString().slice(0,10)){
 const {rows,counts}=candidates(source,routes,now);
 if(source.guangyuan){
  assert(!Object.hasOwn(routes,source.guangyuan.path));
  rows.unshift(source.guangyuan);
  rows.sort((a,b)=>b.date.localeCompare(a.date));
 }
 const added={},index=[];
 for(const row of rows){
  const {path,a}=row,file='catalog-'+a.id+'.html';
  assert(!files.has(file));
  const {page,text}=render(projectAnnualReview(row,files),source,reading);
  files.set(file,page);added[path]=file;
  index.push(';window.siteText['+JSON.stringify(path)+']='+JSON.stringify(text)+';');
 }
 if(rows.length){
  files.set('index-text.js',files.get('index-text.js').toString()+'\n'+index.join('\n')+'\n');
  for(const name of ['/news','/search']){
   const key=routes[name],html=files.get(key);
   const first=html.search(/<a class="readrow"[^>]*href="\/news\//);
   assert(first!==-1);
   const cards=rows.map(row=>card(row,name==='/search')).join('');
   files.set(key,html.slice(0,first)+cards+html.slice(first));
  }
  const latest=rows.slice(0,3).map(({path,date,a})=>'<a href="'+path+'"><time>'+date+'</time><span>'+escape(a.title)+'</span></a>').join('');
  const before='<div class="journal-grid">';
  const home=files.get(routes['/']);
  assert(home.includes(before));
  files.set(routes['/'],home.replace(before,()=>'<template id="editorial-latest">'+latest+'</template>'+before));
  Object.assign(routes,added);
 }
 console.log('Public editorial sync',JSON.stringify({...counts,added:rows.length,day:now}));
 return added;
}
