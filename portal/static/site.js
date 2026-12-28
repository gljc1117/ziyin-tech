'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const menu=$('#menu'), nav=$('#nav'), detail=$('#detail-dialog'), gallery=$('#gallery');
function toggleMenu(show){
 nav.classList.toggle('show',show);
 menu.setAttribute('aria-expanded',String(show));
 menu.setAttribute('aria-label',show?'关闭菜单':'打开菜单');
}
menu.onclick=()=>{const opened=!nav.classList.contains('show');toggleMenu(opened);if(opened) nav.querySelector('a').focus({preventScroll:true})};
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('focusin',e=>{if(!$('#header').contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){toggleMenu(false);menu.focus()}});
matchMedia('(max-width:975px)').addEventListener('change',()=>toggleMenu(false));
function external(parent){
 parent.querySelectorAll('a[href^="https://"]').forEach(a=>{
  a.target='_blank';a.rel='noopener noreferrer';a.title='在新窗口打开外部资料';
  if(!a.matches('.out')&&!a.querySelector('.out'))a.classList.add('external');
 });
}
external(document);
const base='https://www.chcomct.cn';
const centers=[
 {name:'广元市第一人民医院',desc:$('#center-note')?.textContent,path:$('#center-link')?.getAttribute('href'),label:'阅读科室交流记录'},
 {name:'孝感市中心医院',desc:'骨科提出需要观察复杂骨盆骨折的空间关系。中心将影像转化为等比例实物，供医生在术前讨论时结合原始影像查看。',path:'/news/xiaogan-pelvic-fractures-3d-printing-20261104',label:'阅读骨科案例记录'},
 {name:'河南中医药大学第一附属医院',desc:'中心投入运行后，临床科室可以围绕具体需求与工程师沟通，确定需要重建的结构、模型的呈现方式和交付内容。',path:'/news/henan-tcm-center-operation-20261112',label:'阅读中心运行记录'}
];
const selectors=all('[data-center]');
selectors.forEach((button,i)=>button.onclick=()=>{
 const c=centers[i];
 selectors.forEach(a=>a.setAttribute('aria-pressed',String(a===button)));
 $('#center-title').textContent=c.name;
 $('#center-note').textContent=c.desc;
 $('#center-link').href=c.path;
 $('#center-link').textContent=c.label;
});
[detail,gallery].forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target!==d)return;const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()});
});
const images={hero:['.hero-media img','子殷制造设备 · 历史实拍'],center:['#center-img',''],si:['.si-photo img','联合实验室工作台 · 历史实拍']};
all('[data-open-image]').forEach(button=>button.onclick=()=>{
 const [source,caption]=images[button.dataset.openImage];
 $('#large').src=$(source).src;$('#large').alt=$(source).alt;
 $('#gallery-title').textContent=caption||$('#center-desc').textContent;gallery.showModal();
});
const stories={
 pelvis:['骨科 · 孝感市中心医院','把骨块的位置看清楚',
 '<p>两例复杂骨盆骨折，医生想结合影像，从不同角度观察骨块之间的位置关系。</p><p>工程师根据影像重建骨盆结构，制作等比例实体模型。讨论时，医生可以转动实物，并与影像逐一对照。</p><small>配图为子殷设备实拍。案例以项目记录为准。</small>',centers[1].path,'阅读案例记录'],
 lung:['胸外科 · 重建需求','哪些肺部结构需要放在一起看？',
 '<p>先明确要观察的肺叶、气道或血管，再选择数字模型或实体模型。可将整理好的说明复制给工程师。</p><small>需求单只保存在当前页面。</small>','/cases/lung-case','填写重建需求单'],
 center:['医院合作 · 中心共建','从一个科室开始',
 '<ol><li><b>确定试点。</b> 医院选择首批科室，双方约定使用场景和首项交付。</li><li><b>明确分工。</b> 共同核对场地、人员、投入、数据处理方式及院内审批要求。</li><li><b>试运行。</b> 科室确认需求，工程师建模与复核，按需制造、质检和交接。</li><li><b>共同评估。</b> 回看交付时间、返工原因和科室反馈，再决定是否扩展。</li></ol>','/centers','查看共建方案']
};
const inquiries={center:['中心共建交流','数智医学中心','可先说明拟合作的科室、现有场地和希望解决的问题。'],case:['科室需求沟通','医学3D打印 / 医工造物','请说明关注的结构、使用场景和预期交付形式。'],research:['科研合作交流','科研合作与成果转化','请说明研究问题、现有基础及希望共同验证的内容。'],si:['医学工程工作台交流','自动建模与打印协同 / Chcomct SI','请说明希望了解的专科方向和工程审阅环节。']};
function modal(label,title,html,buttons){
 $('#detail').innerHTML='<div class="modal"><div class="overline"><i></i>'+label+'</div><h2 id="detail-title">'+title+'</h2>'+html+'<div class="actions">'+buttons+'</div>'+(buttons.includes('https://')?'<small>带外链标识的内容将在新窗口打开外部资料。</small>':'')+'</div>';
 external(detail);if(!detail.open)detail.showModal();detail.scrollTop=0;detail.querySelector('.close').focus({preventScroll:true});
}
function inquire(type){
 if(type==='general'){
  const options=[['case','科室建模与打印'],['center','医院中心共建'],['si','SI 工程演示'],['research','科研与成果转化']];
  modal('联系子殷科技','您想了解哪方面？','<div class="topics">'+options.map(([id,name])=>'<button class="btn outline" data-topic="'+id+'">'+name+'</button>').join('')+'</div><small>也可以直接与我们联系。</small>','<a class="contact-row" href="tel:4009014816"><svg><use href="#tel"/></svg>400-901-4816</a><a class="contact-row" href="mailto:chcomct@163.com"><svg><use href="#mail"/></svg>chcomct@163.com</a>');
  all('[data-topic]').forEach(item=>item.onclick=()=>inquire(item.dataset.topic));
  return;
 }
 const [title,product,prompt]=inquiries[type];
 const url='/contact?topic='+({si:1,case:2,center:4,research:5}[type]??6);
 modal('联系子殷科技',title,'<p>'+prompt+'</p><a class="contact-row" href="tel:4009014816"><svg><use href="#tel"/></svg>400-901-4816</a><a class="contact-row" href="mailto:chcomct@163.com"><svg><use href="#mail"/></svg>chcomct@163.com</a><small>请勿发送患者姓名、病历或原始影像。本页不收集患者资料。</small>','<a class="btn navy" href="'+url+'">前往联系合作</a>');
}
all('[data-inquiry]').forEach(b=>b.onclick=()=>inquire(b.dataset.inquiry));
all('[data-story]').forEach(b=>b.onclick=()=>{
 const key=b.dataset.story,[label,title,html,url,cta]=stories[key];
 modal(label,title,html,'<a class="btn navy" href="'+url+'">'+cta+'</a><button id="more" class="btn outline">'+(key==='center'?'预约共建交流':'沟通科室需求')+'</button>');
 $('#more').onclick=()=>inquire(key==='center'?'center':'case');
});

(()=>{const el=document.getElementById('layers-demo');if(!el)return;
 const result=el.querySelector('textarea'),copy=el.querySelector('[data-copy]'),note=el.querySelector('[role=status]');
 function refresh(){
  const selected=[...el.querySelectorAll('[name=focus]:checked')].map(e=>e.value);
  const format=el.querySelector('[name=format]:checked').value;
  result.value=selected.length?'我想沟通'+el.dataset.topic+'三维重建，重点观察'+selected.join('、')+'。'+(format==='先与工程师商议'?'交付形式想先与工程师商议。':'希望交付'+format+'。')+'请协助确认影像要求和交付周期。':'';
  copy.disabled=!selected.length;
  note.textContent=selected.length?'':'请至少选择一项观察重点。';
 }
 el.addEventListener('change',refresh);
 el.querySelector('[data-reset]').onclick=()=>{el.querySelectorAll('input').forEach(i=>i.checked=i.defaultChecked);refresh()};
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(result.value);note.textContent='需求说明已复制。'}catch{result.focus();result.select();note.textContent='已选中说明，请使用系统复制功能。'}};
 refresh();
})();

