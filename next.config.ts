import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["terminal.local"],
  // 子殷骨科答题系统（NAS 容器，经腾讯云中继+工作站反向隧道接入，2026-12-23）
  // 学员 https://www.chcomct.cn/quiz ，教师 https://www.chcomct.cn/quiz/admin
  // 页面内 /api 调用已在中继层改写为 /quiz/api，不占用官网 /api 路由。
  async rewrites() {
    return [
      {
        source: "/quiz",
        destination: "http://124.222.110.124/quiz-relay/",
      },
      {
        source: "/quiz/:path*",
        destination: "http://124.222.110.124/quiz-relay/:path*",
      },
    ];
  },
};

export default nextConfig;
