import Link from "next/link";
import { ForceSolidNav } from "./nav-theme";

export const NOT_FOUND_TITLE = "페이지를 찾을 수 없습니다";

/** 404 본문. 사이트 안의 `notFound()`와 없는 주소가 같은 화면을 쓴다. */
export function NotFoundContent() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 pt-16 text-center">
      <ForceSolidNav />
      <h1 className="mb-3 text-2xl font-semibold text-gray-800">
        {NOT_FOUND_TITLE}
      </h1>
      <p className="mb-8 text-gray-600">주소가 바뀌었거나 없는 페이지입니다.</p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-md bg-brand-strong px-6 text-white transition-colors hover:bg-brand-deep"
      >
        홈으로
      </Link>
    </div>
  );
}
