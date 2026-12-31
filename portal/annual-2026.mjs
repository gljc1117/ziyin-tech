import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

// This authorized annual edition shares the approved WeChat text and eight
// existing public photographs. Generic catalogue galleries remain excluded.
export const annualId='ziyin-2026-annual-review-20261231';
export const annualFile='catalog-'+annualId+'.html';
export const annualCoverFile='assets/annual2026/05-guangyuan-gyn-model-discussion.jpg';
// Preserve two already published resource URLs used by earlier article packs.
// These originals are not displayed in the current eight-photo article.
export const annualRetainedAssets=[
 {file:'assets/annual2026/04-xiaogan-guide-demonstration.jpg',sha256:'446d57772327c2561d203768c6743782273a835007cd178e73a28b0b0db62592'},
 {file:'assets/annual2026/06-xiaogan-workflow-presentation.jpg',sha256:'86fb7f50d04973168f5eda82af303882ffc57c8a189d565287a1634b3de3901e'}
];
export const annualPhotos=[
  {
    "file": "assets/annual2026/02-xiaogan-pelvis-reconstruction.png",
    "sha256": "7de1faf2e4650de5650388990473b64ca5a12213a0740795256c66776cfc2eba",
    "section": 1,
    "heading": "一、扎根临床，让技术回应具体的问题",
    "afterParagraph": 2,
    "anchor": "在孝感市中心医院的复杂骨盆骨折病例中，子殷工程团队通过三维重建、等比例实体模型及术前模拟，协助临床团队观察骨折块的空间关系，为复位思路、钢板预弯和螺钉路径的讨论提供支持。",
    "caption": "孝感骨盆骨折数字化三维重建图，分色呈现骨性结构与骨块关系。图源：院方原文配图。",
    "alt": "孝感骨盆骨折数字化三维重建图，分色呈现骨性结构与骨块关系。图源：院方原文配图。",
    "source": "https://www.chcomct.cn/news/xiaogan-pelvic-fractures-3d-printing-20261104",
    "width": 538,
    "height": 496,
    "index": 1
  },
  {
    "file": "assets/annual2026/01-xiaogan-pelvis-model.png",
    "sha256": "81ad9bc4f0bdf9e25c038c9c5b565501758173c975f6de8427f31953a71e9356",
    "section": 1,
    "heading": "一、扎根临床，让技术回应具体的问题",
    "afterParagraph": 3,
    "anchor": "从屏幕上的影像，到能够拿在手中观察的模型，工程成果为医工交流提供了共同的参照。医生提出关注点，工程师围绕这些关注点开展工作，技术服务由此与临床需求建立联系。",
    "caption": "孝感市中心医院复杂骨盆骨折报道中的实体骨盆模型。图源：院方原文配图。",
    "alt": "孝感市中心医院复杂骨盆骨折报道中的实体骨盆模型。图源：院方原文配图。",
    "source": "https://www.chcomct.cn/news/xiaogan-pelvic-fractures-3d-printing-20261104",
    "width": 1080,
    "height": 739,
    "index": 2
  },
  {
    "file": "assets/annual2026/03-xiaogan-lung-guide.jpeg",
    "sha256": "38508e7a5e79596361d17e7d5763607701155c5cb4d3e0355657012596bb14d2",
    "section": 1,
    "heading": "一、扎根临床，让技术回应具体的问题",
    "afterParagraph": 4,
    "anchor": "在另一项肺部穿刺服务中，面对病灶与肋骨之间的空间限制，团队协助开展三维重建和个性化导板相关工作，将影像中的空间关系与穿刺方向、深度及体表定位衔接起来，为医生制定和实施操作方案提供工程支持。",
    "caption": "孝感肺穿刺案例中的体表标记与个体化导板对应。图内角度比较为原稿个案经验描述，不代表比较研究结论。图源：院方原文配图。",
    "alt": "孝感肺穿刺案例中的体表标记与个体化导板对应。图内角度比较为原稿个案经验描述，不代表比较研究结论。图源：院方原文配图。",
    "source": "https://www.chcomct.cn/news/xiaogan-lung-biopsy-3d-guide-20260915",
    "width": 1080,
    "height": 564,
    "index": 3
  },
  {
    "file": "assets/field/henan-visit.webp",
    "sha256": "94bb9ac7cf6b5548ef653a0c74b34f17bbc77215f1f3dba3447df2671dbf1b91",
    "section": 2,
    "heading": "二、让院内中心成为持续协作的支点",
    "afterParagraph": 1,
    "anchor": "孝感中心的共建、河南中医药大学第一附属医院相关服务的落地、天津医院项目的开展，以及广元市第一人民医院中心的启动，为团队走近临床、理解不同医院的需求提供了更多实践场景。",
    "caption": "河南中医药大学第一附属医院专项协调会后，参会人员参观中心。",
    "alt": "河南中医药大学第一附属医院专项协调会后，参会人员参观中心。",
    "source": "https://www.chcomct.cn/centers/henan",
    "width": 1440,
    "height": 1080,
    "index": 4
  },
  {
    "file": "assets/field/tianjin-spine.webp",
    "sha256": "1e553de3417c99ef31e762c707ce61fedcb4bca0e0528424c215b83f4e50998a",
    "section": 2,
    "heading": "二、让院内中心成为持续协作的支点",
    "afterParagraph": 3,
    "anchor": "中心成立之后，更长久的工作发生在日常：科室提出需求时怎样响应，数据怎样交接，模型怎样核对，交付怎样衔接，遇到问题由谁跟进。",
    "caption": "天津市天津医院脊柱外科一病区医学3D打印服务交流现场。",
    "alt": "天津市天津医院脊柱外科一病区医学3D打印服务交流现场。",
    "source": "https://www.chcomct.cn/news/tianjin-hospital-spine-ward1-20261216",
    "width": 885,
    "height": 435,
    "index": 5
  },
  {
    "file": "assets/annual2026/05-guangyuan-gyn-model-discussion.jpg",
    "sha256": "5d80dcfde441a0d681d9c4195dbce20296f5a0c856362736a04dcbc8be171da4",
    "section": 3,
    "heading": "三、把工作中的经验，积累为团队的能力",
    "afterParagraph": 1,
    "anchor": "在广元团队的日常记录中，有模型与报告的交付，有科室沟通，也有跨院区数据获取的协调和问题跟进。",
    "caption": "广元市第一人民医院妇科交流中，医生拿起实体模型，与子殷驻点工程师沟通需求。",
    "alt": "广元市第一人民医院妇科交流中，医生拿起实体模型，与子殷驻点工程师沟通需求。",
    "source": "https://www.chcomct.cn/news/guangyuan-gynecology-department-3d-printing-20261223",
    "width": 1600,
    "height": 900,
    "index": 6
  },
  {
    "file": "assets/field/inner-mongolia-exchange.webp",
    "sha256": "57d39d472cd15639b379921b474f7a18f52f9f56d6713bda0bf8eb0a6bb77db2",
    "section": 3,
    "heading": "三、把工作中的经验，积累为团队的能力",
    "afterParagraph": 7,
    "anchor": "团队的成长，需要给新人学习的空间，也需要让骨干的经验得到传承。",
    "caption": "内蒙古医科大学第二附属医院专家团赴沪交流资料图，拍摄于上海九院。",
    "alt": "内蒙古医科大学第二附属医院专家团赴沪交流资料图，拍摄于上海九院。",
    "source": "https://www.chcomct.cn/",
    "width": 508,
    "height": 464,
    "index": 7
  },
  {
    "file": "assets/field/plate-fit.webp",
    "sha256": "8b3d10d896c86b7a943f960e731ee5b287655ee0f5b96f3c338abf8e961045e1",
    "section": 4,
    "heading": "四、让研发持续回应临床，让创新有扎实的基础",
    "afterParagraph": 5,
    "anchor": "对于医学工程而言，技术进步需要经得起具体场景的检验。模型是否准确表达目标结构，结果能否复核，修订能否追溯，交接能否顺利完成，都关系到技术的实际价值。",
    "caption": "上海六院足踝项目公开资料图：足踝模型与导板贴合位置展示。",
    "alt": "上海六院足踝项目公开资料图：足踝模型与导板贴合位置展示。",
    "source": "https://www.chcomct.cn/cases/shanghai-sixth-ankle",
    "width": 459,
    "height": 344,
    "index": 8
  }
];
export const annualEmphasis=[
  {
    "section": 0,
    "paragraph": 0,
    "text": "文｜瑜秀瞳芯"
  },
  {
    "section": 1,
    "paragraph": 6,
    "text": "临床信任，就在这些具体工作中逐渐建立。"
  },
  {
    "section": 2,
    "paragraph": 6,
    "text": "以院内中心为支点，以医生需求为起点，通过持续的医学工程服务，连接临床、研发与制造。"
  },
  {
    "section": 4,
    "paragraph": 6,
    "text": "研发的方向，来自临床；研发的进步，需要验证。"
  },
  {
    "section": 10,
    "paragraph": 3,
    "text": "把每一例做好，把每一步走实。"
  },
  {
    "section": 10,
    "paragraph": 4,
    "text": "子殷科技，从智能，到现实。"
  },
  {
    "section": 10,
    "paragraph": 5,
    "text": "2026年12月31日"
  }
];
export const annualSeparators=[10];
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
 .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function figure(photo){
 return '<figure class="field-shot annual-retrospective" style="max-width:'+photo.width+'px"><img src="/zy-v6/'+photo.file+
  '" width="'+photo.width+'" height="'+photo.height+'" alt="'+escape(photo.alt)+
  '" loading="'+(photo.index===1?'eager':'lazy')+'" decoding="async">'+
  '<figcaption><a href="'+escape(photo.source)+'">'+escape(photo.caption)+'</a></figcaption></figure>';
}
export function projectAnnualReview(row,files,read=file=>readFileSync(new URL('./static/'+file,import.meta.url))){
 if(row.a.id!==annualId)return row;
 const paragraphFigures={},paragraphStrong={};
 for(const photo of annualPhotos){
  assert.equal(row.a.sections[photo.section]?.heading,photo.heading,'Annual photo section changed');
  assert.equal(row.a.sections[photo.section]?.paragraphs[photo.afterParagraph],photo.anchor,'Annual photo paragraph changed');
  const stored=/^assets\/annual2026\/[\w-]+\.(?:png|jpe?g)$/.test(photo.file);
  assert(stored||/^assets\/field\/[\w-]+\.webp$/.test(photo.file),'Unexpected annual asset path');
  // Four originals already live in static/, four come from the verified bundle.
  // Never copy the legacy image tree or depend on an earlier build's public/.
  const bytes=stored?read(photo.file):files.get(photo.file);
  assert(bytes,'Missing reviewed annual photograph: '+photo.file);
  assert.equal(hash(bytes),photo.sha256,'Annual photograph changed: '+photo.file);
  if(files.has(photo.file))assert.equal(hash(files.get(photo.file)),photo.sha256,'Conflicting annual photograph');
  files.set(photo.file,bytes);
  paragraphFigures[photo.section]??={};
  assert(!paragraphFigures[photo.section][photo.afterParagraph],'Duplicate annual photo placement');
  paragraphFigures[photo.section][photo.afterParagraph]=figure(photo);
 }
 for(const asset of annualRetainedAssets){
  const bytes=read(asset.file);
  assert.equal(hash(bytes),asset.sha256,'Retained annual asset changed: '+asset.file);
  if(files.has(asset.file))assert.equal(hash(files.get(asset.file)),asset.sha256,'Conflicting retained annual asset');
  files.set(asset.file,bytes);
 }
 for(const {section,paragraph,text} of annualEmphasis){
  assert.equal(row.a.sections[section]?.paragraphs[paragraph],text,'Annual emphasis changed');
  paragraphStrong[section]??=[];paragraphStrong[section].push(paragraph);
 }
 for(const section of annualSeparators)assert.equal(row.a.sections[section]?.heading,'','Annual separator changed');
 const annualCover=annualPhotos.find(photo=>photo.file===annualCoverFile);
 assert(annualCover,'Missing reviewed annual cover');
 return {...row,paragraphFigures,paragraphStrong,sectionSeparators:annualSeparators,annualCover};
}
// Only this page's exact attributed photos may reuse the four field images.
// Same-page duplicates, missing source captions and all other reuse still fail.
export function assertAnnualPhotos(file,html){
 if(file!==annualFile)return new Set();
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||html;
 const used=[...main.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(used.length,annualPhotos.length,'Annual photograph count changed');
 assert.equal(new Set(used).size,used.length,'Duplicate annual photograph');
 for(const photo of annualPhotos){
  assert(used.includes('/zy-v6/'+photo.file)&&html.includes(figure(photo)),'Annual photograph/source caption changed: '+photo.file);
 }
 return new Set(annualPhotos.map(photo=>photo.file));
}
