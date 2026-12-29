'use strict';
function createNewsFeed() {
 const published=new Map(), bodies=new Map();
 const valid=/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
 let meta,full;
 async function fetchPages(deep,callback) {
  let offset=0;
  do {
   const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),11000);
   let j;
   try{
    const res=await fetch('/api/public-news?'+(deep?'full=1&':'')+'offset='+offset,{cache:'no-store',credentials:'omit',signal:ctl.signal});
    if(!res.ok)throw Error('news');
    j=await res.json();
   }finally{clearTimeout(timer)}
   if(!Array.isArray(j.items)||!(j.next===null||(Number.isSafeInteger(j.next)&&j.next>offset))) throw Error('invalid response');
   for(const item of j.items){
    if(!valid.test(item.id)||typeof item.title!=='string')continue;
    const path='/news/'+item.id;
    if(deep){if(published.has(path)) bodies.set(path,item.content||'')}
    else published.set(path,item);
   }
   offset=j.next;
   if(deep)callback();
  }while(offset!==null)
 }
 const load=()=>meta??=fetchPages(false);
 const loadText=cb=>full??=load().then(()=>fetchPages(true,cb));
 return {published,bodies,load,loadText};
}
function newsNode(tag,txt){
 const n=document.createElement(tag);n.textContent=txt??'';return n
}
function issueDate(v){
 return v&&Number.isFinite(Date.parse(v))?new Date(Date.parse(v)+28800000).toISOString().slice(0,10).replaceAll('-','.'):'';
}
function storyRow(path,article,global){
 const el=document.createElement('a');el.className='readrow';el.href=path;el.hidden=true;
 const label=article.category||'公司动态',kind=label==='学术观点'?'子殷洞察':label==='临床案例'?'临床案例':label==='公司动态'?'企业动态':'项目实践';
 el.dataset.cat=global?'文章':kind;el.dataset.label=label;el.dataset.author=article.byline||'';
 const info=document.createElement('div'),main=document.createElement('div');
 info.append(newsNode('span',label),newsNode('time',issueDate(article.published_at)));
 main.append(newsNode('h3',article.title),newsNode('p',(article.summary||'').slice(0,180)));
 el.append(info,main,newsNode('strong',global?'查看 →':'阅读 →'));return el;
}
window.addEventListener('pageshow',e=>{if(e.persisted&&['/','/journal','/news','/search'].includes(location.pathname))location.reload()});
(()=>{
 const section=document.querySelector('#journal .journal-grid,.journal-page #more .related');
 if(!section)return;
 const feed=window.zyHomepageFeed=createNewsFeed();
 const local=Array.from(document.querySelector('#editorial-latest')?.content.querySelectorAll('a')||[],
  a=>({path:a.getAttribute('href'),date:a.querySelector('time').textContent,title:a.querySelector('span').textContent}));
 let panel;
 function display(){
  const online=Array.from(feed.published,([path,item])=>({path,title:item.title,date:issueDate(item.published_at)}));
  const entries=online.concat(local).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
  if(!entries.length)return;
  if(!panel){panel=document.createElement('div');panel.className='news-stream';section.after(panel)}
  const head=newsNode('h3','子殷研究与实践'),allLink=newsNode('a','全部文章 →');allLink.href='/news';
  head.append(allLink);panel.replaceChildren(head);
  for(const {path,title,date} of entries){
   const a=document.createElement('a');a.href=path;
   a.append(newsNode('time',date),newsNode('span',title));panel.append(a);
  }
 }
 display();feed.load().then(display).catch(()=>{});
})();

