import type { Metadata } from "next";
import Link from "next/link";
import { ForceSolidNav } from "@/components/layout/nav-theme";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  // 레이아웃의 "index, follow"가 404 화면에 함께 나가지 않게 한다.
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 pt-16 text-center">
      <ForceSolidNav />
      <h1 className="mb-3 text-2xl font-semibold text-gray-800">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mb-8 text-gray-600">주소가 바뀌었거나 없는 페이지입니다.</p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-md bg-green-600 px-6 text-white transition-colors hover:bg-green-700"
      >
        홈으로
      </Link>
    </div>
  );
}
