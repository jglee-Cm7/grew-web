import type { StaticImageData } from "next/image";
import columnHeader from "@/public/posts-page/column-top-bg.webp";
import researchHeader from "@/public/posts-page/research-top-bg.webp";

/**
 * 게시판 카테고리는 코드에 고정한다(메뉴를 CMS에서 읽지 않음).
 * 제목, 설명, 헤더 이미지는 Sanity의 category 문서를 쓰고,
 * 헤더 이미지가 없을 때만 아래 폴백을 쓴다.
 */
export const BOARD_CATEGORIES = {
  column: { fallbackHeader: columnHeader },
  research: { fallbackHeader: researchHeader },
} as const satisfies Record<string, { fallbackHeader: StaticImageData }>;

export type BoardCategorySlug = keyof typeof BOARD_CATEGORIES;

export const BOARD_CATEGORY_SLUGS = Object.keys(
  BOARD_CATEGORIES,
) as BoardCategorySlug[];

export function isBoardCategory(slug: string): slug is BoardCategorySlug {
  return Object.hasOwn(BOARD_CATEGORIES, slug);
}
