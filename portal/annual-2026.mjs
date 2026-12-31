import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';

// Six individually reviewed source images, published only in this authorized
// annual edition. No generic catalogue gallery or legacy image tree is copied.
export const annualId='ziyin-2026-annual-review-20261231';
export const annualFile='catalog-'+annualId+'.html';
export const annualPhotos=[
  {
    "file": "assets/annual2026/01-xiaogan-pelvis-model.png",
    "sha256": "81ad9bc4f0bdf9e25c038c9c5b565501758173c975f6de8427f31953a71e9356",
    "section": 0,
    "heading": "",
    "afterParagraph": 2,
    "anchor": "回望2026年，这两项服务让我们更清楚地看到，子殷选择的成长方式，需要怎样的专业能力，也需要怎样的团队。",
    "caption": "孝感市中心医院复杂骨盆骨折报道中的实体骨盆模型。图源：院方原文配图。",
    "alt": "孝感市中心医院复杂骨盆骨折报道中的实体骨盆模型。图源：院方原文配图。",
    "source": "https://www.chcomct.cn/news/xiaogan-pelvis-fracture-surgery-3d-20261215",
    "sourceLabel": "孝感骨盆模型报道",
    "width": 1080,
    "height": 739
  },
  {
    "file": "assets/annual2026/02-xiaogan-pelvis-reconstruction.png",
    "sha256": "7de1faf2e4650de5650388990473b64ca5a12213a0740795256c66776cfc2eba",
    "section": 1,
    "heading": "一份骨盆模型，怎样参与术前准备",
    "afterParagraph": 2,
    "anchor": "依托医院与子殷共建的数智医学与临床转化中心，子殷工程团队根据两名患者各自的CT影像开展骨盆三维建模，分别制作等比例实体模型，并为模拟复位提供技术支持。医院骨科团队负责临床评估和手术方案判断。",
    "caption": "孝感骨盆骨折数字化三维重建图，分色呈现骨性结构与骨块关系。图源：院方原文配图。",
    "alt": "孝感骨盆骨折数字化三维重建图，分色呈现骨性结构与骨块关系。图源：院方原文配图。",
    "source": "https://www.chcomct.cn/news/xiaogan-pelvis-fracture-surgery-3d-20261215",
    "sourceLabel": "孝感骨盆模型报道",
    "width": 538,
    "height": 496
  },
  {
    "file": "assets/annual2026/03-xiaogan-lung-guide.jpeg",
    "sha256": "38508e7a5e79596361d17e7d5763607701155c5cb4d3e0355657012596bb14d2",
    "section": 2,
    "heading": "一块肺穿刺导板，怎样连接规划与操作",
    "afterParagraph": 2,
    "anchor": "据院方记录，团队基于影像重建肺部及相关胸廓结构，在三维环境中分析空间关系，规划进针方向与深度，再据此设计、打印个体化穿刺导板。导板与体表定位标记配合，将术前规划中的部分空间信息转化为实体定位参考。",
    "caption": "孝感肺穿刺案例中的体表标记与个体化导板对应。图内角度比较为原稿个案经验描述，不代表比较研究结论。图源：院方原文配图。",
    "alt": "孝感肺穿刺案例中的体表标记与个体化导板对应。图内角度比较为原稿个案经验描述，不代表比较研究结论。图源：院方原文配图。",
    "source": "https://www.chcomct.cn/news/xiaogan-lung-biopsy-3d-guide-20260915",
    "sourceLabel": "孝感肺穿刺报道",
    "width": 1080,
    "height": 564
  },
  {
    "file": "assets/annual2026/04-xiaogan-guide-demonstration.jpg",
    "sha256": "446d57772327c2561d203768c6743782273a835007cd178e73a28b0b0db62592",
    "section": 2,
    "heading": "一块肺穿刺导板，怎样连接规划与操作",
    "afterParagraph": 5,
    "anchor": "同年11月，孝感医院团队在湖北省医学会呼吸病学分会学术年会上分享共建中心的导板应用，并通过现场连线展示。日常服务由此进入专业交流，接受更多临床意见。",
    "caption": "2026年11月呼吸病学年会现场连线中，术者展示个体化穿刺定位导板。图源：年会交流记录。",
    "alt": "2026年11月呼吸病学年会现场连线中，术者展示个体化穿刺定位导板。图源：年会交流记录。",
    "source": "https://www.chcomct.cn/news/xiaogan-respiratory-meeting-3d-guide-20261114",
    "sourceLabel": "孝感呼吸病学年会报道",
    "width": 960,
    "height": 544
  },
  {
    "file": "assets/annual2026/05-guangyuan-gyn-model-discussion.jpg",
    "sha256": "5d80dcfde441a0d681d9c4195dbce20296f5a0c856362736a04dcbc8be171da4",
    "section": 4,
    "heading": "团队的成长，发生在一次次具体交接中",
    "afterParagraph": 2,
    "anchor": "12月23日，广元驻点团队走进妇科开展病例示例交流。医生拿起实体模型讨论其使用方式。对运营和工程同事而言，这类交流提供了了解需求的机会：对方关注哪些结构，准备在哪个环节使用，现有表达是否容易理解。把这些问题带回日常服务，才能让交流产生后续价值。",
    "caption": "广元市第一人民医院妇科交流中，医生拿起实体模型，与子殷驻点工程师沟通需求。",
    "alt": "广元市第一人民医院妇科交流中，医生拿起实体模型，与子殷驻点工程师沟通需求。",
    "source": "https://www.chcomct.cn/news/guangyuan-gynecology-department-3d-printing-20261223",
    "sourceLabel": "广元妇科交流报道",
    "width": 1600,
    "height": 900
  },
  {
    "file": "assets/annual2026/06-xiaogan-workflow-presentation.jpg",
    "sha256": "86fb7f50d04973168f5eda82af303882ffc57c8a189d565287a1634b3de3901e",
    "section": 5,
    "heading": "让一线的问题，成为研发的具体任务",
    "afterParagraph": 1,
    "anchor": "对于医学工程，模型生成之后仍有许多工作需要完成：关键结构是否便于检查，工程师能否修正，修订是否正确保存，再次打开工程时能否继续核对。随着服务持续开展，这些环节的重要性会越来越清楚。",
    "caption": "2026年11月呼吸病学年会报告中的技术流程说明：三维重建、模型优化、医学确认，再形成数字模型与打印模板。",
    "alt": "2026年11月呼吸病学年会报告中的技术流程说明：三维重建、模型优化、医学确认，再形成数字模型与打印模板。",
    "source": "https://www.chcomct.cn/news/xiaogan-respiratory-meeting-3d-guide-20261114",
    "sourceLabel": "孝感呼吸病学年会报道",
    "width": 1080,
    "height": 810
  }
];
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
 .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
