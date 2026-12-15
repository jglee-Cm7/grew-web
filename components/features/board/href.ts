import type { Route } from "next";

// 동적 경로는 typedRoutes가 검사하지 못해 `as Route`로 표시한다.

/** 게시판 목록 URL. 1페이지는 page를 생략한다. (클라이언트 컴포넌트에서도 사용) */
export function boardListHref(
  categorySlug: string,
  { page = 1, q }: { page?: number; q?: string } = {},
): Route {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return `/board/${categorySlug}${qs ? `?${qs}` : ""}` as Route;
}

export function boardPostHref(categorySlug: string, postSlug: string): Route {
  return `/board/${categorySlug}/${encodeURIComponent(postSlug)}` as Route;
}

/** 검색어 최대 길이 (입력칸 maxLength와 서버 보정에 같이 씀) */
export const SEARCH_MAX_LENGTH = 100;
