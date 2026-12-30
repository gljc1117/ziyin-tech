import {strict as assert} from 'node:assert';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

// This single, edited engineering record never inherits the clinical narrative,
// the original metadata, the image captions or the case table from the legacy CMS.
export const gyId='right-lower-limb-complex-fracture-3d-20261230';
const revision='8829d98ebb59d9d3bfae4d5f0309342383cbd2895dcbe0fa0d99317457da87bb';
const hash=value=>createHash('sha256').update(value).digest('hex');
const path='/news/'+gyId;
const center='/centers/guangyuan', department='/cases/guangyuan-orthopedics';
const meeting='/news/guangyuan-orthopedics-department-3d-printing-20261223';
const launch='/news/guangyuan-first-hospital-center-launch-20261217';
const links=[
 [center,'广元市第一人民医院 · 数智医学与临床转化中心'],
 [department,'广元骨科 · 一件骨模型，交付前要核对什么？'],
 [meeting,'骨科交流 · 从科室需求到模型交付'],
 [launch,'项目回顾 · 广元中心启动']
];
const arrow=(url,label)=>'<a class="arrowlink" href="'+url+'"><span>'+label+'</span><b aria-hidden="true">→</b></a>';
// Pixel regions show only the relevant limb. Do not synthesize or retouch anatomy.
const shots=[
 ['ct-coronal','e3ed40bb48cb2e0493635cde56e826126be602436eea4f0169a31f7de878e388',[255,0,310,753],'冠状位','从正面看股骨与胫骨的相对位置。'],
 ['ct-axial','6f9266c0854ccc6d5e70ca129fc10f889f54e358fb708b2cbac6cf3ebc771524',[95,100,620,630],'轴位','沿横断面观察相邻骨块的轮廓。'],
 ['ct-sagittal','b7b84f5ec301ded87649058681bd347c4f98b2f7b0b47433d694ae5841b6f0f4',[412,0,326,862],'矢状位','从侧面辨认膝关节前后的骨性结构。'],
 ['model-reconstruction','42b222cb6e4153935910a961a7a489218673c7971eb21bbda54d9cce28cefcf8',[390,0,325,1002],'三维重建','膝周骨块分别着色，长骨保留在同一视图中，便于定位。'],
 ['printed-model-full','faf74b37da1da2893d4e41f39b2bd5cb34e1877cbc9d39a05d16026cae960db5',null,'整体摆放','沿下肢长轴排列，观察膝周和小腿各段的位置关系。'],
 ['printed-model-parts','85556046345e2ed0e8240a3e56a2207b386df54b03a4534a4fd61198c0a1d086',null,'分件展示','将打印部件分开摆放，查看相邻部件的断面与边缘。']
];
const copy={
 id:gyId,
 title:'广元骨科案例｜从 CT 切面到分色重建与等比例骨模型',
 summary:'把一块骨折碎片从屏幕上找到，再在手里的模型上认出来，靠哪些线索？广元中心团队用六张图，记录一次下肢复杂骨折的三维重建与分段打印。',
 sections:[
  {heading:'先在三个方向上找位置',paragraphs:[
   '从正面看，膝关节附近的骨块挨得很近。换到横断面，可以看出哪些轮廓彼此分开。再转到侧面，前后的位置关系就有了参照。以下三幅 CT 局部图可以点开放大。']},
  {heading:'用颜色区分相邻骨块',paragraphs:[
   '工程师把股骨、髌骨、胫骨和腓骨放在同一个三维视图中。先沿长骨找到膝关节，再看关节附近彼此相邻的分色区域。颜色用来区分骨块，不代表损伤程度。',
   '核对时可以反过来问，三维模型上两块颜色交界的地方，在连续的 CT 切面上能否找到对应的边界？单张截图无法回答这个问题。']},
  {heading:'把数字模型分段打印',paragraphs:[
   '同一组打印件有两种看法。整体摆放时，可以顺着长骨看各段的相对位置。把部件分开，原先互相遮挡的断面就露了出来。数字模型上的颜色没有印到白色实物上，辨认部件要看轮廓、朝向和相邻结构。',
   '等比例指实体模型的制作比例。下图排版时分别缩放，不能按网页上的尺寸测量实物。']},
  {heading:'交付前，怎样把图和实物对上？',paragraphs:[
   '先确认切面、数字模型和打印件来自同一版设计。再选定一个骨性标志，逐件核对方向、分件范围和断面。遇到无法对应的部位，回到原始序列，由临床与工程人员共同复核。',
   '这里展示的是术前讨论所用的工程材料。骨块的摆放不代表复位方案，也不能据此推断手术结果。']}
 ],
 sourceAttribution:'图文整理自广元中心团队的工程记录。图 1 至图 4 选取与讲解相关的局部，图 5 和图 6 为实体模型实拍。下列文献供延伸阅读。'
};
function figure(index,src,width,height){
 const [,,,name,note]=shots[index];
 const label='图 '+(index+1)+'　'+name;
 return '<figure class="field-shot gy-view"><button type="button" data-zoom aria-label="放大'+label+'" aria-haspopup="dialog">'+
  '<img src="'+src+'" width="'+width+'" height="'+height+'" alt="'+name+'，'+note+'" loading="'+(index<3?'eager':'lazy')+'" decoding="async">'+
  '<span aria-hidden="true">放大 ↗</span></button><figcaption><b>'+label+'</b>'+note+'</figcaption></figure>';
}
const group=(kind,html)=>'<div class="gy-gallery gy-'+kind+'">'+html.join('')+'</div>';

