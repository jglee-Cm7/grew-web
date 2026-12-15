import type { Metadata } from "next";
import {
  NOT_FOUND_TITLE,
  NotFoundContent,
} from "@/components/layout/not-found-content";

export const metadata: Metadata = {
  title: NOT_FOUND_TITLE,
  // 레이아웃의 "index, follow"가 404 화면에 함께 나가지 않게 한다.
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
