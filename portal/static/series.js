'use strict';
// Only the current anonymous feed may contribute to this browser's directory.
// Reuse the article markup, never treat editorial text as HTML.
(()=>{
 const stack=document.querySelector('#essays');
 if(!stack||typeof createNewsFeed!=='function')return;
 const feed=createNewsFeed(), seen=new Set([...stack.querySelectorAll('[data-essay] .episode')].map(el=>Number(el.textContent.match(/\d+/)[0])));
 const base=stack.querySelector('[data-essay]'), guide=document.querySelector('#issue-05');
 if(!base||!guide)return;
 feed.load().then(()=>{
  const rows=new Map();
  for(const [path,item] of feed.published){
   const m=item.title.match(/^《?瑜秀瞳芯讲医学工程》?\s*第\s*(\d{1,4})\s*期\s*[·｜|：:—\-]?\s*(.+)$/);
   if(!m||!String(item.byline).includes('瑜秀瞳芯')||item.category!=='学术观点')continue;
   const n=Number(m[1]);
   if(n&&!seen.has(n))rows.set(n,rows.has(n)?null:{path,item,title:m[2]});
  }
  let n=Math.max(...seen),added=0;
  while(rows.get(n+1)){
   const {path,item,title}=rows.get(++n),tag='第 '+String(n).padStart(2,'0')+' 期',date=issueDate(item.published_at);
   const el=base.cloneNode(true),tpl=guide.cloneNode(true);
   el.hidden=false;
   el.querySelector('.episode').replaceChildren(document.createTextNode(tag),newsNode('time',date));
   el.querySelector('h3').textContent=title;
   el.querySelector('p').textContent=item.summary||'打开原文，继续阅读。';
   el.querySelector('.post-links a').href=path;
   tpl.id='live-issue-'+n;
   el.querySelector('[data-read]').dataset.read=tpl.id;
   const pane=tpl.content.querySelector('.long-read');
   pane.querySelector('.overline').textContent='瑜秀瞳芯讲医学工程 · '+tag;
   pane.querySelector('h2').textContent=title;
   pane.querySelector('p').textContent=el.querySelector('p').textContent;
   pane.querySelectorAll('p')[1].remove();
   pane.querySelector('small').textContent='瑜秀瞳芯　/　'+date+'　·　医学工程科普';
   pane.querySelector('a').href=path;
   stack.append(el,tpl);added++;
  }
  if(added)stack.dispatchEvent(new Event('series-update'));
 }).catch(()=>{ /* Static guides remain usable if the live feed is unavailable. */ });
})();
