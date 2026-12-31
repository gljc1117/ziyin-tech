import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {annualId,annualFile,annualPhotos,projectAnnualReview,assertAnnualPhotos} from './annual-2026.mjs';
import {candidates,syncEditorial} from './editorial.mjs';

const read=file=>readFileSync(new URL('./static/'+file,import.meta.url));
const sections=Array.from({length:8},()=>({heading:'',paragraphs:[]}));
for(const photo of annualPhotos){
 sections[photo.section].heading=photo.heading;
 sections[photo.section].paragraphs[photo.afterParagraph]=photo.anchor;
}
const row={a:{id:annualId,sections}};
const markup=annual=>Object.values(annual.paragraphFigures).flatMap(slot=>Object.values(slot)).join('');

test('annual projection copies only six verified originals and remains stable on repeated builds',()=>{
 const ordinary={a:{id:'ordinary-news',cover:{url:'/unreviewed.png'}}};
 const unchanged=new Map();
 assert.equal(projectAnnualReview(ordinary,unchanged),ordinary);
 assert.equal(unchanged.size,0);
 const first=new Map(),annual=projectAnnualReview(row,first);
 assert.equal(first.size,6);
 assertAnnualPhotos(annualFile,markup(annual));
 const repeated=projectAnnualReview(row,first),freshFiles=new Map();
 assert.deepEqual(repeated,projectAnnualReview(row,freshFiles));
 assert.equal(first.size,6);
 for(const photo of annualPhotos)assert.deepEqual(first.get(photo.file),freshFiles.get(photo.file));
 assert.equal(annual.annualCover.file,'assets/annual2026/01-xiaogan-pelvis-model.png');
 assert.throws(()=>projectAnnualReview(row,new Map(),file=>file===annualPhotos[0].file?Buffer.from('changed image'):read(file)),/photograph changed/);
});
test('annual review rejects missing sources, duplicate, unrelated and misplaced photos',()=>{
 const html=markup(projectAnnualReview(row,new Map()));
 assert.throws(()=>assertAnnualPhotos(annualFile,html.replace(annualPhotos[0].source,'https://example.org')),/source caption changed/);
 assert.throws(()=>assertAnnualPhotos(annualFile,html.replace(annualPhotos[1].file,annualPhotos[0].file)),/Duplicate annual photograph/);
 assert.throws(()=>assertAnnualPhotos(annualFile,html.replace(annualPhotos[0].file,'assets/field/xiaogan-visit.webp')),/source caption changed/);
 const changed=structuredClone(row);
 changed.a.sections[annualPhotos[2].section].paragraphs[annualPhotos[2].afterParagraph]='Unreviewed paragraph';
 assert.throws(()=>projectAnnualReview(changed,new Map()),/paragraph changed/);
});
test('annual review is discoverable among same-day headlines without outranking later news',()=>{
 const base={status:'approved',title:'公开记录',category:'公司动态',sections};
 const source={articles:['a-news-20261231',annualId,'z-next-day-20270101'].map(id=>({...base,id})),dates:{},canDisplayNews:()=>true};
 assert.equal(candidates(source,{},'2026-12-31').rows[0].a.id,annualId);
 assert.equal(candidates(source,{},'2027-01-01').rows[0].a.id,'z-next-day-20270101');
});
test('public renderer places every annual photo immediately after its reviewed paragraph',()=>{
 const routes={'/':'home','/news':'list','/search':'search'};
 const list='<a class="readrow" href="/news/archived"></a>';
 const files=new Map([['home','<div class="journal-grid"></div>'],['list',list],['search',list],['index-text.js','window.siteText={};']]);
 const article={...row.a,status:'approved',title:'年度回顾',category:'公司动态',sourcePublishedAt:'2026-12-31T09:00:00+08:00'};
 const source={articles:[article],dates:{},canDisplayNews:()=>true,navigation:'<script src="/zy-v6/more.js"></script></head><body>',footer:'</body></html>'};
 syncEditorial(files,routes,source,{},'2026-12-31');
 const html=files.get(annualFile);
 assertAnnualPhotos(annualFile,html);
 for(const photo of annualPhotos)assert(html.includes('<p>'+photo.anchor+'</p><figure class="field-shot annual-retrospective"'));
 assert(html.includes('style="max-width:538px"'));
});
