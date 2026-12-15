import type { Metadata } from "next";
import {
  metadata as studioMetadata,
  viewport as studioViewport,
} from "next-sanity/studio";

// next-sanity 기본값: robots "noindex", referrer "same-origin"
export const metadata: Metadata = {
  ...studioMetadata,
  title: "그루 Grew 관리자",
  description: "Sanity Studio - 그루 콘텐츠 관리",
};

export const viewport = studioViewport;

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
