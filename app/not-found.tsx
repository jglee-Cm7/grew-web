import type { Metadata } from "next";
import {
  NOT_FOUND_TITLE,
  NotFoundContent,
} from "@/components/layout/not-found-content";
import { SiteShell } from "@/components/layout/site-shell";
import { siteConfig } from "@/lib/site";

import "./globals.css";

/**
 * 어떤 라우트에도 맞지 않는 주소의 404.
 * 사이트 레이아웃 밖에서 렌더되므로 껍데기와 스타일을 직접 불러와 `/board/nope`와 같은 화면을 만든다.
 * robots는 적지 않는다. 404 응답에는 Next가 `noindex`를 넣는다.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { absolute: `${NOT_FOUND_TITLE} | ${siteConfig.name}` },
  icons: { icon: "/favicon.svg" },
};

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
