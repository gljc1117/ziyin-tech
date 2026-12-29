import { strict as assert } from 'node:assert';

// A question, a working checklist and supporting records for each audience.
// Keep suggestions separate from existing project evidence.
const paths = [
 {
  key:'clinical', role:'临床科室', action:'确定交付物', topic:2, contact:'沟通科室需求',
  icon:'M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  title:'这次讨论，需要哪种模型？',
  intro:'先说清医生要看清什么，再商量交付形式。以骨盆骨折讨论为例，同一组结构可以在屏幕上分层查看，也可以拿在手里比较。',
  notes:[
   ['三维重建','需要切换视角、单独查看某块骨时，先列出重点结构。交付时一起核对标注、方向和版本。'],
   ['实体模型','需要多人传看或对照空间关系时，约定打印范围、比例和分件方式。签收时对照已确认的数字版本。'],
   ['个性化导板','如果需求涉及截骨定位，另行核对适用范围、设计确认与交接要求。模型确认单不能代替导板设计确认。']
  ],
  check:['写下希望模型回答的一个问题','列出部位、侧别和需要单独显示的结构','选定交付形式、数量与期望时间','约定科室确认人和工程复核人','约定版本标识、退修方式和签收标准'],
  record:[['孝感 · 骨盆模型如何用于讨论','/cases/pelvis'],['孝感 · 规划与导板如何交接','/cases/xiaogan-knee-guides-2026'],['核对注册产品与使用限制','/products#register']],
  takeaway:'会后留存一份需求单，写清交付物、确认人和版本。'
 },
 {
  key:'center', role:'医院管理', action:'论证中心试点', topic:4, contact:'讨论中心试点',
  icon:'M4 21V4h12v17M16 10h5v11M2 21h20M8 21v-5h4v5M10 7v5M7.5 9.5h5',
  title:'一个科室试运行，怎样验收？',
  intro:'从一个科室、一类需求开始。院方和子殷在启动前约定试点范围、投入与复盘日期，期满后再决定继续、调整或扩大。',
  notes:[
   ['定范围与责任','院方指定牵头部门、科室联系人和验收人。子殷提出工程支持、人员培训和交付方案，双方把未确认项单列。'],
   ['算清投入','分别列出场地改造、设备购置等一次性投入和人工、耗材、维护等持续费用。先核对院内审批、收费与结算条件，再做测算。'],
   ['复盘交付','从需求确认计时到签收，记录等待和退修用时。统计本期到期的订单，其中按时签收的比例就是按期交付率。没有到期订单时不计算。']
  ],
  check:['选定试点科室、首批场景和负责人','确认场地、人员、培训与费用分工','核对院内审批、数据存放和访问权限','约定交付时限、退修记录与验收口径','确定复盘日期和扩大试点的条件'],
  record:[['医工分工 · 按四个环节核对','/centers#roles'],['广元 · 中心启动后的科室交流','/centers/guangyuan'],['天津 · 交付时间怎样比较','/research/tianjin']],
  takeaway:'会后留存一页试点方案，列明负责人、投入、指标和复盘日期。'
 },
 {
  key:'procurement', role:'设备与采购', action:'核对注册资料', topic:7, contact:'索取采购资料',
  icon:'M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16l2 2 5-4',
  title:'资料与拟采购产品相符吗？',
  intro:'把拟采购清单和证件逐项对照。以软件为例，先核对证载名称、型号和发布版本，再看演示内容是否属于这份资料的范围。',
  notes:[
   ['核名称与版本','在资质中心搜“Chcomct SM”可查到医学图像处理软件。请将型号和发布版本与报价单、说明书逐项核对。'],
   ['核用途与限制','搜“手术导板”时，注意查看结果里的“截骨”二字。核对具体适用范围与限制，不把不同用途的导板混用同一证件。'],
   ['核主体与变更','分别核对注册人、生产方与供货方，索取对应的注册或备案文件、变更资料和说明书。按采购需求补充匹配型号的检测资料。']
  ],
  check:['逐项对应拟采购名称、型号与版本','对照用途、适用范围和使用限制','核对注册、生产和供货主体','复核证号、当前状态及变更文件','列出缺失资料、补件责任人和期限'],
  record:[['医学图像处理软件 · 查型号','/qualifications/chcomct-sm'],['截骨导板 · 查变更记录','/qualifications/osteotomy-guide'],['资质中心 · 按证号查询','/qualifications']],
  takeaway:'官网提供档案摘要。采购前请核对原件、配套文件和主管部门的最新记录。'
 },
 {
  key:'research', role:'科研团队', action:'设计验证方案', topic:5, contact:'沟通科研合作',
  icon:'M8 3h8M10 3v6L4 19a1.4 1.4 0 0 0 1.3 2h13.4a1.4 1.4 0 0 0 1.3-2L14 9V3M7 14h10M10 17h.2M14 18h.2',
  title:'科室问题怎样变成课题？',
  intro:'以“建模快了，交付也会更早吗”为例。只看软件运行时间，容易漏掉工程复核、退修和等待。先约定比较方法，再收集结果。',
  notes:[
   ['写出对照条件','明确比较哪两种流程，统一任务范围、交付标准和计时起点。区分软件运行、人工处理和全流程用时。'],
   ['事先约定判定规则','由谁独立复核、遇到分歧怎样裁定、失败和退修怎样计入，都在开始前写入方案。保留版本与例外记录。'],
   ['区分成果类型','研究方案说明准备怎样验证，专利记录说明权利归属与授权信息。评价实际效果还需要对应的研究数据、方法和局限说明。']
  ],
  check:['写明研究问题、研究对象与对照条件','核实伦理审查、授权和数据使用边界','确定主要指标、失败标准和统计口径','指定独立复核人和分歧处理方式','约定成果归属、署名和公开审核流程'],
  record:[['天津 · 交付时间验证方案','/research/tianjin'],['上海六院 · 跟骨研究与专利','/research/shanghai-sixth'],['内医大二附院 · 成果转化记录','/research/inner-mongolia']],
  takeaway:'会后留存一份研究提纲，明确谁来复核、比较什么、哪些情况算失败。'
 }
];