'use strict';
(()=>{
 const qs=new URLSearchParams(location.search);
 const box=$('.filtration');
 const ci=location.hash.match(/^#category-([0-3])$/);
 if(ci&&document.querySelector('.qualifications-page')&&!qs.has('channel'))qs.set('channel',all('[data-type]')[Number(ci[1])+1].dataset.type);
 if(document.querySelector('.search-page')&&!qs.has('q')&&qs.has('keyword'))qs.set('q',qs.get('keyword'));
 if(box){
  const search=$('#lookup'),bar=$('.filteropts'),buttons=all('[data-type]'),pages=$('.pages'),rows=all('[data-cat]'),list=$('.records'),order=$('#sorter'),limit=Number(box.dataset.limit);
  let active=buttons.find(x=>x.dataset.type===qs.get('channel'))?.dataset.type||'全部',page=Number(qs.get('p')||qs.get('page'))||1,asc=qs.get('order')==='asc';
  const strip=s=>s.toLowerCase().replace(/\s+/g,'');
  if(order)rows.sort((a,b)=>(b.dataset.date||'').localeCompare(a.dataset.date||''));
  const catalog=rows.map(row=>({row,text:strip(row.textContent+(row.dataset.keywords||'')+(row.dataset.author||'')+(window.siteText?.[row.getAttribute('href')]||''))}));
  const global=!!document.querySelector('.search-page'),isArticles=global||!!order;
  const staticRows=rows.slice(),feed=createNewsFeed(),message=newsNode('p','正在同步已发布文章…');
  message.className='news-sync';message.setAttribute('role','status');
  const dateKey=row=>row.dataset.date||row.querySelector('time')?.textContent||'';
  let indexed=false;
  function rebuild(){
   catalog.length=0;
   for(const row of rows){
    const key=row.getAttribute('href');
    catalog.push({row,text:strip(row.querySelector('h3').textContent+(feed.published.get(key)?.summary??row.querySelector('p').dataset.original??row.querySelector('p').textContent)+(row.dataset.keywords||'')+(row.dataset.author||'')+(row.dataset.label||'')+row.dataset.cat+(row.querySelector('time')?.textContent||'')+(feed.bodies.get(key)||window.siteText?.[key]||''))});
   }
  }
  function fullIndex(){
   if(indexed||!global)return;
   indexed=true;
   feed.loadText(()=>{rebuild();run()}).then(()=>{message.hidden=true}).catch(()=>{message.hidden=false;message.textContent='部分在线文章暂时只能按标题和摘要检索，请稍后刷新。'});
  }
  if(isArticles){
   list.before(message);
   feed.load().then(()=>{
    const added=Array.from(feed.published,([path,entry])=>storyRow(path,entry,global));
    list.append(...added);
    const regular=staticRows.filter(a=>!a.getAttribute('href').startsWith('/news/'));
    const merged=added.concat(staticRows.filter(a=>a.getAttribute('href').startsWith('/news/')));
    merged.sort((a,b)=>dateKey(b).localeCompare(dateKey(a)));
    rows.splice(0,rows.length,...regular,...merged);
    message.hidden=true;rebuild();run();
   }).catch(()=>{message.hidden=false;message.textContent='在线文章暂时无法同步，当前显示已收录的静态内容。请刷新重试。'});
  }

  search.value=(qs.get('q')||'').slice(0,search.maxLength>0?search.maxLength:90);
  function run(){
   const needle=strip(search.value);if(needle)fullIndex();
   if(needle&&document.querySelector('.search-page')&&!window.siteText&&!document.getElementById('deepsearch')){
    const msg=document.createElement('p');msg.setAttribute('role','status');msg.className='loading-query';msg.textContent='正在匹配正文…';list.before(msg);
    const script=document.createElement('script');script.src='/zy-v6/index-text.js';script.id='deepsearch';
    script.onload=()=>{msg.remove();rebuild();run()};
    script.onerror=()=>{msg.textContent='正文索引暂未加载，当前检索标题与摘要。'};document.head.append(script)
   }
   const result=catalog.filter(({row,text})=>(active==='全部'||active===row.dataset.cat||active===row.dataset.label)&&text.includes(needle));
   const end=Math.ceil(result.length/limit);
   const shownPage=Math.min(Math.max(Math.trunc(page)||1,1),end||1);
   if(asc)result.reverse();
   rows.forEach(x=>x.hidden=true);
   result.slice((shownPage-1)*limit,shownPage*limit).forEach(({row})=>{row.hidden=false;
    if(global){
     const p=row.querySelector('p'),body=feed.bodies.get(row.getAttribute('href'))||window.siteText?.[row.getAttribute('href')]||'';p.dataset.original??=p.textContent;
     const offset=body.toLowerCase().indexOf(search.value.trim().toLowerCase());
     p.textContent=offset>0&&needle&&!strip(p.dataset.original+row.querySelector('h3').textContent).includes(needle)?(offset>22?'…':'')+body.slice(Math.max(0,offset-22),offset+68)+(body.length>offset+68?'…':''):p.dataset.original;
    }
    list.append(row)});
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.type===active)));
   $('#total').textContent='共 '+result.length+' '+box.dataset.unit+(end>1?'　·　第 '+shownPage+' / '+end+' 页':'');
   $('#none').hidden=result.length>0;
   if(order){order.textContent=asc?'最新优先 ↓':'最早优先 ↑';order.setAttribute('aria-pressed',String(asc));}
   pages.replaceChildren();
   function turn(t,n){
    const b=document.createElement('button');b.textContent=t;b.disabled=n<1||n>end;
    if(shownPage===n)b.setAttribute('aria-current','page');
    b.onclick=()=>{page=n;run();bar.scrollIntoView({block:'start'});list.querySelector('a:not([hidden])')?.focus({preventScroll:true})};pages.append(b)
   }
   if(end>1){
    turn('上一页',shownPage-1);
    const shown=[...new Set([1,shownPage-1,shownPage,shownPage+1,end])].filter(n=>n>=1&&n<=end).sort((a,b)=>a-b);
    shown.forEach((n,i)=>{if(n-shown[i-1]>1)pages.append('…');turn(n,n)});
    turn('下一页',shownPage+1)
   }
   const url=new URL(location.href);url.searchParams.delete('page');
   Object.entries({p:shownPage>1?shownPage:'',q:search.value,channel:active==='全部'?'':active,order:asc?'asc':''}).forEach(([k,v])=>v?url.searchParams.set(k,v):url.searchParams.delete(k));
   if(url.href!==location.href)history.replaceState(null,'',url);
  }
  buttons.forEach(x=>x.onclick=()=>{active=x.dataset.type;page=1;run()});
  search.oninput=()=>{page=1;run()};
  if(order)order.onclick=()=>{asc=!asc;page=1;run()};
  $('#reset').onclick=()=>{active='全部';search.value='';asc=false;page=1;run();search.focus()};run()
 }
 if($('#topic')){
  const topic=$('#topic'),draft=$('#draft'),copy=$('#copy'),msg=$('#copied');
  topic.value=/^[0-8]$/.test(qs.get('topic'))?qs.get('topic'):'2';
  const docChoice=$('#doc-choice'),regDoc=$('#reg-doc');
  if(regDoc){
   // The query string can only select an existing public entry.
   if(topic.value==='7'&&Array.from(regDoc.options).some(o=>o.value===qs.get('item')))regDoc.value=qs.get('item');
   regDoc.onchange=refresh;
  }
  function refresh(){
   if(docChoice)docChoice.hidden=topic.value!=='7';
   const requested=topic.value==='7'&&regDoc?.value?regDoc.selectedOptions[0]:null;
   const opt=topic.selectedOptions[0],title='合作咨询｜'+opt.textContent;
   $('#advice').textContent=opt.dataset.info;
   const hint=requested?'请提供'+requested.textContent+'（'+requested.dataset.ref+'）的资料及适用的变更文件。\n具体型号与用途：':opt.dataset.hint||opt.dataset.info;
   draft.textContent='子殷团队，您好！\n我想咨询'+opt.textContent+'。\n\n单位与科室：\n需求说明：'+hint+'\n期望沟通时间：\n工作联系方式：';
   $('.compose a').href='mailto:chcomct@163.com?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(draft.textContent);
   msg.textContent='';
  }
  copy.onclick=async()=>{try{await navigator.clipboard.writeText(draft.textContent);msg.textContent='已复制咨询提纲，可粘贴到邮件中。'}catch{
    const range=document.createRange();range.selectNodeContents(draft);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);msg.textContent='已选中提纲，请使用系统复制功能。'
  }};
  topic.onchange=refresh;refresh()
 }
})();

