// The source, not the old Next page, is the input. Use the repository's Node 24
// runtime. Resolve the catalogue's extensionless TS imports only while reading it.
import {registerHooks,stripTypeScriptTypes} from 'node:module';
import {readFileSync,existsSync} from 'node:fs';

export async function publicCatalog(){
 const lib=new URL('../src/lib/',import.meta.url);
 const hooks=registerHooks({
  resolve(spec,ctx,next){
   if(ctx.parentURL?.startsWith(lib.href) && (spec.startsWith('.')||spec.startsWith('@/lib/'))){
    const url=spec.startsWith('@/lib/')?new URL(spec.slice(6),lib):new URL(spec,ctx.parentURL);
    if(!url.pathname.endsWith('.ts')) url.pathname+='.ts';
    if(url.href.startsWith(lib.href)&&existsSync(url))return {shortCircuit:true,url:url.href};
   }
   return next(spec,ctx);
  },
  load(url,ctx,next){
   if(url.startsWith(lib.href)&&url.endsWith('.ts')){
    return {shortCircuit:true,format:'module',source:stripTypeScriptTypes(readFileSync(new URL(url),'utf8'))};
   }
   return next(url,ctx);
  }
 });
 try{
  const {getNewsArticles}=await import('../src/lib/company-news.ts');
  const {SPECIALTY_AI_CLOSED_LOOP}=await import('../src/lib/specialty-ai-closed-loop.ts');
  const {PUBLISHED_DATES}=await import('../src/lib/published-dates.ts');
  const {canDisplayNews}=await import('../src/lib/content-policy.ts');
  const {navigation,footer}=await import('../src/lib/portal-shell.ts');
  return {articles:[SPECIALTY_AI_CLOSED_LOOP,...getNewsArticles(false)],
   dates:PUBLISHED_DATES,canDisplayNews,navigation,footer};
 }finally{hooks.deregister()}
}
