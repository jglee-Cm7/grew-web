import type { Metadata } from "next";
import {
  NOT_FOUND_TITLE,
  NotFoundContent,
} from "@/components/layout/not-found-content";

/**
 * 사이트 안에서 `notFound()`로 끝난 화면(`/board/nope` 등)의 metadata.
 * 없는 주소의 404(`app/not-found.tsx`)와 같게 맞춘다.
 * - robots: 404 응답에는 Next가 `noindex`를 넣으므로 레이아웃의 "index, follow"만 지운다.
 *   여기서 noindex를 또 적으면 robots 태그가 두 개가 된다.
 * - canonical, og:url: 레이아웃의 "./"가 없는 주소로 풀리지 않게 지운다.
 */
export const metadata: Metadata = {
  title: NOT_FOUND_TITLE,
  robots: null,
  alternates: null,
  openGraph: null,
  description: null,
  twitter: null,
};

export default function NotFound() {
  return <NotFoundContent />;
}