const url='/hospital-guide';
const description='医院合作指南提供科室交付、中心试点、采购核验和科研验证四份会前清单，可按需勾选、下载或打印，并查阅对应的项目记录与资质资料。';
const descriptions={
 '/':'从一个模型，到一座中心。了解子殷如何与科室协作完成三维重建、医学 3D 打印和工程复核，查阅六家医院的项目实践与科研进展。',
 '/cases':'按科室浏览子殷医学工程案例，了解医生提出的问题、工程师的复核过程，以及三维重建、实体模型和个性化设计的交付方式。',
 '/cases/pelvis':'孝感市中心医院骨科的两例骨盆骨折讨论中，医生和工程师怎样结合三维重建与等比例实体模型比对骨块的位置和方向？',
 '/cases/breath':'孝感市中心医院呼吸与危重症医学科的一次医工协作记录，回顾团队如何借助影像与模型讨论肋骨、病灶和周围结构的位置。',
 '/cases/gyn':'广元市第一人民医院妇科交流记录，医生和驻点工程师围绕妇科肿瘤模型讨论器官、血管与病灶之间的空间关系。',
 '/cases/neuro':'广元市第一人民医院神经外科交流记录，围绕血管结构的重叠与视角切换，梳理三维模型的显示需求与科室选题。',
 '/cases/spine':'天津市天津医院脊柱外科病区科室会记录，梳理影像覆盖范围、重点结构和模型交付前需要向工程师说明的问题。',
 '/centers':'走进广元、孝感、河南、天津、上海六院与内医大二附院的项目现场，查阅不同阶段的医工实践、共建分工与试点准备清单。',
 '/products':'查阅骨模型、器官轮廓模型、截骨导板及医学图像处理软件的注册资料与使用限制，了解工程复核、样件和研发项目。',
 '/research':'从跟骨复位到建模交付时间，查看六家医院相关的研究问题、验证方案、专利与成果转化记录，准备医工合作研究提纲。',
 '/support':'查阅产品资料、技术支持和项目咨询的准备事项，了解如何索取证件、预约演示、反馈产品问题及核对交付条件。',
 '/qualifications':'按登记名称、软件型号、证号或企业查找子殷产品注册、备案及生产经营档案，核对适用范围、变更记录与资料索取方式。',
 '/contact':'联系子殷科技，咨询医学工程交付、中心共建、科研合作与资料索取。可选择咨询方向，在本机生成邮件提纲。',
 '/about':'了解子殷科技的医工协作历程，走访内蒙古和上海，查看河南新乡运营中心的筹建规划、企业资料与合作入口。',
 '/news':'查找子殷科技的企业动态、医院项目实践、临床案例与医学工程专栏文章，支持按标题、作者和关键词检索。',
 '/careers':'了解子殷科技在医学影像、工程技术和医疗服务领域的人才交流方式，查看工作场景与简历投递入口。',
 '/privacy':'了解子殷官网如何处理合作咨询、历史留言与员工登录信息，查阅信息处理联系窗口及医院项目的数据边界。'
};

