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
  assert(/^[\w-]+\.(css|js)$/.test(f));
  files.set(f,read('static/'+f));
}
const pages=new Set(Object.values(routes));
assert.equal(pages.size,484);
for(const f of pages) {
  const s=files.get(f);
  assert(s && s.includes('rel="canonical"') && !/内部审阅|私密预览|预览页/.test(s),f);
}
assert(files.get('cert-iso13485.html').includes('已撤销'));
assert(!files.has('phone.html')&&!files.has('review.js'));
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
}
console.log('Ziyin V7 | '+pages.size+' public pages | '+files.size+' verified files');
