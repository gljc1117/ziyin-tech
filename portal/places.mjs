import { strict as assert } from 'node:assert';

// Each photo has one home on the site. Captions travel with the large view.
const plates = {
 'xx-exhibit':[1672,941,'医学工程展示厅','玻璃展柜沿展厅中轴排列，两侧为医学工程展板'],
 'xx-training':[1672,941,'会议培训室 · 授课布局','分排设置的培训席位与靠墙的设备展示区'],
 'xx-rd':[1672,941,'研发与数据中心','研发工位与玻璃隔断后的数据设备区'],
 'xx-operations':[1672,941,'项目运营办公室','新乡运营中心规划的项目协作工位'],
 'xx-meeting':[1672,941,'会议培训室 · 研讨布局','长桌两侧的研讨席位与设备展示区'],
 'specimen-tibia':[826,1150,'截骨导板与胫骨模型','导板与胫骨模型的组合外观，旁侧可见腓骨模型'],
 'specimen-foot':[966,577,'足部骨模型','足部模型的趾骨、跖骨与跗骨'],
 'specimen-femur':[1170,733,'截骨导板与股骨模型','股骨模型一端的导板及其开槽']
};
function plate(key, group) {
 const [w,h,name,desc]=plates[key], plan=key.startsWith('xx-');
 const type=plan?'设计效果图':'样件实拍';
 const label=(plan?'新乡运营中心（筹建中） · ':'')+name+' · '+type;
 return '<figure class="plate17 plate-'+key+'"><button type="button" data-zoom="" data-set17="'+group+'" data-caption="'+label+'" aria-label="放大查看'+label+'">'+
  '<img loading="lazy" decoding="async" width="'+w+'" height="'+h+'" src="/zy-v6/assets/field/'+key+'.webp" alt="'+desc+'（'+type+'）"/>'+
  (plan?'<span class="tag17" aria-hidden="true">设计效果图</span>':'')+
  '<svg aria-hidden="true"><use href="#expand"></use></svg></button>'+
  '<figcaption>'+name+'<span>'+type+'</span></figcaption></figure>';
}
const park='/news/henan-ziyin-xinxiang-3d-printing-park-20261112';
const alliance='/news/xinxiang-3d-printing-alliance-20261208';
const visit='<section class="inside-block" id="visit"><div class="wrap">'+
 '<div class="overline"><i></i>走进子殷</div>'+
 '<div class="scope17"><div><h2>从临床需求到工程交付</h2>'+
 '<p>医生提出希望看清的结构，工程师核对影像、制作三维模型，再与科室确认交付形式。子殷为医院提供医学图像处理和医学 3D 打印服务，开展医疗 AI 研发，并与医院共建数智医学与临床转化中心。</p></div>'+
 '<div role="navigation" class="routes17" aria-label="了解子殷"><a href="#bases">三地布局 <span>→</span></a><a href="/centers">院内中心如何运行 <span>→</span></a><a href="/centers/shanghai-sixth">上海六院科研协作 <span>→</span></a></div></div>'+
 '<article id="xinxiang" aria-labelledby="xx-title"><div class="xxlead17"><div class="xxcopy17">'+
 '<div class="status17">河南 · 新乡 <span>运营中心筹建中</span></div><h3 id="xx-title">河南子殷科技有限公司</h3>'+
 '<p>河南子殷科技有限公司于 2026 年 11 月 5 日成立，注册地位于河南省新乡市红旗区的新乡 3D 打印产业园。</p>'+
 '<p>公司正在筹建新乡运营中心，计划在这里集中展示医学模型与导板，开展工程师培训，协调医院项目需求和研发工作。</p>'+
 '<div class="xxnews17"><a href="'+park+'">河南子殷成立 <span>↗</span></a><a href="'+alliance+'">园区项目签约 <span>↗</span></a></div></div>'+
 plate('xx-exhibit','xinxiang')+'</div><div class="xxpair17">'+plate('xx-training','xinxiang')+plate('xx-rd','xinxiang')+'</div></article></div></section>';
