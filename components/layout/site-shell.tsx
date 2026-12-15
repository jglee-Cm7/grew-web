import { Analytics } from "@vercel/analytics/next";
import { Footer } from "./footer";
import { Navbar } from "./nav-bar";
import { NavThemeProvider } from "./nav-theme";
import { MotionProvider } from "@/components/providers/motion-provider";

/**
 * 사이트 공통 껍데기: 본문 바로가기, 내비, 본문, 푸터.
 * 사이트 레이아웃과 없는 주소의 404(`app/not-found.tsx`)가 함께 쓴다.
 * Vercel Web Analytics도 여기서 넣어 Studio(`/studio`) 방문은 집계하지 않는다.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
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
      {/* 개발 모드에서는 집계하지 않는다. Vercel 대시보드에서 Web Analytics를 켜야 데이터가 쌓인다. */}
      <Analytics />
    </div>
  );
}
