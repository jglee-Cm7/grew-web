/**
 * 유일한 루트 레이아웃. `<html>`과 `<body>`만 렌더한다.
 *
 * 사이트 스타일(globals.css, Tailwind preflight)과 metadata는 여기서 불러오지 않는다.
 * 여기서 불러오면 Sanity Studio(`/studio`)에도 적용되어 Studio 화면이 깨진다.
 * 사이트는 `app/(site)/layout.tsx`, 없는 주소의 404는 `app/not-found.tsx`가 각자 불러온다.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      {/* Studio에는 preflight가 없으므로 기본 여백을 여기서 없앤다 (사이트는 preflight와 같은 값) */}
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
