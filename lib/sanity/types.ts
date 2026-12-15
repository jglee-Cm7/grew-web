import type { PortableTextBlock } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";

// 조회 결과 타입. sanity/schemaTypes의 스키마와 맞춘다.

export interface Slug {
  current: string;
}

export interface Category {
  _id: string;
  title: string;
  slug: Slug;
  description?: string;
  headerImage?: SanityImageSource;
}

/** 본문(blockContent)에 들어가는 이미지 블록 */
export interface PostImageBlock {
  _type: "image";
  _key: string;
  asset?: { _ref: string; _type: "reference" };
  /** 편집자가 지정한 자르기 비율 (0에서 1) */
  crop?: { top?: number; bottom?: number; left?: number; right?: number };
  hotspot?: { x: number; y: number; width: number; height: number };
  alt?: string;
  caption?: string;
}

/** 본문(blockContent): 텍스트 블록과 이미지 블록의 배열 */
export type PostContent = Array<PortableTextBlock | PostImageBlock>;

export interface PostListItem {
  _id: string;
  title: string;
  slug: Slug;
  excerpt?: string;
  publishedAt: string;
  author?: string;
  featured?: boolean;
}

/** 이전 / 다음 글 링크 */
export interface AdjacentPost {
  _id: string;
  title: string;
  slug: Slug;
}

export interface Post {
  _id: string;
  title: string;
  slug: Slug;
  category: Category;
  excerpt?: string;
  content?: PostContent;
  publishedAt: string;
  /** Sanity 문서의 마지막 수정 시각 (구조화 데이터 dateModified) */
  updatedAt?: string;
  author?: string;
  attachment?: {
    asset?: { url: string };
    description?: string;
  };
  featured?: boolean;
  /** 본문의 첫 이미지 (공유 미리보기용) */
  firstImage?: PostImageBlock;
  prev: AdjacentPost | null;
  next: AdjacentPost | null;
}
