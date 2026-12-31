import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {brotliDecompressSync} from 'node:zlib';
import {annualId,annualFile,annualCoverFile,annualPhotos,annualRetainedAssets,annualEmphasis,projectAnnualReview,assertAnnualPhotos} from './annual-2026.mjs';
import {candidates,syncEditorial} from './editorial.mjs';
import {publicCatalog} from './catalog-source.mjs';

const read=file=>readFileSync(new URL('./static/'+file,import.meta.url));
const manifest=JSON.parse(readFileSync(new URL('./manifest.json',import.meta.url)));
const bundled=new Map();
for(const {parts} of Object.values(manifest)){
 const bytes=Buffer.concat(parts.map(part=>readFileSync(new URL('./'+part,import.meta.url))));
 for(const [file,data] of Object.entries(JSON.parse(brotliDecompressSync(bytes)))){
  if(annualPhotos.some(photo=>photo.file===file))bundled.set(file,Buffer.from(data[0],'base64'));
 }
}
const row={a:(await publicCatalog()).articles.find(a=>a.id===annualId)};
const sections=row.a.sections;
const markup=annual=>Object.values(annual.paragraphFigures).flatMap(slot=>Object.values(slot)).join('');

test('annual projection renders eight verified images and preserves two prior resource URLs',()=>{
 const ordinary={a:{id:'ordinary-news',cover:{url:'/unreviewed.png'}}};
 const unchanged=new Map();
 assert.equal(projectAnnualReview(ordinary,unchanged),ordinary);
 assert.equal(unchanged.size,0);
 assert.equal(bundled.size,4);
 const first=new Map(bundled),annual=projectAnnualReview(row,first);
 assert.equal(first.size,10);
 assertAnnualPhotos(annualFile,markup(annual));
 const repeated=projectAnnualReview(row,first),freshFiles=new Map(bundled);
 assert.deepEqual(repeated,projectAnnualReview(row,freshFiles));
 assert.equal(first.size,10);
 for(const photo of [...annualPhotos,...annualRetainedAssets])assert.deepEqual(first.get(photo.file),freshFiles.get(photo.file));
 assert.equal(annualRetainedAssets.length,2);
 for(const asset of annualRetainedAssets)assert(!markup(annual).includes(asset.file));
 assert.equal(annual.annualCover.file,annualCoverFile);
 assert.equal(annualCoverFile,'assets/annual2026/05-guangyuan-gyn-model-discussion.jpg');
 assert.throws(()=>projectAnnualReview(row,new Map(bundled),file=>file===annualPhotos[0].file?Buffer.from('changed image'):read(file)),/photograph changed/);
 assert.throws(()=>projectAnnualReview(row,new Map(bundled),file=>file===annualRetainedAssets[0].file?Buffer.from('changed old resource'):read(file)),/Retained annual asset changed/);
 const field=annualPhotos.find(photo=>photo.file.startsWith('assets/field/'));
 assert.throws(()=>projectAnnualReview(row,new Map(bundled).set(field.file,Buffer.from('changed bundled image'))),/photograph changed/);
});
test('annual review rejects missing sources, duplicate, unrelated and misplaced photos',()=>{
 const html=markup(projectAnnualReview(row,new Map(bundled)));
 assert.equal(assertAnnualPhotos('other-page.html',html).size,0);
 assert.equal(assertAnnualPhotos(annualFile,html).size,8);
 assert.throws(()=>assertAnnualPhotos(annualFile,html.replace(annualPhotos[0].source,'https://example.org')),/source caption changed/);
 assert.throws(()=>assertAnnualPhotos(annualFile,html.replace(annualPhotos[1].file,annualPhotos[0].file)),/Duplicate annual photograph/);
 assert.throws(()=>assertAnnualPhotos(annualFile,html.replace(annualPhotos[0].file,'assets/field/xiaogan-visit.webp')),/source caption changed/);
 const changed=structuredClone(row);
 changed.a.sections[annualPhotos[2].section].paragraphs[annualPhotos[2].afterParagraph]='Unreviewed paragraph';
 assert.throws(()=>projectAnnualReview(changed,new Map(bundled)),/paragraph changed/);
});
test('annual review is discoverable among same-day headlines without outranking later news',()=>{
 const base={status:'approved',title:'公开记录',category:'公司动态',sections};
 const source={articles:['a-news-20261231',annualId,'z-next-day-20270101'].map(id=>({...base,id})),dates:{},canDisplayNews:()=>true};
 assert.equal(candidates(source,{},'2026-12-31').rows[0].a.id,annualId);
 assert.equal(candidates(source,{},'2027-01-01').rows[0].a.id,'z-next-day-20270101');
});
test('public renderer preserves reviewed anchors, five sections, four subheadings and emphasis',()=>{
 const routes={'/':'home','/news':'list','/search':'search'};
 const list='<a class="readrow" href="/news/archived"></a>';
 const files=new Map([...bundled,['home','<div class="journal-grid"></div>'],['list',list],['search',list],['index-text.js','window.siteText={};']]);
 const source={articles:[row.a],dates:{},canDisplayNews:()=>true,navigation:'<script src="/zy-v6/more.js"></script></head><body>',footer:'</body></html>'};
 syncEditorial(files,routes,source,{},'2026-12-31');
 const html=files.get(annualFile);
 assertAnnualPhotos(annualFile,html);
 for(const photo of annualPhotos)assert(html.includes('<p>'+photo.anchor+'</p><figure class="field-shot annual-retrospective"'));
 for(const {text} of annualEmphasis)assert(html.includes('<strong>'+text+'</strong>'));
 assert.equal((html.match(/<h2 id="s/g)||[]).length,5);
 assert.equal((html.match(/<h3 id="s/g)||[]).length,4);
 assert(!html.includes('**'));
 assert(html.includes('style="max-width:538px"')&&html.includes('style="max-width:459px"'));
 assert(html.includes('property="og:image" content="https://www.chcomct.cn/zy-v6/'+annualCoverFile+'"'));
 assert.equal(row.a.sourcePublishedAt,'2026-12-31T09:00:00+08:00');
 assert.equal(row.a.eventDate,'2026-12-31');
 assert.equal(row.a.dateLabel,'2026年12月31日 · 作者：瑜秀瞳芯');
});
