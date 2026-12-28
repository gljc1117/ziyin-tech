import { portalNewsPage, responseHeaders } from "@/lib/portal-news";
import { publicBody } from "@/lib/portal-markdown";

export const dynamic = "force-dynamic";
const headers = { ...responseHeaders, "X-Robots-Tag": "noindex" };

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const offset = params.get("offset") ?? "0";
  const full = params.get("full") ?? "0";
  if (!/^(0|[1-9]\d{0,7})$/.test(offset) || !/^[01]$/.test(full) ||
      params.getAll("offset").length > 1 || params.getAll("full").length > 1) {
    return Response.json({error: "分页参数无效。"}, {status: 400, headers});
  }
  try {
    const result = await portalNewsPage(Number(offset), full === "1");
    if (full === "1") {
      for (const item of result.items) item.content = publicBody(item.content || "", true);
    }
    return Response.json(result, {headers});
  } catch {
    return Response.json({error: "暂时无法读取公开文章。"}, {status: 503, headers});
  }
}
