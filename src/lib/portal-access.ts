// Shared by the static build and the live article response. The input is the
// trusted site shell, never a CMS fragment. Both shortcuts work before JS runs.
export function articleAccess(html: string, path: string) {
  const listing = path === "/news";
  return html.replace("</head>", '<link rel="stylesheet" href="/zy-v6/library.css"></head>')
    .replace(/<nav\b[^>]*\bid="nav"[^>]*>[\s\S]*?<\/nav>/, (nav) => {
      const isReading = nav.includes("data-reading");
      const current = listing || (!isReading && path.startsWith("/news/"));
      const selected = listing ? ' aria-current="page"' : current ? ' aria-current="location"' : '';
      const item = '<a class="news-root" href="/news"' + selected + '>全部文章</a>';
      nav = nav.replace(/<a\b[^>]*href="\/news"[^>]*>全部文章<\/a>/, "");
      if (current) nav = nav.replace(/ aria-current="[^"]*"/g, "");
      nav = isReading
        ? nav.replace(/<a\b[^>]*href="\/search"/, item + '$&')
        : nav.replace(/<a\b[^>]*href="\/journal"/, item + '$&');
      return nav + '<a class="quick-news" href="/news"' + selected + '>全部文章</a>';
    });
}
