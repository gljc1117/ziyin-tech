(() => {
 const p=location.pathname, h=location.hash, q=new URLSearchParams(location.search);
 const a=new URLSearchParams(h.slice(1));
 if(['invite','recovery'].includes(a.get('type'))||a.has('error_code')||(a.has('access_token')&&a.has('refresh_token'))) {
   location.replace('/staff/set-password'+h); return;
 }
 const links=new Map([['/about#centers','/centers#practice'],['/about#milestones','/about#history'],['/support#documents','/support#need'],['/products/chcomct-si#workbench','/products#workbench']]);
 if(links.has(p+h)){location.replace(links.get(p+h));return;}
 if(p==='/demo'){
 const names=['医学图像处理 / Chcomct SM','自动建模与打印协同 / Chcomct SI','医学3D打印 / 医工造物','医疗AI / CalcAI','数智医学中心','科研合作与成果转化','其他合作'];
 const idx=names.findIndex(x=>x.toLowerCase()===(q.get('product')||'').toLowerCase());
 location.replace('/contact'+(idx>=0?'?topic='+idx:''));return;
 }
 if(p==='/cases'&&!h){
 const kind=q.get('category');
 if(kind==='ai_reconstruction')location.hash='digital';
 else if(['medical_center','service_project','surgical_guide'].includes(kind))location.hash='projects';
 }
})();