export async function projectGuangyuan(source,files,read=p=>readFileSync('public'+p)){
 const hits=source.articles.filter(a=>a.id===gyId);
 const result={...source,articles:source.articles.filter(a=>a.id!==gyId),guangyuan:null};
 if(!hits.length)return result;
 function hold(){
  console.log('Guangyuan edition withheld for re-review');
  return result;
 }
 const [record]=hits;
 if(hits.length!==1 || record.status!=='approved' || !source.canDisplayNews(record) ||
    hash(JSON.stringify(record))!==revision ||
    (source.dates[gyId]&&source.dates[gyId]!=='2026-12-30'))return hold();
 const pics=Object.values(record.sectionImages).flat();
 if(pics.length!==shots.length)return hold();
 const bytes=[];
 for(const [i,[key,digest]] of shots.entries()){
  const url='/images/news/'+gyId+'-'+key+'.png';
  if(pics[i].url!==url)return hold();
  let b;
  try{b=read(url)}catch(e){if(e.code==='ENOENT')return hold();throw e}
  if(hash(b)!==digest)return hold();
  bytes.push(b);
 }
 // WebP encoding strips source metadata. Only these six derivatives enter the site.
 const {default:sharp}=await import('sharp');
 const figures=[];
 for(const [i,b] of bytes.entries()){
  const img=sharp(b);
  const region=shots[i][2];
  if(region){
   const [left,top,width,height]=region;
   img.extract({left,top,width,height});
  }
  const {data,info}=await img.webp({lossless:true}).toBuffer({resolveWithObject:true});
  const file='assets/field/gy-bone-'+(i+1)+'-'+hash(data).slice(0,12)+'.webp';
  assert(!files.has(file));files.set(file,data);
  figures.push(figure(i,'/zy-v6/'+file,info.width,info.height));
 }
 const references=record.references.map(({title,url})=>({title,url}));
 result.guangyuan={
  a:{...copy,references},path,date:'2026.12.30',category:'临床案例',channel:'临床案例',
  by:'焦帅 · 子殷科技 · 广元中心',
  figures:[group('ct',figures.slice(0,3)),group('model',[figures[3]]),group('pair',figures.slice(4))],
  caseNav:'<nav aria-label="案例导航" id="nav" data-reading><a href="/">首页</a><a href="/cases">科室案例</a><a href="/centers/guangyuan">广元中心</a><a href="/news">全部文章</a><a href="/search" class="navsmall">全站搜索</a></nav>',
  related:'<section class="gy-related"><h2>了解广元中心</h2><div class="morelinks">'+links.map(([url,label])=>arrow(url,label)).join('')+'</div></section>'
 };
 return result;
}

export function connectGuangyuan(files,routes,edition){
 if(!edition)return;
 const story=files.get(routes[path]);
 assert(story.includes('id="gallery"') && story.includes('id="large"'));
 assert.equal((story.match(/<img [^>]*src="\/zy-v6\/assets\/field\/gy-bone-/g)||[]).length,6);
 const edit=(url,fn)=>{
  const key=routes[url],raw=files.get(key),next=fn(raw);
  assert.notEqual(raw,next,'Missing insertion point on '+url);
  assert.equal(next.split('href="'+path+'"').length,2);
  files.set(key,next);
 };
 const label='广元骨科案例 · 从 CT 切面到等比例骨模型';
 const link=arrow(path,label);
 edit(center,s=>s.replace(/(<section [^>]*id="practice">[\s\S]*?<\/a><\/div>)(<\/div><\/section>)/,'$1'+link+'$2'));
 edit(department,s=>s.replace('<div class="morelinks">','<div class="morelinks">'+link));
 for(const url of [meeting,launch]){
  edit(url,s=>s.replace('</div><div class="endlinks">',arrow(path,'延伸阅读 · '+label)+'</div><div class="endlinks">'));
 }
 const count=(files.get(routes['/news']).match(/data-label="临床案例"/g)||[]).length;
 const counter='继续阅读 '+count+' 篇临床案例文章';
 edit('/cases',s=>s.replace('继续阅读 18 篇临床案例文章',counter)
  .replace('跟着广元团队的科室会，了解数字模型和实物的选择依据。</p>',
   '从科室沟通到模型交付，对照切面、分色重建和打印件。</p><a class="textbtn" href="'+path+'">看六图案例 ↗</a>　'));
 const index=files.get('index-text.js').toString();
 files.set('index-text.js',index.replaceAll('继续阅读 18 篇临床案例文章',counter)
  .replace('跟着广元团队的科室会，了解数字模型和实物的选择依据。','从科室沟通到模型交付，对照切面、分色重建和打印件。看六图案例'));
}