function switches(home=false){
 return '<div class="hg-switch" role="navigation" aria-label="医院合作指南">'+paths.map(p=>
  '<a href="'+(home?url:'')+'#'+p.key+'"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+p.icon+'"/></svg><span><small>'+p.role+'</small><strong>'+p.action+'</strong></span><i aria-hidden="true">'+(home?'↗':'↓')+'</i></a>'
 ).join('')+'</div>';
}

function panel(p,idx){
 const id=p.key;
 return `<section id="${id}" class="hg-panel" aria-labelledby="h-${id}">
  <div class="hg-info">
   <div class="hg-label">0${idx+1}　/　${p.role}</div>
   <h2 id="h-${id}">${p.title}</h2>
   <p class="hg-intro">${p.intro}</p>
   <button type="button" class="hg-skip" hidden>直接查看会前清单　↓</button>
   <ol>${p.notes.map(([a,b])=>'<li><h3>'+a+'</h3><p>'+b+'</p></li>').join('')}</ol>
   <p class="hg-tip">${p.takeaway}</p>
  </div>
  <aside class="hg-paper" tabindex="-1" aria-label="${p.role}会前清单">
   <div class="hg-line"><h3>会前清单</h3><span aria-live="polite" aria-atomic="true"></span></div>
   <progress max="${p.check.length}" value="0" aria-label="已准备事项" hidden></progress>
   ${p.check.map(t=>'<label><input type="checkbox" autocomplete="off"><span>'+t+'</span></label>').join('')}
   <div class="hg-tools" hidden><button type="button" data-task="save">下载清单</button><button type="button" data-task="print">打印</button><button type="button" data-task="clear">重置</button></div>
   <p class="hg-private">勾选仅用于本页自查，不上传。请勿通过咨询邮件发送患者信息、病历或原始影像。</p>
   <a class="hg-cta" href="/contact?topic=${p.topic}">${p.contact}<span aria-hidden="true">→</span></a>
  </aside>
  <div class="hg-links"><h3>相关资料</h3>${p.record.map(([title,href])=>'<a href="'+href+'">'+title+'<span aria-hidden="true">↗</span></a>').join('')}</div>
 </section>`;
}

const style='<link rel="stylesheet" href="/zy-v6/guide.css">';
const needle='子殷科技与医院开展医学三维建模、3D 打印和临床科研协作，共建数智医学与临床转化中心。';

function change(html,from,to){
 assert.equal(html.split(from).length,2,from);
 return html.replace(from,()=>to);
}
function shortcuts(html,key,text){
 const path=key?url+'#'+key:url;
 const hint='<div class="hg-short"><a class="wrap" href="'+path+'"><span>医院合作指南</span><strong>'+text+'</strong><b aria-hidden="true">→</b></a></div>';
 return html.replace('</head>',style+'</head>').replace('</section>','</section>'+hint);
}