function figure(photo){
 return '<figure class="field-shot annual-retrospective" style="max-width:'+photo.width+'px"><img src="/zy-v6/'+photo.file+
  '" width="'+photo.width+'" height="'+photo.height+'" alt="'+escape(photo.alt)+
  '" loading="'+(photo.section===0?'eager':'lazy')+'" decoding="async">'+
  '<figcaption><span>'+escape(photo.caption)+' <a href="'+escape(photo.source)+
  '">照片来源：'+escape(photo.sourceLabel)+'</a></span></figcaption></figure>';
}
export function projectAnnualReview(row,files,read=file=>readFileSync(new URL('./static/'+file,import.meta.url))){
 if(row.a.id!==annualId)return row;
 const paragraphFigures={};
 for(const photo of annualPhotos){
  assert.equal(row.a.sections[photo.section]?.heading,photo.heading,'Annual photo section changed');
  assert.equal(row.a.sections[photo.section]?.paragraphs[photo.afterParagraph],photo.anchor,'Annual photo paragraph changed');
  assert(/^assets\/annual2026\/[\w-]+\.(?:png|jpe?g)$/.test(photo.file),'Unexpected annual asset path');
  // Read only these six originals; never depend on a previous build's public/.
  const bytes=read(photo.file);
  assert.equal(hash(bytes),photo.sha256,'Annual photograph changed: '+photo.file);
  if(files.has(photo.file))assert.equal(hash(files.get(photo.file)),photo.sha256,'Conflicting annual photograph');
  files.set(photo.file,bytes);
  paragraphFigures[photo.section]??={};
  assert(!paragraphFigures[photo.section][photo.afterParagraph],'Duplicate annual photo placement');
  paragraphFigures[photo.section][photo.afterParagraph]=figure(photo);
 }
 return {...row,paragraphFigures,annualCover:annualPhotos[0]};
}
export function assertAnnualPhotos(file,html){
 if(file!==annualFile)return;
 const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||html;
 const used=[...main.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(used.length,annualPhotos.length,'Annual photograph count changed');
 assert.equal(new Set(used).size,used.length,'Duplicate annual photograph');
 for(const photo of annualPhotos){
  assert(used.includes('/zy-v6/'+photo.file)&&html.includes(figure(photo)),'Annual photograph/source caption changed: '+photo.file);
 }
}
