import { articleAccess } from "@/lib/portal-access";
import reading from "../../../../../portal/reading.json";
import { findPortalNews, responseHeaders } from "@/lib/portal-news";
import { escapeText as esc, publicBody } from "@/lib/portal-markdown";
import { navigation, footer } from "@/lib/portal-shell";
export const dynamic = "force-dynamic";

function respond(status: number, title: string, main: string, meta = "", educational = false) {
  const top = educational ? navigation.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/, reading.nav)
    .replace(/<a class="consult"[^>]*>[\s\S]*?<\/a>/g, "") : navigation;
  const bottom = educational ? footer.replace(/<footer\b[\s\S]*?<\/footer>/, reading.foot) : footer;
  return new Response(
    '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<meta name="theme-color" content="#041728"><title>' + esc(title) + '｜子殷科技</title>' +
    meta + articleAccess(top, educational ? "/journal" : "/news/live") + '<main id="main" tabindex="-1" class="inner articlepage">' +
    main + '</main>' + bottom,
    { status, headers: {
      ...responseHeaders, "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; base-uri 'none'; object-src 'none'",
      ...(status === 200 ? {} : {"X-Robots-Tag": "noindex"}),
      ...(status === 503 ? {"Retry-After": "60"} : {}),
    }});
}
function notice(code: number, message: string) {
  return respond(code, message, '<section class="headline wrap"><h1>' + esc(message) +
    '</h1><p><a href="/news">返回全部文章 →</a></p></section>');
}
export async function GET(_request: Request, context: {params: Promise<{id:string}>}) {
  try {
    const { id } = await context.params;
    const item = await findPortalNews(id);
    if (!item) return notice(404, "找不到这篇文章");
    const meta = '<link rel="canonical" href="https://www.chcomct.cn/news/' + item.id + '">' +
      '<meta name="description" content="' + esc(item.summary || item.title) + '">';
    const date = item.published_at ? new Date(item.published_at).toLocaleDateString("zh-CN", {
      timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
    }).replaceAll("/", ".") : "";
    const main = '<section class="headline wrap"><div class="crumbs"><a href="/">首页</a>' +
      '<i>/</i><a href="/news">全部文章</a><i>/</i><span>' + esc(item.category) + '</span></div>' +
      '<h1>' + esc(item.title) + '</h1><div class="by"><time>' + esc(date) + '</time><span>' +
      esc(item.byline) + '</span></div></section><div class="wrap storybody"><article class="prose">' +
      (item.summary ? '<div class="abstract">' + esc(item.summary) + '</div>' : '') +
      publicBody(item.content || "") + '</article><aside><div class="sticky-side"><div class="morelinks">' +
      '<a class="arrowlink" href="/news"><span>全部文章</span><b aria-hidden="true">→</b></a>' +
      '<a class="arrowlink" href="/journal"><span>医学工程专栏</span><b aria-hidden="true">→</b></a>' +
      '</div></div></aside></div>';
    const educational = item.category === "学术观点" || /医学工程科普|瑜秀瞳芯讲医学工程|健康科普/.test(item.byline + " " + item.title);
    return respond(200, item.title, main, meta, educational);
  } catch {
    return notice(503, "文章暂时无法读取，请稍后重试");
  }
}