(()=>{
 const b=document.querySelector('.copy-num');if(!b)return;
 b.addEventListener('click',async()=>{
  const info=b.nextElementSibling;
  try{await navigator.clipboard.writeText(b.dataset.number);info.textContent='编号已复制'}
  catch{const el=[...document.querySelectorAll('dd')].find(d=>d.textContent===b.dataset.number);if(el){const r=document.createRange();r.selectNodeContents(el);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);el.scrollIntoView({block:'center'})} info.textContent='已选中编号，可使用系统复制功能'}
 })
})();

/* Centre links follow the publishing desk. Never retain a withdrawn article as a static page. */
(()=>{
 const visit='/news/439c666a-4637-40fc-b7b6-cec39c6400ce';
 if(location.pathname===visit){
   const host=document.querySelector('.storybody .prose');
   if(host&&!host.querySelector('.field-origin')){
     const area=newsNode('div','');area.className='field-origin';
     area.append(newsNode('span','沪蒙交流 · 相关专题'));
     for(const [path,title] of [['/centers/inner-mongolia','内医大二附院 · 医工协作'],['/cases/b15c7b06-de83-4ecc-b7ab-00ef1510e883','同院案例 · 运动医学导板'],['/research/inner-mongolia','内医大二附院 · 成果转化'],['/centers/shanghai-sixth','上海六院 · 足踝科研']]){
       const el=newsNode('a',title);el.href=path;el.className='arrowlink';el.append(newsNode('b','→'));area.append(el)
     }
     host.insertBefore(area,host.querySelector(':scope > .endlinks'))
   }
 }
 const links=[...document.querySelectorAll('[data-visit]')];
 const home=document.querySelector('#center-report');
 if(links.length||home){
   function switchLinks(available){
     document.documentElement.toggleAttribute('data-visit-live',available);
     for(const a of links){
       if(available){a.href=visit;a.hidden=false}
       else{a.href='/news?q=赴沪探访';a.hidden=true}
     }
     if(home&&document.querySelector('[data-center="5"][aria-pressed="true"]'))home.href=available?visit:'/centers/inner-mongolia#reports';
   }
   function update(){
     const feed=window.zyHomepageFeed||createNewsFeed();
     feed.load().then(()=>switchLinks(feed.published.has(visit))).catch(()=>switchLinks(false))
   }
   update();
   if(!home)window.addEventListener('pageshow',e=>{if(e.persisted){switchLinks(false);update()}});
 }
 function go(){
   if(!/^#(im-joint|im-transfer|sixth-filing|im-holder)$/.test(location.hash))return;
   const li=document.getElementById(location.hash.slice(1)),year=li?.closest('details');
   if(year){year.open=true;requestAnimationFrame(()=>li.scrollIntoView({block:'center',behavior:'instant'}))}
 }
 if(document.getElementById('history')){go();window.addEventListener('hashchange',go)}
})();

