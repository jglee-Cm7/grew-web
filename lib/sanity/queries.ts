import { cache } from "react";
import type { QueryParams } from "next-sanity";
import { client } from "./client";
import type { Category, Post, PostListItem } from "./types";

/**
 * Sanity에서 고친 내용이 반영되는 최대 시간(초).
 * 페이지의 `export const revalidate = 60`과 같은 값으로 맞춘다.
 * (route segment config는 정적 분석 대상이라 이 상수를 import해 쓸 수 없다.)
 */
const REVALIDATE_SECONDS = 60;

function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  return client.fetch<T>(query, params, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
}

const POST_LIST_FIELDS = `
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  author,
  featured
`;

/** CMS 입력에 섞여 들어온 제어 문자(예: 백스페이스 \u0008)를 지운다. */
function cleanText(text: string): string {
  return text.replace(/[\u0000-\u001f\u007f]/g, "").trim();
}

function cleanCategory<T extends Category | null>(category: T): T {
  return category && { ...category, title: cleanText(category.title) };
}

/** 슬러그로 카테고리 조회 (generateMetadata와 페이지가 같은 요청을 공유) */
export const getCategoryBySlug = cache(
  async (slug: string): Promise<Category | null> => {
    const category = await sanityFetch<Category | null>(
      `*[_type == "category" && slug.current == $slug][0] {
        _id,
        title,
        slug,
        description,
        headerImage
      }`,
      { slug },
    );
    return cleanCategory(category);
  },
);

export interface BoardPage {
  posts: PostListItem[];
  total: number;
  /** 실제로 보여 주는 페이지 (1 이상, totalPages 이하로 보정됨) */
  page: number;
  totalPages: number;
}

async function fetchPostPage(
  categorySlug: string,
  page: number,
  pageSize: number,
  searchQuery: string | undefined,
): Promise<{ posts: PostListItem[]; total: number }> {
  // 검색어는 GROQ 문자열에 넣지 않고 $q 파라미터로만 전달한다.
  const searchFilter = searchQuery
    ? "&& (title match $q || excerpt match $q)"
    : "";
  const filter = `_type == "post" && category->slug.current == $categorySlug ${searchFilter}`;
  const start = (page - 1) * pageSize;

  const params: QueryParams = {
    categorySlug,
    start,
    end: start + pageSize,
  };
  if (searchQuery) params.q = `*${searchQuery}*`;

  // 목록과 전체 개수를 한 번의 요청으로 받는다.
  return sanityFetch<{ posts: PostListItem[]; total: number }>(
    `{
      "posts": *[${filter}] | order(featured desc, publishedAt desc) [$start...$end] {
        ${POST_LIST_FIELDS}
      },
      "total": count(*[${filter}])
    }`,
    params,
  );
}

/**
 * 카테고리별 게시글 목록(페이지네이션).
 * 요청한 페이지가 마지막 페이지를 넘으면 마지막 페이지를 돌려준다.
 */
export async function getPostsByCategory(
  categorySlug: string,
  requestedPage: number,
  pageSize: number,
  searchQuery?: string,
): Promise<BoardPage> {
  const page = Math.max(1, Math.floor(requestedPage) || 1);
  let result = await fetchPostPage(categorySlug, page, pageSize, searchQuery);
  const totalPages = Math.ceil(result.total / pageSize);

  if (page > totalPages) {
    // 결과가 0건이면 1페이지(빈 목록), 아니면 마지막 페이지를 다시 받는다.
    if (totalPages === 0) return { ...result, page: 1, totalPages };
    result = await fetchPostPage(
      categorySlug,
      totalPages,
      pageSize,
      searchQuery,
    );
    return { ...result, page: totalPages, totalPages };
  }

  return { ...result, page, totalPages };
}

/** 게시글 상세 + 카테고리 + 이전/다음 글을 한 번에 조회 */
export const getPostBySlug = cache(
  async (categorySlug: string, postSlug: string): Promise<Post | null> => {
    const post = await sanityFetch<Post | null>(
      `*[_type == "post" && slug.current == $postSlug && category->slug.current == $categorySlug][0] {
        _id,
        title,
        slug,
        "category": category->{
          _id,
          title,
          slug,
          description,
          headerImage
        },
        excerpt,
        content,
        publishedAt,
        "updatedAt": _updatedAt,
        author,
        attachment {
          asset->{ url },
          description
        },
        featured,
        "firstImage": content[_type == "image" && defined(asset)][0],
        "prev": *[_type == "post" && category._ref == ^.category._ref && publishedAt < ^.publishedAt] | order(publishedAt desc) [0] {
          _id,
          title,
          slug
        },
        "next": *[_type == "post" && category._ref == ^.category._ref && publishedAt > ^.publishedAt] | order(publishedAt asc) [0] {
          _id,
          title,
          slug
        }
      }`,
      { categorySlug, postSlug },
    );
    return post && { ...post, category: cleanCategory(post.category) };
  },
);

/** generateStaticParams용: 지정한 카테고리의 모든 게시글 경로 */
export async function getPostParams(
  categorySlugs: readonly string[],
): Promise<{ category: string; slug: string }[]> {
  return sanityFetch<{ category: string; slug: string }[]>(
    `*[_type == "post" && defined(slug.current) && category->slug.current in $categorySlugs] {
      "category": category->slug.current,
      "slug": slug.current
    }`,
    { categorySlugs: [...categorySlugs] },
  );
}
