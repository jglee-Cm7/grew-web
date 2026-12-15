import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/nav-bar";
import { NavThemeProvider } from "@/components/layout/nav-theme";
import { MotionProvider } from "@/components/providers/motion-provider";

import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://grew.or.kr"),
  title: {
    default: "그루Grew - Church Planting for Cities",
    template: "%s | 그루Grew",
  },
  description: "대한민국 도시에 그루와 함께하는 교회와 공동체",
  keywords: "교회, 그루, 도시, 교회개척, 공동체, 신앙",
  authors: [{ name: "그루Grew" }],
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
    siteName: "그루Grew",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-gray-900 focus:shadow"
        >
          본문 바로가기
        </a>
        <MotionProvider>
          <NavThemeProvider>
            <Navbar />
            <main
              id="main-content"
              tabIndex={-1}
              className="flex-1 focus:outline-none"
            >
              {children}
            </main>
            <Footer />
          </NavThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
