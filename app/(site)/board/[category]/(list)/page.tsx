import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import {
  BOARD_CATEGORIES,
  isBoardCategory,
} from "@/components/features/board/categories";
import {
  SEARCH_MAX_LENGTH,
  boardListHref,
} from "@/components/features/board/href";
import { ListStateSync } from "@/components/features/board/list-state";
import { Pagination } from "@/components/features/board/pagination";
import { PostList } from "@/components/features/board/post-list";
import { SearchBar } from "@/components/features/board/search-bar";
import { urlFor } from "@/lib/sanity/client";
import { getCategoryBySlug, getPostsByCategory } from "@/lib/sanity/queries";

// Sanity에서 고친 내용이 최대 60초 안에 반영된다 (lib/sanity/queries.ts의 fetch 재검증과 같은 값).
// searchParams를 읽으므로 이 페이지는 요청마다 렌더되고, Sanity 응답만 60초 캐시된다.
export const revalidate = 60;

const PAGE_SIZE = 5;

type SearchParamValue = string | string[] | undefined;

interface BoardPageProps {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: SearchParamValue; q?: SearchParamValue }>;
}

const first = (value: SearchParamValue) =>
  Array.isArray(value) ? value[0] : value;

/** `?page=abc`, `?page=0`, `?page=-1`, `?page=1.5` 등은 1페이지로 */
function parsePage(value: SearchParamValue): number {
  const raw = first(value);
  if (!raw || !/^\d+$/.test(raw)) return 1;
  const page = Number(raw);
  return Number.isSafeInteger(page) && page >= 1 ? page : 1;
}

function parseQuery(value: SearchParamValue): string | undefined {
  const q = first(value)?.trim().slice(0, SEARCH_MAX_LENGTH);
  return q || undefined;
}

export async function generateMetadata({
  params,
  searchParams,
}: BoardPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = isBoardCategory(categorySlug)
    ? await getCategoryBySlug(categorySlug)
    : null;

  if (!category || !isBoardCategory(categorySlug)) {
    // 404 화면의 제목과 noindex가 그대로 쓰이도록 여기서도 notFound로 끝낸다.
    notFound();
  }

  const { page: pageParam, q: queryParam } = await searchParams;
  const page = parsePage(pageParam);
  const description = BOARD_CATEGORIES[categorySlug].seoDescription;

  // 검색 결과는 색인하지 않고 링크만 따라가게 한다. canonical은 목록 첫 페이지.
  if (parseQuery(queryParam)) {
    return {
      title: `${category.title} 검색`,
      description,
      robots: { index: false, follow: true },
      alternates: { canonical: boardListHref(categorySlug) },
    };
  }

  // 2페이지부터는 자기 주소(?page=N)를 canonical로 둔다. 첫 페이지로 합치면 뒤 페이지 글이 덜 발견된다.
  return {
    title: page > 1 ? `${category.title} ${page}페이지` : category.title,
    description,
    alternates: { canonical: boardListHref(categorySlug, { page }) },
  };
}

export default async function BoardPage({
  params,
  searchParams,
}: BoardPageProps) {
  const { category: categorySlug } = await params;
  if (!isBoardCategory(categorySlug)) {
    notFound();
  }

  const { page: pageParam, q: queryParam } = await searchParams;
  const searchQuery = parseQuery(queryParam);

  const [category, { posts, total, page, totalPages }] = await Promise.all([
    getCategoryBySlug(categorySlug),
    getPostsByCategory(
      categorySlug,
      parsePage(pageParam),
      PAGE_SIZE,
      searchQuery,
    ),
  ]);

  if (!category) {
    notFound();
  }

  // 헤더 배경: CMS 이미지가 없으면 카테고리별 기본 이미지
  const headerImage = category.headerImage
    ? urlFor(category.headerImage).width(1920).url()
    : BOARD_CATEGORIES[categorySlug].fallbackHeader;

  return (
    <div className="flex flex-1 flex-col">
      <PageHeader backgroundImage={headerImage} titleAs="p">
        {category.title}
      </PageHeader>

      <section className="group/board mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-12 sm:px-6 lg:px-8">
        {/* 제목 및 검색 영역 */}
        <div
          id="board-list"
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <h1 className="text-2xl font-bold text-gray-900">{category.title}</h1>

          <SearchBar
            currentCategorySlug={categorySlug}
            defaultQuery={searchQuery}
          />
        </div>
        <ListStateSync
          targetId="board-list"
          categorySlug={categorySlug}
          listHref={boardListHref(categorySlug, { page, q: searchQuery })}
        />

        {/* 게시글 목록 */}
        <PostList
          posts={posts}
          categorySlug={categorySlug}
          total={total}
          query={searchQuery}
        />

        {/* 페이지네이션 (2페이지 이상일 때만) */}
        {totalPages > 1 && (
          <div className="mt-auto pt-8">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              categorySlug={categorySlug}
              query={searchQuery}
            />
          </div>
        )}
      </section>
    </div>
  );
}
