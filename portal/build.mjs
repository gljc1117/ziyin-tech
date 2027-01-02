import {addPathways} from './pathways.mjs';
import {buildLibrary} from './library.mjs';
import {publicCatalog} from './catalog-source.mjs';
import {syncEditorial} from './editorial.mjs';
import {assertAnnualPhotos} from './annual-2026.mjs';
import {projectGuangyuan, connectGuangyuan} from './guangyuan.mjs';
import {buildGuide} from './guide.mjs';
import {addPlaces} from './places.mjs';
import {buildReading} from './reading.mjs';
import { addIssue05 } from './issue-05.mjs';
import fs from 'node:fs';
import {join,dirname} from 'node:path';
import {brotliDecompressSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';

const read = name => fs.readFileSync(join('portal',name));
const manifest=JSON.parse(read('manifest.json'));
const routes=JSON.parse(read('routes.json'));
const root='public/zy-v6';
const files=new Map();
for(const {parts,count,sha256} of Object.values(manifest)) {
  const bytes=Buffer.concat(parts.map(read));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha256);
  const entries=Object.entries(JSON.parse(brotliDecompressSync(bytes)));
  assert.equal(entries.length,count);
  for(const [file, data] of entries) {
    assert(/^[\w-]+(?:\/[\w-]+)*\.(?:html|js|svg|jpg|webp|png)$/.test(file),file);
    assert(!files.has(file));
    files.set(file, typeof data==='string' ? data : Buffer.from(data[0],'base64'));
  }
}
for(const f of fs.readdirSync('portal/static')) {
  // The annual projection reads its six pinned originals from this directory.
  // No other nested static assets are automatically published.
  if(f==='assets'){assert(fs.statSync('portal/static/assets').isDirectory());continue;}
  assert(/^[\w-]+\.(css|js)$/.test(f));
  files.set(f,read('static/'+f));
}
addIssue05(files, routes, read);
const source=await projectGuangyuan(await publicCatalog(),files);
const synced=syncEditorial(files,routes,source,JSON.parse(read('reading.json')));
buildReading(files, routes, read);
addPlaces(files, routes, read);
buildGuide(files, routes);
connectGuangyuan(files,routes,source.guangyuan);
addPathways(files,routes);
buildLibrary(files,routes);
// Recheck finished output after all overlays. A new public article must have
// one canonical page, one listing per surface and a full-text record.
const publishedHtml=['/news','/search'].map(p=>files.get(routes[p]));
const fullText=files.get('index-text.js').toString();
for(const [url,file] of Object.entries(synced)){
  const html=files.get(file);
  assert(html.includes('rel="canonical" href="https://www.chcomct.cn'+url+'"'),file);
  assert(!/<h[23][^>]*>\s*#{1,6}\s/.test(html),'Unprocessed heading');
  for(const surface of publishedHtml){
    assert.equal(surface.split('href="'+url+'"').length,2,'Expected one link to '+url);
  }
  assert.equal(fullText.split(';window.siteText['+JSON.stringify(url)+']=').length,2,'Missing or duplicate index record '+url);
}
const pages=new Set(Object.values(routes));
assert.equal(pages.size,508+Object.keys(synced).length);
for(const f of pages) {
  const s=files.get(f);
  assert(s && s.includes('rel="canonical"') && !/内部审阅|私密预览|预览页/.test(s),f);
}
assert(files.get('cert-iso13485.html').includes('已撤销'));
assert(!files.has('phone.html')&&!files.has('review.js'));
for(const key of ['xiaogan','guangyuan','henan','tianjin']) {
  const route='/centers/'+key;
  const html=files.get(routes[route]);
  assert(html && html.includes('assets/field/'+key+'-') && html.includes('id="reports"'), route);
  assert(files.get('index-text.js').includes('"'+route+'":'), 'Missing search record '+route);
}
for(const slug of ['guangyuan','xiaogan','tianjin','henan','shanghai-sixth','inner-mongolia']){
  const hub='/centers/'+slug;
  const topic='/research/'+slug;
  const a=files.get(routes[hub]),b=files.get(routes[topic]);
  for(const section of ['scene','practice','studies','reports']) assert(a.includes('id="'+section+'"'),hub);
  assert(a.includes('href="'+topic+'"')&&b.includes('href="'+hub+'"')&&b.includes('href="/cases/'),slug);
  assert(files.get('index-text.js').includes('"'+topic+'":'),topic);
}
const product=files.get(routes['/products']);
const labPath='assets/field/joint-lab.webp';
assert(product.includes(labPath)&&!product.includes('photo/hall.webp'));
assert.equal(createHash('sha256').update(files.get(labPath)).digest('hex'),'5f20548534b0f0c46ff17df65da1c57c0d3e537d85ba3f60b5abbd61d46a6943');
for (const item of ["/cases/shanghai-sixth-pediatric", "/cases/shanghai-sixth-ankle", "/cases/tianjin-joint", "/cases/tianjin-acetabulum", "/cases/henan-rehab", "/cases/henan-thoracic"]) {
 const k=item.split('/')[2].replace(/-[^-]+$/,'');
 const ctr='/centers/'+k;
 assert(files.get(routes[ctr]).includes('href="'+item+'"'));
 assert(files.get(routes[item]).includes('href="'+ctr+'"'));
 assert(files.get('index-text.js').includes('"'+item+'":'));
}
assert(files.get(routes['/research/shanghai-sixth']).includes('CN 122721151 B'));
assert(files.get(routes['/research/inner-mongolia']).includes('201920503726.5'));

const photoUsage13=new Map();
for (const f of pages) {
 const html=files.get(f);
 const annualReuse=assertAnnualPhotos(f,html);
 for(const tag of html.matchAll(/<main\b[^>]*>([\s\S]*?)<\/main>/g)) for(const match of tag[1].matchAll(/<img\b[^>]*?\bsrc="\/zy-v6\/(assets\/(?:field|photo)\/[^"]+\.webp)"/g)){
  const key=match[1];
  assert(files.has(key),key);
  if(annualReuse.has(key))continue;
  assert(!photoUsage13.has(key),'Repeated photo: '+key+' in '+f);
  photoUsage13.set(key,f);
 }
 if(html.includes('class="scene13"')) assert(html.includes('data-zoom') && html.includes('#sources'),f);
}
const homeData=JSON.parse(files.get('site.js').toString().match(/const centers=(\[.*?\]);/)[1]);
for(const {src} of homeData) {
 const key=src.slice('/zy-v6/'.length);
 assert(files.has(key) && (!photoUsage13.has(key)||photoUsage13.get(key)==='index.html'),key);
 photoUsage13.set(key,'index.html');
}
assert.equal(homeData.length,6);
assert([...pages].filter(f=>files.get(f).includes('class="scene13"')).length===6);
for (const f of pages) {
 const html=files.get(f);
 if(!html.includes('class="scene13"'))continue;
 assert(html.includes('id="detail-view"') && html.includes('class="set14"'),f);
 const plates=html.match(/<img[^>]+src="\/zy-v6\/assets\/field\/plate-/g)||[];
 assert.equal(plates.length, f===routes['/cases/henan-rehab'] ? 3 : 2, f);
}
const hero='assets/hero.webp';
assert.equal(createHash('sha256').update(files.get(hero)).digest('hex'),'dd8ef8e77663fbaf6765b4cd40250b583d4321903364ba4b56b7c4419ec860e6');
assert(files.get('index.html').includes('骨盆模型 · AI 示意图'));
for (const route of ['/centers/shanghai-sixth','/about/shanghai','/about/inner-mongolia']){
 const html=files.get(routes[route]);
 assert(html.includes('assets/field/') && files.get('index-text.js').includes('"'+route+'":'), route);
}
for (const f of pages) {
 if (f!=='index.html') assert(!files.get(f).includes(hero),'Hero restricted to homepage');
 const refs=[...files.get(f).matchAll(/<img\b[^>]*?\bsrc="\/zy-v6\/(assets\/field\/[^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(refs).size,refs.length,'Duplicate field photograph '+f);
 for(const path of refs) assert(files.has(path),path);
}
for(const [path,data] of files) {
  const retired=/assets\/(?:news\/|steps\/|(?:si|01-track|02-section)\.webp)/;
  assert(!retired.test(path),'Retired asset: '+path);
  if(/\.(?:js|css|html)$/.test(path)) assert(!retired.test(data.toString()),'Retired reference: '+path);
}
if(fs.existsSync(root)) {
  assert(fs.existsSync(root+'/entry.js'),'Unexpected output directory');
  fs.rmSync(root,{recursive:true});
}
for(const [name,data] of files) {
  const out=join(root,name);
  fs.mkdirSync(dirname(out),{recursive:true});
  fs.writeFileSync(out,data);
}
// Only the disposable Vercel checkout is quarantined. Keep the repository intact.
if(process.env.VERCEL==='1' && fs.existsSync('public/images')) {
  const tmp=fs.mkdtempSync('.legacy-images-');
  fs.renameSync('public/images',join(tmp,'images'));
  const qr='images/company/wechat-official.png';
  fs.mkdirSync('public/images/company',{recursive:true});
  fs.copyFileSync(join(tmp,qr),join('public',qr));
  // News article images are actively referenced by src/lib articles
  // (/images/news/...); quarantining them 404s every article figure.
  // about/editorial/si/products/demos are likewise referenced by live
  // pages (34 images, verified 2027-01-02); restore those too.
  // Keep the rest (cases, company extras) quarantined.
  for(const dir of ['news','about','editorial','si','products','demos']) {
    if(fs.existsSync(join(tmp,'images/'+dir))) {
      fs.cpSync(join(tmp,'images/'+dir),'public/images/'+dir,{recursive:true});
    }
  }
}
console.log('Ziyin V21 | '+pages.size+' public pages | '+files.size+' verified files');

// Production feed check, before Vercel changes production aliases.
// No drafts, authentication sessions or database payloads are copied into the build.
if (process.env.VERCEL_ENV === 'production' && (process.env.VERCEL_GIT_COMMIT_MESSAGE||'').includes('[verify-feed]')) {
  const endpoint=process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  assert(endpoint && key,'Missing public news configuration');
  const headers={apikey:key,Accept:'application/json'};
  if(key.startsWith('eyJ')) headers.Authorization='Bearer '+key;
  const url=new URL('/rest/v1/news',endpoint);
  url.searchParams.set('select','id,title,summary,category,byline,published_at,is_published,content');
  url.searchParams.set('is_published','eq.true');
  url.searchParams.set('order','published_at.desc.nullslast,id.asc');
  url.searchParams.set('offset','0');
  url.searchParams.set('limit','1');
  let verified=false;
  for(let attempt=1;attempt<=3&&!verified;attempt++) {
    try {
      const res=await fetch(url,{headers,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(8500)});
      if(res.ok){
        const rows=await res.json();
        verified=Array.isArray(rows)&&rows.length===1&&rows[0]?.is_published===true&&!!rows[0]?.title;
      }
    } catch {}
    if(!verified&&attempt<3)await new Promise(resolve=>setTimeout(resolve,1000*attempt));
  }
  assert(verified,'V21 release: anonymous public news read failed');
  console.log('V21 release: anonymous published news read verified');
}


// Generated only after all guards pass. Both Next rewrites and sitemap read
// this fresh manifest. No previous output or database article is carried over.
fs.writeFileSync('portal/synced.json.tmp', JSON.stringify(synced,null,2)+'\n');
fs.renameSync('portal/synced.json.tmp','portal/synced.json');
