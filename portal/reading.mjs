import {strict as assert} from 'node:assert';

// Apply this after each approved static issue has entered the catalogue.
// Keep the editorial text, references, image assets, original URLs and corporate pages.
export function buildReading(files, routes, read) {
  const {nav,foot} = JSON.parse(read('reading.json'));
  const home = routes['/'], directory = routes['/journal'];
  const note = '/news/let-me-see-my-own-bones-20261224';
  const essay = '/news/personalized-medical-models-doctor-patient-communication-20261224';
  const catalogue = '/journal#column';
  const entry = path => files.get(routes[path]);
  function clean(page) {
    const result = page.replace(/<nav\b[^>]*id="nav"[\s\S]*?<\/nav>/,nav)
      .replace(/<a class="consult"[^>]*>[\s\S]*?<\/a>/g,'')
      .replace(/<footer\b[\s\S]*?<\/footer>/,foot);
    assert(result.includes('data-reading') && result.includes('data-education'));
    assert(!/tel:|mailto:|400-901-4816|@163\.com|href="\/(?:contact|products)[/#"?]|data-inquiry|联系合作|预约咨询|沟通科室需求|wechat\.jpg/i.test(result),'Check reader page');
    return result;
  }
  const seq = [...new Set(Object.keys(routes).filter(p=>p.startsWith('/news/yuxiutongxin-medical-engineering-')))].map(path=>{
    const page=entry(path);
    const by = page.match(/<div class="by"><time>([^<]+)<\/time><span>[^<]*瑜秀瞳芯讲医学工程\s*第\s*(\d+)\s*期/);
    const title=page.match(/<h1>([^<]+)<\/h1>/)[1];
    const intro=page.match(/<div class="abstract">([^<]+)<\/div>/)[1];
    assert(by && title && intro && /^\/news\/[\w-]+$/.test(path));
    return {n:Number(by[2]),path,title,intro,date:by[1]};
  }).sort((a,b)=>a.n-b.n);
  assert(seq.length>=5);
  const no = n => String(n).padStart(2,'0');
  const label = o => '第 '+no(o.n)+' 期';
  const link = (u,t)=>'<a class="arrowlink" href="'+u+'"><span>'+t+'</span><b aria-hidden="true">→</b></a>';
  const adjacent = (o,kind)=>o?link(o.path,kind+' · '+label(o)+'｜'+o.title):'';
  const guide = entry('/journal');
  const cards = seq.map((o,i)=>{
    assert.equal(o.n,i+1,'Check for duplicate or missing issue number');
    assert(entry('/news').includes('href="'+o.path+'"') && entry('/search').includes('href="'+o.path+'"'));
    const old=guide.match(new RegExp('<article class="essay"[^>]*>(?:(?!</article>)[\\s\\S])*?href="'+o.path+'"[\\s\\S]*?</article><template id="issue-'+no(o.n)+'">[\\s\\S]*?</template>'));
    if(old)return old[0];
    const id='issue-'+no(o.n);
    const prompt=o.n===5?'先看图 1 左侧两块亮白的金属，再看右图青色的垫片。为什么左图里很难看清这块垫片？':'打开原文，结合文末的参考资料继续阅读。';
    return '<article class="essay" data-essay=""><div class="episode">'+label(o)+'<time>'+o.date+'</time></div><div><h3>'+o.title+'</h3><p>'+o.intro+'</p></div><div class="post-links"><button aria-haspopup="dialog" class="textbtn" data-read="'+id+'">本期导读<svg aria-hidden="true"><use href="#plus"></use></svg></button><a class="internal" href="'+o.path+'">阅读原文</a></div></article>'+
      '<template id="'+id+'"><div class="modal long-read"><div class="overline"><i></i>瑜秀瞳芯讲医学工程 · '+label(o)+'</div><h2 id="detail-title">'+o.title+'</h2><p>'+o.intro+'</p><p>'+prompt+'</p><small>瑜秀瞳芯　/　'+o.date+'　·　医学工程科普</small><div class="actions"><a class="internal" href="'+o.path+'">阅读专栏原文</a></div></div></template>';
  });
  const journal=guide
    .replace(/<div id="essays">[\s\S]*?<\/template><\/div><div class="empty"/,'<div id="essays">'+cards.reverse().join('')+'</div><div class="empty"')
    .replace(/<section class="endcap">[\s\S]*?<\/section>/,'')
    .replace(/<div class="related">[\s\S]*?<\/div>/,'<div class="reading-links">'+link(essay,'个性化医学模型在医患沟通中的价值')+link(seq.at(-1).path,seq.at(-1).title)+'</div>')
    .replace(/<div class="wrap strip">[\s\S]*?<\/div>/,'<div class="wrap strip">'+link(catalogue,'浏览系列目录')+'<span>医学工程科普　·　现场手记</span></div>')
    .replace('子殷科技与医院开展医学三维建模、3D 打印和临床科研协作，共建数智医学与临床转化中心。','瑜秀瞳芯讲医学工程，从膝关节的形状、运动和受力，读懂医学模型。')
    .replace('子殷带来的模型','个性化模型').replace('几件子殷做的个性化医学模型','几件个性化医学模型')
    .replace('搜索膝关节系列','搜索医学工程系列').replace('看膝关节系列','看系列目录')
    .replace('src="/zy-v6/inside.js"','src="/zy-v6/inside.js?v=16"')
    .replace('</head>','<script defer src="/zy-v6/series.js"></script></head>');
  assert.equal((journal.match(/data-essay=/g)||[]).length,seq.length);
  files.set(directory,clean(journal));
  const search=files.get('index-text.js').toString();
  for(const [i,path] of [...seq.map(o=>o.path),note,essay].entries()) {
    const adjacentLinks=i<seq.length ?
      adjacent(seq[i-1],'上一期')+adjacent(seq[i+1],'下一期') :
      link(path===note?essay:note,path===note?'延伸阅读 · 医学模型与医患沟通':'现场手记 · 医生，能不能让我看看自己的骨头？');
    const page=entry(path)
      .replace('<p>子殷数智医学与临床转化中心</p><p>www.chcomct.cn</p>','')
      .replace(/<div class="endlinks">.*?<\/div>/,'<div class="endlinks"><a class="internal" href="'+catalogue+'">← 返回专栏目录</a></div>')
      .replace(/<section class="inside-block fog"><div class="wrap"><div class="overline"><i><\/i>继续阅读[\s\S]*?<\/section>/,
        '<section class="inside-block fog"><div class="wrap"><div class="overline"><i></i>继续阅读</div><div class="morelinks">'+adjacentLinks+link(catalogue,'瑜秀瞳芯讲医学工程 · 全部期次')+'</div></div></section>');
    assert(page.includes(adjacentLinks));
    files.set(routes[path],clean(page));
  }
  const mini=seq.slice(-2).reverse().map(o=>'<a href="'+o.path+'"><small>医学工程科普 · '+label(o)+'</small><span class="out">'+o.title+'</span></a>').join('\n');
  const index=entry('/').replace(/(<div class="reading">)\s*<a href="\/news\/yuxiutongxin-[^>]+>.*?<\/a>\s*<a href="\/news\/yuxiutongxin-[^>]+>.*?<\/a>/,'$1\n'+mini);
  assert(index.includes(mini));
  files.set(home,index);
  // Preserve all unrelated body records and the appended issue overlay.
  const end=search.indexOf(';\n;window.siteText[');
  assert(search.startsWith('window.siteText=') && end>16);
  const terms=JSON.parse(search.slice(16,end));
  const words = html=>html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
    .replace(/<template\b[\s\S]*?<\/template>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  terms['/journal']=words(journal);
  terms['/']=terms['/'].replace(/医学工程科普 人为什么会出现 O 型腿和 X 型腿？ 医学工程科普 一块半月板，究竟承担了什么？/,seq.slice(-2).reverse().map(o=>label(o)+' '+o.title).join(' '));
  terms[note]=terms[note].replace('子殷数智医学与临床转化中心www.chcomct.cn','');
  assert(terms['/'].includes(seq.at(-1).title) && terms['/journal'].includes(seq.at(-1).title));
  files.set('index-text.js','window.siteText='+JSON.stringify(terms)+search.slice(end));
}
