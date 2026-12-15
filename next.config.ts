import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 없는 내부 경로를 <Link href>에 넣으면 타입 검사에서 실패하게 한다.
  typedRoutes: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
