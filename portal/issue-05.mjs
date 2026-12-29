// Issue 05 is outside the frozen V12 bundles. Use the same source as company-news.
export function addIssue05(files, routes, read) {
  const id = 'yuxiutongxin-medical-engineering-knee-replacement-05-20261229';
  const previous = 'yuxiutongxin-medical-engineering-leg-alignment-04-20261225';
  const path = '/news/' + id;
  const source = read('../src/lib/' + id + '.ts').toString();
  const a = JSON.parse(source.slice(source.indexOf('= {') + 2, source.lastIndexOf(';')));
  if (a.status !== 'approved' || a.id !== id || files.has(routes[path])) throw Error('Unexpected issue 05');
  const by = a.dateLabel.split(' · ').slice(1).join(' · ');
  const date = a.eventDate.replaceAll('-', '.');
  const figure = img => {
    const asset = img.url.slice('/zy-v6/'.length);
    files.set(asset, read(asset));
    return `<figure style="margin:1.6em 0"><img style="display:block;width:100%;height:auto" src="${img.url}" width="${img.width}" height="${img.height}" alt="${img.alt}"><figcaption style="font-size:.9em;line-height:1.7;margin-top:.6em">${img.alt}</figcaption></figure>`;
  };
  const headings = [], body = [figure(a.cover)];
  for (const [i, section] of a.sections.entries()) {
    const h = section.heading, img = a.sectionImages[h];
    headings.push(`<a href="#s${i}">${h}</a>`);
    body.push(`<h2 id="s${i}">${h}</h2>`);
    section.paragraphs.forEach((p,j) => {
      body.push(`<p>${p}</p>`);
      if (img && !j) body.push(figure(img));
    });
  }
  const refs = a.references.map(r => `<li><a class="ref-link" href="${r.url}">${r.title}</a></li>`).join('');
  const page = files.get(routes['/news/' + previous])
    .replaceAll(previous, id)
    .replace(/<meta name="description".*?>/, `<meta name="description" content="${a.summary}">`)
    .replace(/<title>.*?<\/title>/, `<title>${a.title}｜子殷科技</title>`)
    .replace(/<h1>.*?<\/article>/s, `<h1>${a.title}</h1><p>从一块骨头，到一台手术</p>
      <div class="by"><time>${date}</time><span>${by}</span></div></section>
      <div class="wrap storybody"><article class="prose"><div class="abstract">${a.summary}</div>
      ${body.join('\n')}
      <div class="source-note"><p>${a.sourceAttribution}</p></div>
      <details class="extra refs"><summary>参考资料（${a.references.length}）</summary><ol>${refs}</ol></details>
      <div class="endlinks"><a class="internal" href="/news">← 返回全部文章</a></div></article>`)
    .replace(/<div class="contents">.*?<\/div>/s, '<div class="contents">' + headings.join('') + '</div>')
    .replace(/继续阅读<\/div><div class="morelinks">.*?<\/div>/s,
      `继续阅读</div><div class="morelinks"><a class="arrowlink" href="/news/${previous}"><span>第 04 期｜人为什么会出现O型腿和X型腿？</span><b aria-hidden="true">→</b></a></div>`);
  if (!page.includes(a.cover.url) || !page.includes(refs) || !page.includes(headings.join(''))) throw Error('Issue 05 template mismatch');
  files.set(routes[path], page);
  for (const key of ['/news', '/search']) {
    const global = key === '/search';
    const marker = global ? '<a class="readrow" data-cat="文章"' : '<a class="readrow"';
    const file = routes[key], html = files.get(file);
    if (!html.includes(marker) || html.includes(path)) throw Error('Check issue 05 index: ' + key);
    const row = `<a class="readrow" href="${path}" data-cat="${global ? '文章' : '子殷洞察'}" data-label="${a.category}" data-date="${date}" data-author="${by}" hidden><div><span>${a.category}</span><time>${date}</time></div><div><h3>${a.title}</h3><p>${a.summary}</p></div><strong aria-hidden="true">→</strong></a>`;
    files.set(file, html.replace(marker, row + marker));
  }
  const full = a.sections.flatMap(s => [s.heading, ...s.paragraphs]).join(' ');
  files.set('index-text.js', files.get('index-text.js') + '\n;window.siteText[' + JSON.stringify(path) + ']=' + JSON.stringify(full) + ';\n');
}
