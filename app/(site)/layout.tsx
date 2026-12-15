import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";

import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grew.or.kr"),
  title: {
    default: "그루 Grew - Church Planting for Cities",
    template: "%s | 그루 Grew",
  },
  description: "대한민국 도시에 그루와 함께하는 교회와 공동체",
  keywords: "교회, 그루, 도시, 교회개척, 공동체, 신앙",
  authors: [{ name: "그루 Grew" }],
  robots: "index, follow",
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
    siteName: "그루 Grew",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteShell>{children}</SiteShell>;
}
