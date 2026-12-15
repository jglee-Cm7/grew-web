import type { StaticImageData } from "next/image";
import columnHeader from "@/public/posts-page/column-top-bg.webp";
import researchHeader from "@/public/posts-page/research-top-bg.webp";

/**
 * 게시판 카테고리는 코드에 고정한다(메뉴를 CMS에서 읽지 않음).
 * 제목, 설명, 헤더 이미지는 Sanity의 category 문서를 쓰고,
 * 헤더 이미지가 없을 때만 아래 폴백을 쓴다.
 * seoDescription은 검색 결과와 공유 미리보기의 설명이다. Sanity의 설명은 제목과 같은 짧은 문구라 쓰지 않는다.
 */
export const BOARD_CATEGORIES = {
  column: {
    fallbackHeader: columnHeader,
    seoDescription:
      "그루가 전하는 목회 칼럼입니다. 도시에서 교회를 개척하고 목회하는 현장의 고민과 생각을 나눕니다.",
  },
  research: {
    fallbackHeader: researchHeader,
    seoDescription:
      "교회 개척과 도시 선교에 관한 논문과 연구 자료를 모았습니다. 개척자와 목회자를 위한 자료를 내려받을 수 있습니다.",
  },
} as const satisfies Record<
  string,
  { fallbackHeader: StaticImageData; seoDescription: string }
>;

export type BoardCategorySlug = keyof typeof BOARD_CATEGORIES;

export const BOARD_CATEGORY_SLUGS = Object.keys(
  BOARD_CATEGORIES,
) as BoardCategorySlug[];

export function isBoardCategory(slug: string): slug is BoardCategorySlug {
  return Object.hasOwn(BOARD_CATEGORIES, slug);
}
