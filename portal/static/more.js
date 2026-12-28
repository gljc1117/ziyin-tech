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
  const catalog=rows.map(row=>({row,text:strip(row.textContent+(row.dataset.author||'')+(window.siteText?.[row.getAttribute('href')]||''))}));
  search.value=(qs.get('q')||'').slice(0,search.maxLength>0?search.maxLength:90);
  function run(){
   const needle=strip(search.value);
   if(needle&&document.querySelector('.search-page')&&!window.siteText&&!document.getElementById('deepsearch')){
    const msg=document.createElement('p');msg.setAttribute('role','status');msg.className='loading-query';msg.textContent='正在匹配正文…';list.before(msg);
    const script=document.createElement('script');script.src='/zy-v6/index-text.js';script.id='deepsearch';
    script.onload=()=>{msg.remove();catalog.forEach(item=>{item.text+=strip(window.siteText[item.row.getAttribute('href')]||'')});run()};
    script.onerror=()=>{msg.textContent='正文索引暂未加载，当前检索标题与摘要。'};document.head.append(script)
   }
   const result=catalog.filter(({row,text})=>(active==='全部'||active===row.dataset.cat||active===row.dataset.label)&&text.includes(needle));
   const end=Math.ceil(result.length/limit);
   page=Math.min(Math.max(Math.trunc(page),1),end||1);
   if(asc)result.reverse();
   rows.forEach(x=>x.hidden=true);
   result.slice((page-1)*limit,page*limit).forEach(({row})=>{row.hidden=false;
    if(window.siteText){
     const p=row.querySelector('p'),body=window.siteText[row.getAttribute('href')];p.dataset.original??=p.textContent;
     const offset=body.toLowerCase().indexOf(search.value.trim().toLowerCase());
     p.textContent=offset>0&&needle&&!strip(p.dataset.original+row.querySelector('h3').textContent).includes(needle)?(offset>22?'…':'')+body.slice(Math.max(0,offset-22),offset+68)+(body.length>offset+68?'…':''):p.dataset.original;
    }
    list.append(row)});
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.type===active)));
   $('#total').textContent='共 '+result.length+' '+box.dataset.unit+(end>1?'　·　第 '+page+' / '+end+' 页':'');
   $('#none').hidden=result.length>0;
   if(order){order.textContent=asc?'最新优先 ↓':'最早优先 ↑';order.setAttribute('aria-pressed',String(asc));}
   pages.replaceChildren();
   function turn(t,n){
    const b=document.createElement('button');b.textContent=t;b.disabled=n<1||n>end;
    if(page===n)b.setAttribute('aria-current','page');
    b.onclick=()=>{page=n;run();bar.scrollIntoView({block:'start'});list.querySelector('a:not([hidden])')?.focus({preventScroll:true})};pages.append(b)
   }
   if(end>1){
    turn('上一页',page-1);
    const shown=[...new Set([1,page-1,page,page+1,end])].filter(n=>n>=1&&n<=end).sort((a,b)=>a-b);
    shown.forEach((n,i)=>{if(n-shown[i-1]>1)pages.append('…');turn(n,n)});
    turn('下一页',page+1)
   }
   const url=new URL(location.href);url.searchParams.delete('page');
   Object.entries({p:page>1?page:'',q:search.value,channel:active==='全部'?'':active,order:asc?'asc':''}).forEach(([k,v])=>v?url.searchParams.set(k,v):url.searchParams.delete(k));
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
  function refresh(){
   const opt=topic.selectedOptions[0],title='合作咨询｜'+opt.textContent;
   $('#advice').textContent=opt.dataset.info;
   draft.textContent='子殷团队，您好！\n我想咨询'+opt.textContent+'。\n\n单位与科室：\n需求说明：'+(opt.dataset.hint||opt.dataset.info)+'\n期望沟通时间：\n工作联系方式：';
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
