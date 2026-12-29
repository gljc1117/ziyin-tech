import type { NextConfig } from "next";

import portal from "./portal/routes.json";
import synced from "./portal/synced.json";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["terminal.local"],
  // 子殷骨科答题系统（NAS 容器，经腾讯云中继+工作站反向隧道接入，2026-12-23）
  // 学员 https://www.chcomct.cn/quiz ，教师 https://www.chcomct.cn/quiz/admin
  // 页面内 /api 调用已在中继层改写为 /quiz/api，不占用官网 /api 路由。
  async redirects() {
    return ["fullbody","lung-case"].map(id => ({
      source: "/viewer",
      has: [{ type: "query" as const, key: "case", value: id }],
      destination: "/cases/" + id + "#layers-demo",
      permanent: false
    }));
  },
  async rewrites() {
    const beforeFiles = Object.entries({...portal,...synced}).map(([source,name]) => ({
      source,
      destination: "/zy-v6/" + name
    }));
    beforeFiles.unshift({source: "/news/:id([0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12})", destination: "/api/public-news/:id"});
    return { beforeFiles, afterFiles: [
      {
        source: "/quiz",
        destination: "http://124.222.110.124/quiz-relay/",
      },
      {
        source: "/quiz/:path*",
        destination: "http://124.222.110.124/quiz-relay/:path*",
      },
    ], fallback: [] };
  },
};

export default nextConfig;

