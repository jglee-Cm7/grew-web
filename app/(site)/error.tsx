"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ForceSolidNav } from "@/components/layout/nav-theme";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // 에러 로깅 (필요시 에러 리포팅 서비스에 전송)
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-gray-50 px-4 pt-16">
      <ForceSolidNav />
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold text-gray-300">500</h1>
        <h2 className="mb-4 text-2xl font-semibold text-gray-800">
          문제가 발생했습니다
        </h2>
        <p className="mb-8 text-gray-600">
          죄송합니다. 페이지를 불러오는 중 오류가 발생했습니다.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex min-h-11 items-center rounded-md bg-brand-strong px-6 text-white transition-colors hover:bg-brand-deep"
          >
            다시 시도
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-md border border-gray-300 px-6 text-gray-700 transition-colors hover:bg-gray-100"
          >
            홈으로
          </Link>
        </div>
      </div>
    </div>
  );
}