function base(html,home) {
 const key=home?'xx-meeting':'xx-operations';
 const third='<div class="henan17">'+plate(key,'xinxiang')+
 '<a href="/about#xinxiang"><span>河南 · 新乡</span><h3>河南子殷<span aria-hidden="true">→</span></h3><p>新乡运营中心筹建中。'+(home?'图为会议培训室的研讨布局，规划用于项目交流与工程师培训。':'图为项目运营办公室，规划用于协调医院项目需求与工程进度。')+'</p></a></div>';
 const match=html.match(/<section [^>]*id="bases">[\s\S]*?<\/section>/);
 assert(match && match[0].includes('class="base-duet"'));
 const section=match[0].replace('研发和制作，在哪里完成？','上海、内蒙古与河南')
  .replace('从三维设计、软件开发到院内项目协作，了解上海团队如何把临床问题带回研发现场。','上海子殷科技有限公司开展三维设计与软件研发，参与孝感数智医学与临床转化中心共建。')
  .replace('走进研发与生产基地，查看制作设备、医学模型陈列和对应的产品注册资料。','内蒙古子殷科技有限公司是 Chcomct SM 医学图像处理软件的注册人。可查看生产设备与产品注册资料。')
  .replace(/<\/div>\s*<\/div>\s*<\/section>$/,third+'</div></div></section>');
 assert(section.includes(third));
 return html.replace(match[0],()=>section);
}
const samples='<section class="inside-block" id="samples17"><div class="wrap">'+
 '<div class="overline"><i></i>样件实拍</div><div class="headrow"><h2>医学模型与截骨导板</h2><a class="internal" href="#register">核对产品注册信息　→</a></div>'+
 '<p class="specintro17">放大足部骨模型，可以看到趾骨、跖骨与跗骨的排列。再对照两组膝关节样件，观察导板在胫骨和股骨模型上的位置与形状。</p>'+
 '<div class="specimens17">'+plate('specimen-tibia','models')+'<div class="twins17">'+plate('specimen-foot','models')+plate('specimen-femur','models')+'</div>'+'</div>'+
 '<p class="note17">图片仅展示样件外观。具体产品的适用范围和使用限制以对应注册资料及说明书为准。</p></div></section>';
const css='<link rel="stylesheet" href="/zy-v6/places.css"/><script defer="" src="/zy-v6/places.js"></script>';
const once=(s,a,b)=>{assert.equal(s.split(a).length,2,a);return s.replace(a,()=>b);};
export function addPlaces(files,routes,read) {
 for(const k of Object.keys(plates)){
  const file='assets/field/'+k+'.webp';
  assert(!files.has(file));
  const buf=read(file);assert.equal(buf.toString('ascii',8,12),'WEBP');
  files.set(file,buf);
 }
 const get=p=>files.get(routes[p]);
 const set=(p,s)=>files.set(routes[p],once(s,'</head>',css+'</head>'));
 assert(routes[park] && routes[alliance]);
 const about=once(get('/about'),'href="#bases">走进子殷','href="#visit">走进子殷')
  .replace(/<section class="inside-block" id="visit">[\s\S]*?<\/section>/,()=>visit);
 assert(about.includes(visit));
 set('/about',base(about,false));
 const homeLinks='<a class="internal" href="/products">浏览产品与技术</a><a class="internal" href="/about/shanghai">看上海工程团队　→</a>';
 const sampleLink='<a class="internal" href="/products#samples17">查看模型与导板实拍 →</a>';
 set('/',base(once(get('/'),homeLinks,'<div class="links17">'+homeLinks+sampleLink+'</div>'),true));
 const cat='<section class="inside-block fog" id="catalogue">';
 const btn='<a class="btn glass" href="#catalogue">全部产品与服务</a>';
 set('/products',once(once(get('/products'),cat,samples+cat),btn,btn+'<a class="btn glass samplebtn17" href="#samples17">样件实拍</a>'));
 const caselink='<a class="internal" href="/products">查看产品与技术</a>';
 files.set(routes['/cases'],once(get('/cases'),caselink,caselink+sampleLink));
 const original=files.get('index-text.js').toString(),i=original.indexOf(';\n;window.siteText[');
 assert(original.startsWith('window.siteText=') && i>16);
 const terms=JSON.parse(original.slice(16,i));
 let results=get('/search');
 for (const [p,summary] of [
  ['/about','上海子殷、内蒙古子殷与河南子殷科技有限公司。新乡运营中心筹建中，可查看医学工程展示厅、会议培训室、项目运营办公室和研发与数据中心的设计效果图。'],
  ['/products','产品注册资料、医学模型与截骨导板样件实拍。查看足部骨模型和膝关节导板的组合外观。']]) {
  const start='<a class="readrow" data-cat="网站栏目" href="'+p+'">';
  const pos=results.indexOf(start);
  assert(pos>=0);
  const end=results.indexOf('</a>',pos);
  const row=results.slice(pos,end);
  results=once(results,row,row.replace(/<p>[\s\S]*?<\/p>/,()=>'<p>'+summary+'</p>'));
  assert(results.includes(summary));
  // Keep new text searchable even when the card summary is shorter than the page.
  const section=p==='/about'?visit:samples;
  const words=section.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  terms[p]+=' '+summary+' '+words;
 }
 terms['/about']=terms['/about'].replace(/子殷科技门厅 · 历史实拍|子殷办公环境 · 历史实拍/g,'');
 terms['/products']+=' 足部骨模型 胫骨 股骨 截骨导板与骨模型';
 for(const phrase of ['河南子殷科技有限公司','新乡运营中心','筹建中','设计效果图']){
  assert(terms['/about'].includes(phrase) && results.includes(phrase),phrase);
 }
 files.set(routes['/search'],results);
 files.set('index-text.js','window.siteText='+JSON.stringify(terms)+original.slice(i));
}
