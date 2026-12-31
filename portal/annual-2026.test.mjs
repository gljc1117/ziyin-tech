import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {brotliDecompressSync} from 'node:zlib';
import {annualId,annualFile,annualPhotos,projectAnnualReview,annualPhotoReuse} from './annual-2026.mjs';
import {candidates} from './editorial.mjs';

const manifest=JSON.parse(readFileSync(new URL('./manifest.json',import.meta.url)));
const files=new Map();
for(const {parts} of Object.values(manifest)){
 const bytes=Buffer.concat(parts.map(part=>readFileSync(new URL('./'+part,import.meta.url))));
 for(const [path,value] of Object.entries(JSON.parse(brotliDecompressSync(bytes)))){
  if(annualPhotos.some(photo=>photo.file===path))files.set(path,Buffer.from(value[0],'base64'));
 }
}
const sections=Array.from({length:8},()=>({heading:'',paragraphs:[]}));
for(const photo of annualPhotos)sections[photo.section].heading=photo.heading;
const row={a:{id:annualId,sections}};

test('only the annual review receives the eight byte-verified photographs',()=>{
 const ordinary={a:{id:'ordinary-news',cover:{url:'/unreviewed.png'}}};
 assert.equal(projectAnnualReview(ordinary,files),ordinary);
 const annual=projectAnnualReview(row,files);
 const html=annual.figures.join('');
 assert.equal(annualPhotoReuse(annualFile,html).size,8);
 assert.equal(annualPhotoReuse('other-page.html',html).size,0);
 assert.equal(annual.annualCover.file,'assets/field/xiaogan-visit.webp');
 assert.throws(()=>projectAnnualReview(row,new Map(files).set(annualPhotos[0].file,Buffer.from('changed image'))),/photograph changed/);
});
test('annual cross-page reuse fails closed for missing source, duplicate or unrelated photos',()=>{
 const html=projectAnnualReview(row,files).figures.join('');
 assert.throws(()=>annualPhotoReuse(annualFile,html.replace(annualPhotos[0].source,'https://example.org')),/source caption changed/);
 assert.throws(()=>annualPhotoReuse(annualFile,html.replace(annualPhotos[1].file,annualPhotos[0].file)),/Duplicate annual photograph/);
 assert.throws(()=>annualPhotoReuse(annualFile,html.replace(annualPhotos[0].file,'assets/field/unreviewed.webp')),/source caption changed/);
});
test('annual review is discoverable among same-day headlines without outranking later news',()=>{
 const base={status:'approved',title:'公开记录',category:'公司动态',sections};
 const source={articles:['a-news-20261231',annualId,'z-next-day-20270101'].map(id=>({...base,id})),dates:{},canDisplayNews:()=>true};
 assert.equal(candidates(source,{},'2026-12-31').rows[0].a.id,annualId);
 assert.equal(candidates(source,{},'2027-01-01').rows[0].a.id,'z-next-day-20270101');
});
