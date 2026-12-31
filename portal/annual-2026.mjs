import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

// Reviewed for the authorized 2026 retrospective only. Ordinary catalogue images
// remain excluded. Reuse is attributed to the original public activity/site page.
export const annualId='ziyin-2026-annual-review-20261231';
export const annualFile='catalog-'+annualId+'.html';
export const annualPhotos=[
  {
    "file": "assets/field/xiaogan-visit.webp",
    "sha256": "74658a5ff2d77e5718e938f6df0affdfc41dbd496e84f3748cdd45e270aafe31",
    "section": 0,
    "heading": "",
    "caption": "孝感市中心医院数智医学与临床转化中心现场交流。",
    "source": "https://www.chcomct.cn/centers",
    "sourceLabel": "孝感中心",
    "width": 1080,
    "height": 796
  },
  {
    "file": "assets/field/tianjin-spine.webp",
    "sha256": "1e553de3417c99ef31e762c707ce61fedcb4bca0e0528424c215b83f4e50998a",
    "section": 1,
    "heading": "把临床问题听明白，把工程工作做扎实",
    "caption": "2026年12月，天津市天津医院脊柱外科一病区医学3D打印服务交流。",
    "source": "https://www.chcomct.cn/news/tianjin-hospital-spine-ward1-20261216",
    "sourceLabel": "天津医院",
    "width": 885,
    "height": 435
  },
  {
    "file": "assets/field/henan-visit.webp",
    "sha256": "94bb9ac7cf6b5548ef653a0c74b34f17bbc77215f1f3dba3447df2671dbf1b91",
    "section": 2,
    "heading": "让院内中心成为持续服务的支点",
    "caption": "河南中医药大学第一附属医院，专项协调会后参观中心。",
    "source": "https://www.chcomct.cn/centers/henan",
    "sourceLabel": "河南中医一附院",
    "width": 1440,
    "height": 1080
  },
  {
    "file": "assets/field/guangyuan-meeting.webp",
    "sha256": "1a8f051802f5ddb85230238f4cdabc102a6cc1420c77b89c92302925cfc0008d",
    "section": 2,
    "heading": "让院内中心成为持续服务的支点",
    "caption": "2026年12月，广元市第一人民医院中心启动会上介绍临床技术服务。",
    "source": "https://www.chcomct.cn/news/guangyuan-first-hospital-center-launch-20261217",
    "sourceLabel": "广元一院",
    "width": 1440,
    "height": 810
  },
  {
    "file": "assets/field/inner-mongolia-visit.webp",
    "sha256": "e694a69f3f86590148ef332bf59043976f67f96c9a0469ce5998cb1948bfebc6",
    "section": 5,
    "heading": "从临床问题出发，把研究做扎实",
    "caption": "内蒙古医科大学第二附属医院专家团赴沪交流，子殷代表参与。",
    "source": "https://www.chcomct.cn/centers/inner-mongolia",
    "sourceLabel": "内蒙古医科大学第二附属医院专家团赴沪交流",
    "width": 1080,
    "height": 404
  },
  {
    "file": "assets/field/shanghai-shop.webp",
    "sha256": "e1beffe39734287a5c93c039ce5e93f04babba86d6cd5694ba15a36f877bdda9",
    "section": 4,
    "heading": "让产品有明确边界，让研发接受真实问题的检验",
    "caption": "上海子殷松江研发中心设备间实景。",
    "source": "https://www.chcomct.cn/about/shanghai",
    "sourceLabel": "上海研发中心",
    "width": 1441,
    "height": 1080
  },
  {
    "file": "assets/field/sixth-meeting.webp",
    "sha256": "ce2b70b29abc5cb0ebdbe593a14714b62dd501be2a1b85ecd557172463fc2998",
    "section": 5,
    "heading": "从临床问题出发，把研究做扎实",
    "caption": "2026年上海六院足踝外科专科联盟第三次会议暨足踝联盟学术研讨会现场。",
    "source": "https://www.chcomct.cn/news/calcai-shanghai-sixth-foot-ankle-alliance-2026",
    "sourceLabel": "上海六院足踝联盟",
    "width": 1440,
    "height": 959
  },
  {
    "file": "assets/field/xinxiang-forum.webp",
    "sha256": "5ec8ba661698a9046f7da66f4847b6cdaf30f3421d0456283e59aa316f5e92f8",
    "section": 6,
    "heading": "为下一阶段的发展，补足组织与人才基础",
    "caption": "2026年12月，新乡学院校企对接活动，子殷团队进行项目汇报。",
    "source": "https://www.chcomct.cn/about/shanghai",
    "sourceLabel": "新乡校企对接",
    "width": 1560,
    "height": 722
  }
];
const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')
 .replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function figure(photo){
 return '<figure class="field-shot annual-retrospective"><img src="/zy-v6/'+photo.file+
  '" width="'+photo.width+'" height="'+photo.height+'" alt="'+escape(photo.caption)+
  '" loading="'+(photo.section===0?'eager':'lazy')+'" decoding="async">'+
  '<figcaption><span>'+escape(photo.caption)+' <a href="'+escape(photo.source)+
  '">照片来源：'+escape(photo.sourceLabel)+'</a></span></figcaption></figure>';
}
export function projectAnnualReview(row,files){
 if(row.a.id!==annualId)return row;
 const figures=[];
 for(const photo of annualPhotos){
  assert.equal(row.a.sections[photo.section]?.heading,photo.heading,'Annual photo section changed');
  const bytes=files.get(photo.file);
  assert(bytes,'Missing reviewed annual photograph: '+photo.file);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),photo.sha256,'Annual photograph changed: '+photo.file);
  figures[photo.section]=(figures[photo.section]||'')+figure(photo);
 }
 return {...row,figures,annualCover:annualPhotos[0]};
}
// Cross-page reuse is only granted to this page, these exact eight photographs
// and their reviewed captions/source links. Same-page duplicates are rejected.
export function annualPhotoReuse(file,html){
 if(file!==annualFile)return new Set();
 const used=[...html.matchAll(/<img\b[^>]*?\bsrc="\/zy-v6\/(assets\/(?:field|photo)\/[^"]+\.webp)"/g)].map(m=>m[1]);
 assert.equal(used.length,annualPhotos.length,'Annual photograph count changed');
 assert.equal(new Set(used).size,used.length,'Duplicate annual photograph');
 for(const photo of annualPhotos){
  assert(used.includes(photo.file)&&html.includes(figure(photo)),'Annual photograph/source caption changed: '+photo.file);
 }
 return new Set(used);
}
