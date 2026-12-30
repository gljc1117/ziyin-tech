'use strict';
(() => {
  const brief=document.querySelector('#brief-list');
  if(brief){
    const local=Array.from(document.querySelector('#editorial-latest').content.querySelectorAll('a'),a=>({
      path:a.getAttribute('href'),title:a.querySelector('span').textContent,date:a.querySelector('time').textContent
    }));
    const controls=document.querySelector('.brief-buttons');
    let cards=local,current=0,touched=false;
    function display(){
      const {path,date,title}=cards[current];
      const link=newsNode('a','');link.href=path;
      link.append(newsNode('time',date),newsNode('span',title));
      brief.replaceChildren(link);controls.hidden=cards.length<2;
    }
    controls.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
      touched=true;current=(current+(i?1:-1)+cards.length)%cards.length;display();
    });
    display();
    const feed=window.zyHomepageFeed;
    feed.load().then(()=>{
      if(touched||brief.contains(document.activeElement))return;
      const online=Array.from(feed.published,([path,item])=>({path,title:item.title,date:issueDate(item.published_at)}));
      cards=online.concat(local).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
      display();
    }).catch(()=>{}); // Keep the newest static headlines if the API is offline.
    return;
  }

  const box=document.querySelector('#shelf21');
  if(!box)return;
  const find=q=>box.querySelector(q);
  const qs=new URLSearchParams(location.search), search=document.querySelector('#lookup');
  const institution=find('#institution'),date=find('#month21'),order=find('#sorter');
  const list=find('.records'),pages=find('.pages'),buttons=[...find('.filteropts').children];
  const channels=new Set(buttons.map(b=>b.dataset.type));
  const aliases=new Map([['企业动态','公司动态'],['子殷洞察','学术观点']]);
  const channel=aliases.get(qs.get('channel'))||qs.get('channel');
  const legacy='项目实践';
  let active=channels.has(channel)||channel===legacy?channel:'全部';
  let page=Math.max(1,Math.trunc(+ (qs.get('p')||qs.get('page')))||1);
  let month=/^\d{4}-\d\d$/.test(qs.get('month'))?qs.get('month'):'',asc=qs.get('order')==='asc';
  const size=Number(box.dataset.limit);
  const hospitals=new Map([...institution.options].slice(1).map(o=>[o.value,o.dataset.terms.split('|')]));
  const normalize=t=>String(t||'').normalize('NFKC').toLowerCase().replace(/\s+/g,'');
  const allNames=[...hospitals.values()];
  search.value=(qs.get('q')||qs.get('keyword')||'').slice(0,90);
  if(hospitals.has(qs.get('center')))institution.value=qs.get('center');
  const records=new Map();
  function collect(row){
    const key=row.getAttribute('href');
    if(records.has(key)){row.remove();return}
    const stamp=row.querySelector('time').textContent;
    const text=normalize([row.querySelector('h3').textContent,row.querySelector('p').textContent,
      row.dataset.label,row.dataset.author,row.dataset.keywords,stamp].join(' '));
    records.set(key,{row,text,stamp,month:stamp.slice(0,7).replace('.','-'),label:row.dataset.label});
  }
  list.querySelectorAll('.readrow').forEach(collect);
  const feed=createNewsFeed(),notice=newsNode('p','正在同步最新文章…');
  notice.className='news-sync';notice.setAttribute('role','status');list.before(notice);
  let ready=false,ordered=[];
  function rebuild(){
    ordered=[...records.values()].sort((a,b)=>b.stamp.localeCompare(a.stamp));
    const months=new Set(ordered.map(e=>e.month).filter(Boolean));
    if(month&&!months.has(month)&&!ready)months.add(month);
    date.options.length=1;
    for(const m of months)date.add(new Option(m.replace('-',' 年 ')+' 月',m));
    if(!months.has(month))month='';
    date.value=month;
  }
  const projectLabels=new Set(['技术进展','合作动态','学术动态','视频科普']);
  const filter=(item,k)=>k==='全部'||(k===legacy?projectLabels.has(item.label):k===item.label);
  function update(){
    const region=institution.value;
    const terms=hospitals.get(region),panel=find('#hospital21');
    const name=normalize(search.value);
    const synonyms=allNames.find(words=>words.includes(name));
    const pool=ordered.filter(e=>(!terms||terms.some(t=>e.text.includes(t)))&&
      (!month||month===e.month)&&(!name||(synonyms?synonyms.some(t=>e.text.includes(t)):e.text.includes(name))));
    buttons.forEach(b=>{
      const k=b.dataset.type;
      b.setAttribute('aria-pressed',String(k===active));
      const total=pool.filter(e=>filter(e,k)).length;
      b.replaceChildren(document.createTextNode(k),newsNode('small',total));
      b.setAttribute('aria-label',k+'，'+total+' 篇');
    });
    panel.hidden=!terms;
    if(terms){
      const title=institution.selectedOptions[0].text;
      const center=newsNode('a',title+' · 看中心现场 ↗'),study=newsNode('a','看科研专题 ↗');
      center.href='/centers/'+region;study.href='/research/'+region;
      panel.replaceChildren(center,study,newsNode('span','按医院名称匹配标题、摘要和署名。'));
    }
    const result=pool.filter(e=>filter(e,active));
    if(asc)result.reverse();
    const end=Math.ceil(result.length/size);
    const shown=Math.min(page,end||1);
    if(ready)page=shown;
    const visible=result.slice((shown-1)*size,shown*size);
    list.querySelectorAll('.readrow:not([hidden])').forEach(a=>a.hidden=true);
    for(const {row} of visible){row.hidden=false;list.append(row)}
    find('#total').textContent=(active===legacy?legacy+' · ':'')+'共 '+result.length+' 篇'+(end>1?' · 第 '+shown+' / '+end+' 页':'');
    find('#none').hidden=!!result.length||!ready;
    order.textContent=asc?'最早优先 ↑':'最新优先 ↓';order.setAttribute('aria-pressed',String(asc));
    order.setAttribute('aria-label',asc?'当前最早优先，切换为最新优先':'当前最新优先，切换为最早优先');
    const deep=new URL('/search',location.origin);deep.searchParams.set('channel','文章');
    if(search.value)deep.searchParams.set('q',search.value);
    find('#full21').href=deep.pathname+deep.search;
    pages.replaceChildren();
    function turn(label,n){
      const b=newsNode('button',label);b.type='button';b.disabled=n<1||n>end;
      if(n===shown)b.setAttribute('aria-current','page');
      b.onclick=()=>{page=n;update();reveal()};pages.append(b);
    }
    if(end>1){
      turn('上一页',shown-1);
      const nums=[...new Set([1,shown-1,shown,shown+1,end])].filter(n=>n>0&&n<=end).sort((a,b)=>a-b);
      nums.forEach((n,i)=>{if(n-nums[i-1]>1)pages.append('…');turn(String(n),n)});
      turn('下一页',shown+1);
    }
    const url=new URL(location.href);
    url.searchParams.delete('page');url.searchParams.delete('keyword');
    for(const [k,v] of Object.entries({q:search.value,channel:active==='全部'?'':active,center:region,month,p:page>1?page:'',order:asc?'asc':''})){
      if(v)url.searchParams.set(k,v);else url.searchParams.delete(k);
    }
    if(url.href!==location.href)history.replaceState(null,'',url);
  }
  function reveal(){
    const cell=list.querySelector('a:not([hidden])')||find('#reset');
    cell.focus({preventScroll:true});
    box.scrollIntoView({block:'start'});
  }
  function resetPage(){page=1;update()}
  buttons.forEach(b=>b.onclick=()=>{active=b.dataset.type;resetPage()});
  institution.onchange=resetPage;date.onchange=()=>{month=date.value;resetPage()};
  order.onclick=()=>{asc=!asc;resetPage()};
  search.oninput=resetPage;
  search.form.onsubmit=e=>{e.preventDefault();resetPage();reveal()};
  find('#reset').onclick=()=>{
    active='全部';month='';asc=false;search.value=institution.value='';resetPage();search.focus();
  };
  rebuild();update();
  feed.load().then(()=>{
    for(const [path,item] of feed.published){
      if(records.has(path))continue;
      const row=storyRow(path,item,false);row.querySelector('strong').textContent='↗';
      row.querySelector('strong').setAttribute('aria-hidden','true');
      list.append(row);collect(row);
    }
    notice.hidden=true;
  }).catch(()=>{notice.textContent='在线更新暂未加载，当前仅显示静态文章。请稍后刷新。'})
    .finally(()=>{ready=true;rebuild();update()});
})();
