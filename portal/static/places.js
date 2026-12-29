// Extend the site's existing accessible photo dialog, leaving unrelated galleries alone.
(() => {
 const dialog=document.getElementById('gallery');
 if (!dialog) return;
 const photo=dialog.querySelector('#large'), caption=dialog.querySelector('#gallery-title');
 const bar=document.createElement('div');
 bar.className='xxcontrols17';
 bar.hidden=true;
 bar.innerHTML='<button type="button" aria-label="上一张图片">← 上一张</button><span aria-live="polite"></span><button type="button" aria-label="下一张图片">下一张 →</button>';
 dialog.append(bar);
 let choices=[],at=0,origin;
 function reset(){
  choices=[]; at=0; origin=null;
  bar.hidden=true;
  dialog.classList.remove('group17');
 }
 function move(by) {
  if(!choices.length)return;
  at=(at+by+choices.length)%choices.length;
  const next=choices[at],img=next.querySelector('img');
  photo.src=img.src;
  photo.alt=img.alt;
  caption.textContent=next.dataset.caption;
  bar.querySelector('span').textContent=(at+1)+' / '+choices.length;
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-set17]');
  if (!b) return;
  reset();
  choices=[...document.querySelectorAll('button[data-set17]')].filter(el=>el.dataset.set17===b.dataset.set17 && el.getClientRects().length);
  if (!choices.includes(b)) return;
  at=choices.indexOf(b);
  bar.hidden=choices.length<2;
  dialog.classList.add('group17');
  move(0);
 },true);
 dialog.addEventListener('close',reset);
 bar.firstElementChild.addEventListener('click',()=>move(-1));
 bar.lastElementChild.addEventListener('click',()=>move(1));
 dialog.addEventListener('keydown',e=>{
  if(choices.length>1 && ['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();move(e.key==='ArrowLeft'?-1:1);
  }
 });
 photo.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null;},{passive:true});
 photo.addEventListener('touchend',e=>{
  if(!origin||e.touches.length||!e.changedTouches.length)return;
  const t=e.changedTouches[0],dx=t.clientX-origin.clientX,dy=t.clientY-origin.clientY;
  origin=null;
  if(Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(dy) && (window.visualViewport?.scale||1)<=1.01) move(dx<0?1:-1);
 },{passive:true});
})();
