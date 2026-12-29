import type { MetadataRoute } from "next";
import routes from "../../portal/routes.json";
import synced from "../../portal/synced.json";
import { listPortalNews } from "@/lib/portal-news";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = new Set(Object.keys({...routes,...synced})
    .filter(path => !["/search","/qualifications/iso13485","/solutions","/demo"].includes(path)));
  try {
    for (const item of await listPortalNews()) paths.add("/news/" + item.id);
  } catch {
    console.warn("Portal sitemap: public news unavailable, serving verified static pages only");
  }
  return [...paths].map(path => ({url:"https://www.chcomct.cn" + path}));
}
