'use strict';
function viewPhoto(el){
 const img=el.querySelector('img');
 const large=$('#large'), text=el.dataset.caption||el.closest('figure')?.querySelector('figcaption')?.textContent||img?.alt||el.textContent.trim();
 large.src=img?.src||el.dataset.source||'/zy-v6/assets/'+el.dataset.art+'.webp';
 large.alt=img?.alt||text;
 $('#gallery-title').textContent=text;gallery.showModal();
}
function openRead(id){
 const src=document.getElementById(id);
 if(!(src instanceof HTMLTemplateElement))return;
 $('#detail').replaceChildren(src.content.cloneNode(true));
 external(detail);
 detail.showModal();detail.scrollTop=0;detail.querySelector('.close').focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.matches('[data-zoom]'))viewPhoto(b);
 if(b.matches('[data-read]'))openRead(b.dataset.read);
 if(detail.contains(b)&&b.matches('[data-inquiry]'))inquire(b.dataset.inquiry);
 const {choice,filter}=b.dataset,group=b.dataset.switch;
 if(!filter&&!group)return;
 b.closest('.switches').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 if(filter){
  let count=0;
  all('[data-list]').filter(x=>x.dataset.list===filter).forEach(x=>{x.hidden=choice!=='all'&&choice!==x.dataset.group;if(!x.hidden)count++});
  $('[data-count]').textContent='共 '+count+' 条记录';
 }else{
  all('[data-panel]').filter(x=>x.dataset.panel===group).forEach(x=>x.hidden=x.dataset.item!==choice);
 }
});
if($('#find')){
 const search=$('#find'),stack=$('#essays'),order=$('.order');
 const essays=all('[data-essay]');
 stack.addEventListener('series-update',()=>{
  const forward=order.getAttribute('aria-pressed')==='true';
  const seq=all('[data-essay]').sort((a,b)=>parseInt(b.textContent.match(/\d+/)[0],10)-parseInt(a.textContent.match(/\d+/)[0],10));
  essays.splice(0,essays.length,...seq);
  (forward?[...essays].reverse():essays).forEach(a=>stack.append(a));
  find();
 });
 const normalize=s=>s.toLowerCase().replace(/\s/g,'');
 function find(){
  const needle=normalize(search.value);let matches=0;
  essays.forEach(el=>{el.hidden=!normalize(el.textContent).includes(needle);if(!el.hidden)matches++});
  $('.empty').hidden=!!matches;
  $('.search-msg').textContent=needle?'找到 '+matches+' 篇文章':'共 '+matches+' 期';
 }
 search.addEventListener('input',find);
 $('#clear-search').onclick=()=>{search.value='';find();search.focus()};
 order.onclick=()=>{
  const forward=order.getAttribute('aria-pressed')!=='true';
  order.setAttribute('aria-pressed',String(forward));
  order.textContent=forward?'按最新一期排序':'从第 01 期读起';
  (forward?[...essays].reverse():essays).forEach(a=>stack.append(a));
 };
 find();
}
