'use strict';
(()=>{
 const root=document.querySelector('.hg');
 if(!root)return;
 const sections=[...root.querySelectorAll('.hg-panel')];
 const jumps=[...root.querySelectorAll('.hg-switch a')];
 function select(){
  const active=sections.find(el=>'#'+el.id===location.hash)||sections[0];
  for(const section of sections)section.hidden=section!==active;
  for(const a of jumps){
   if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  }
 }
 select();
 window.addEventListener('hashchange',select);
 window.addEventListener('pageshow',select);
 for(const section of sections){
  const boxes=[...section.querySelectorAll('input')];
  const meter=section.querySelector('progress'),counter=section.querySelector('.hg-line span');
  function update(){
   meter.value=boxes.filter(el=>el.checked).length;
   counter.textContent='已备 '+meter.value+' / '+boxes.length;
  }
  function save(){
   const label=section.querySelector('.hg-label').textContent.split('/').pop().trim();
   const title='子殷科技 · '+label+'会前清单';
   const lines=[title,section.querySelector('h2').textContent,'',
    ...boxes.map(b=>(b.checked?'[已备] ':'[待办] ')+b.nextElementSibling.textContent),'',
    '讨论要点',...Array.from(section.querySelectorAll('li'),li=>li.querySelector('h3').textContent+'　'+li.querySelector('p').textContent),
    section.querySelector('.hg-tip').textContent,'','参考资料',
    ...Array.from(section.querySelectorAll('.hg-links a'),a=>a.firstChild.textContent+'　'+a.href),
    '',section.querySelector('.hg-private').textContent,'https://www.chcomct.cn/hospital-guide#'+section.id];
   const href=URL.createObjectURL(new Blob(['\uFEFF',lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
   const a=document.createElement('a');a.href=href;a.download=title+'.txt';document.body.append(a);
   a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
  }
  const jump=section.querySelector('.hg-skip'),paper=section.querySelector('.hg-paper');
  jump.hidden=false;
  jump.onclick=()=>{paper.focus({preventScroll:true});paper.scrollIntoView({block:'start'})};
  meter.hidden=false;section.querySelector('.hg-tools').hidden=false;
  section.addEventListener('change',update);window.addEventListener('pageshow',update);update();
  section.querySelector('[data-task="save"]').onclick=save;
  section.querySelector('[data-task="print"]').onclick=()=>window.print();
  section.querySelector('[data-task="clear"]').onclick=()=>{boxes.forEach(b=>b.checked=false);update()};
 }
})();
