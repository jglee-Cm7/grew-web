import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/lib/site";

import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - 교회 개척 지원 기관`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "그루",
    "Grew",
    "교회 개척",
    "교회개척",
    "개척교회",
    "교회 분립",
    "도시 선교",
    "개척자 지원",
    "개척교회 후원",
    "Church Planting",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  icons: {
    icon: "/favicon.svg",
  },
  // "./"는 metadataBase와 현재 경로로 풀리므로 페이지마다 자기 주소가 canonical / og:url이 된다.
  alternates: {
    canonical: "./",
  },
  // title, description, images는 각 페이지 metadata와 opengraph-image에서 이어받는다.
  openGraph: {
    url: "./",
    siteName: siteConfig.name,
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  // 네이버 서치어드바이저 소유 확인 (HTML 태그 방식). 페이지에 공개되는 값이라 코드에 둔다.
  // 구글 서치 콘솔은 도메인 속성(DNS TXT 레코드)으로 확인해 여기에 넣을 것이 없다.
  verification: {
    other: {
      "naver-site-verification": "c22f272af5a9e5d12405af4e9f9740ad81bd647f",
    },
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell>{children}</SiteShell>;
}
