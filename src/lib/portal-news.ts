import { canDisplayNews } from "@/lib/content-policy";

export const articleId = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
export type PortalNews = {
  id: string;
  title: string;
  summary: string;
  category: string;
  byline: string;
  published_at: string | null;
};
type PublicRow = PortalNews & { content?: string };
const columns = "id,title,summary,category,byline,published_at,is_published";

export const responseHeaders = {
  "Cache-Control": "private, no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

// Keep reads anonymous even when this request came from a signed-in author.
// Never pass cookies, a caller token, or a service-role credential to PostgREST.
async function readPage(offset: number, body: boolean, id?: string) {
  const endpoint = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!endpoint || !key) throw new Error("Public news configuration unavailable");
  const url = new URL("/rest/v1/news", endpoint);
  const size = id ? 1 : body ? 5 : 100;
  url.searchParams.set("select", body ? columns + ",content" : columns);
  url.searchParams.set("is_published", "eq.true");
  url.searchParams.set("order", "published_at.desc.nullslast,id.asc");
  url.searchParams.set("offset", String(offset));
  url.searchParams.set("limit", String(id ? 1 : size + 1));
  if (id) url.searchParams.set("id", "eq." + id);
  const headers: Record<string,string> = { apikey: key, Accept: "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = "Bearer " + key;
  const response = await fetch(url, {
    headers, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8500),
  });
  if (!response.ok) throw new Error("Public news lookup failed");
  const rows: unknown = await response.json();
  if (!Array.isArray(rows)) throw new Error("Unexpected public news response");
  const items: PublicRow[] = [];
  for (const row of rows.slice(0, size)) {
    if (!row || row.is_published !== true || typeof row.id !== "string" ||
        !articleId.test(row.id) || (id && row.id !== id) ||
        typeof row.title !== "string" || !row.title.trim() ||
        !canDisplayNews({ title: row.title.trim() })) continue;
    const item: PublicRow = {
      id: row.id,
      title: row.title.trim(),
      summary: typeof row.summary === "string" ? row.summary : "",
      category: typeof row.category === "string" ? row.category : "",
      byline: typeof row.byline === "string" ? row.byline.replaceAll("瑜秀曈芯", "瑜秀瞳芯") : "",
      published_at: typeof row.published_at === "string" &&
        Number.isFinite(Date.parse(row.published_at)) ? row.published_at : null,
    };
    if (body) item.content = typeof row.content === "string" ? row.content : "";
    items.push(item);
  }
  return {items, next: rows.length > size ? offset + size : null};
}

export function portalNewsPage(offset: number, body: boolean) {
  return readPage(offset, body);
}

export async function findPortalNews(id: string) {
  if (!articleId.test(id)) return null;
  const {items} = await readPage(0, true, id.toLowerCase());
  return items[0] ?? null;
}

// Fresh, lightweight catalogue for the sitemap. No database body text is needed.
export async function listPortalNews(): Promise<PortalNews[]> {
  const found = new Map<string, PortalNews>();
  let offset: number | null = 0;
  while (offset !== null) {
    const result = await readPage(offset, false);
    for (const item of result.items) found.set(item.id, item);
    offset = result.next;
  }
  return [...found.values()];
}