export function buildGuide(files,routes){
 const get=p=>files.get(routes[p]);
 const put=(p,s)=>{assert(routes[p]);files.set(routes[p],s)};
 assert(files.has('guide.css')&&files.has('guide.js'));
 const html=get('/contact'), title='医院合作指南';
 const main=`<main class="hg" id="main" tabindex="-1">
  <div class="hg-mast"><div class="wrap">
   <div class="hg-bread"><a href="/">首页</a>　/　<a href="/support">服务支持</a></div>
   <h1>医院合作指南</h1>
   <p>选择您的工作场景，带一份清单去开会。</p>
  </div></div>
  <div class="wrap hg-body">${switches()}${paths.map(panel).join('')}</div>
 </main>`;
 const guide=html.replace(/<main\b[\s\S]*?<\/main>/,()=>main)
  .replace('data-page="contact"','data-page="guide"')
  .replace('https://www.chcomct.cn/contact','https://www.chcomct.cn'+url)
  .replace('<title>联系合作','<title>'+title).replace(needle,description)
  .replace('</head>',style+'<script src="/zy-v6/guide.js" defer></script></head>');
 assert(guide.includes('href="https://www.chcomct.cn'+url+'"')&&guide.includes(description)&&guide.includes('<title>'+title));
 for(const [,href] of paths.flatMap(p=>p.record)){
  const [page,fragment]=href.split('#');
  assert(get(page)&&(!fragment||get(page).includes('id="'+fragment+'"')),href);
 }
 put(url,guide);
 for(const [p,desc] of Object.entries(descriptions))put(p,change(get(p),needle,desc));
 const quick='<div class="hg-home"><div class="wrap"><a href="'+url+'">医院合作指南<span>会前清单　→</span></a>'+switches(true)+'</div></div>';
 put('/',get('/').replace('</head>',style+'</head>').replace('</section>','</section>'+quick));
 for(const [path,key,label] of [
  ['/cases','clinical','三维重建、实体模型还是导板？'],
  ['/centers','center','中心试点如何分工、核算和验收？'],
  ['/products','procurement','怎样核对拟采购产品和证件？'],
  ['/research','research','怎样写好第一份验证方案？'],
  ['/qualifications','procurement','采购核验要准备哪些文件？'],
  ['/support','','查看四份会前清单']
 ]){
  const out=shortcuts(get(path),key,label);
  assert(out.indexOf('hg-short')>out.indexOf('<main'),path);put(path,out);
 }
 const prefix='<div class="records">';
 const row='<a class="readrow" data-cat="网站栏目" href="'+url+'" hidden><div><span>网站栏目</span></div><div><h3>医院合作指南</h3><p>'+description+'</p></div><strong>查看 →</strong></a>';
 put('/search',change(get('/search'),prefix,prefix+row));
 const body=main.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 files.set('index-text.js',files.get('index-text.js').toString()+'\n;window.siteText["/hospital-guide"]='+JSON.stringify(description+' '+body)+';\n');

 // Use only directory entries. Never turn a retired archive into a request option.
 let directory=get('/qualifications'),search=get('/search');
 const options=[];
 for(const [,key] of directory.matchAll(/class="doc-row"[^>]*href="\/qualifications\/([a-z-]+)"/g)){
  const path='/qualifications/'+key, source=get(path);
  const [,name,number]=source.match(/<dd>([^<]+)<\/dd>[\s\S]*?<dd>([^<]+)<\/dd>/)||[];
  assert(name&&number&&directory.includes(number)&&!/[<>"&]/.test(name+number)&&key!=='iso13485',key);
  options.push('<option value="'+key+'" data-ref="'+number+'">'+name+'</option>');
  put(path,change(source,'href="/contact?topic=7"','href="/contact?topic=7&amp;item='+key+'"')
   .replace(needle,'查阅子殷科技'+name+'（'+number+'）的档案摘要、相关主体、核对途径及资料索取方式。'));
 }
 assert.equal(options.length,14);
 const aliases={
  'chcomct-sm':'Chcomct SM 2.0 SM V2.0 医学影像处理软件',
  'osteotomy-guide':'手术导板 截骨导板 个性化截骨导板',
  'bone-model':'3D打印骨模型 骨骼模型',
  'organ-model':'3D打印器官模型 器官模型',
  'production-license':'生产许可 生产证',
  'class-one-production':'生产备案 一类生产备案',
  'operation-license':'经营许可证',
  'software-copyright':'软件著作权 软著'
 };
 for(const [key,terms] of Object.entries(aliases)){
  const link='href="/qualifications/'+key+'"',entry='data-keywords="'+terms+'" '+link;
  directory=change(directory,link,entry);search=change(search,link,entry);
 }
 directory=change(directory,'输入产品名称、证号或企业','输入产品、型号、证号或企业')
  .replace('<h3>医学图像处理软件</h3>','<h3>医学图像处理软件</h3><p>Chcomct SM · 发布版本 2.0</p>')
  .replace('<h3>定制式3D打印截骨导板</h3>','<h3>定制式3D打印截骨导板</h3><p>请核对具体截骨用途与限制</p>');
 put('/qualifications',directory);put('/search',search);
 const select='<div id="doc-choice" hidden><label for="reg-doc">所需资料</label><select id="reg-doc"><option value="">其他资料或暂未确定</option>'+options.join('')+'</select></div>';
 put('/contact',change(get('/contact'),'<p id="advice">',select+'<p id="advice">')
  .replace('生成咨询邮件提纲。','生成咨询邮件提纲。<a href="/hospital-guide" style="color:var(--mint);display:inline-block">查看会前清单 →</a>'));
}
