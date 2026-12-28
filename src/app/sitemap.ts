import type { MetadataRoute } from "next";
import routes from "../../portal/routes.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.keys(routes)
    .filter(path => !["/search", "/qualifications/iso13485", "/solutions", "/demo"].includes(path))
    .map(path => ({url: "https://www.chcomct.cn" + path}));
}
