import Link from "next/link";
import { PostCard } from "./post-card";
import type { PostListItem } from "@/lib/sanity/types";

interface PostListProps {
  posts: PostListItem[];
  categorySlug: string;
  total: number;
  /** 현재 검색어 (없으면 전체 목록) */
  query?: string;
}

export function PostList({ posts, categorySlug, total, query }: PostListProps) {
  // 페이지 이동/검색 대기 중(목록 section 안에 data-pending이 생기면) 목록을 흐리게
  const pendingDim =
    "transition-opacity duration-200 group-has-[[data-pending]]/board:opacity-50";

  if (posts.length === 0) {
    return (
      <div className={`py-16 text-center ${pendingDim}`}>
        {query ? (
          <>
            <p className="text-gray-500">
              ‘{query}’에 대한 검색 결과가 없습니다.
            </p>
            <Link
              href={`/board/${categorySlug}`}
              className="mt-4 inline-flex min-h-11 items-center px-3 text-sm text-brand-strong hover:underline"
            >
              전체 글 보기
            </Link>
          </>
        ) : (
          <p className="text-gray-500">게시글이 없습니다.</p>
        )}
      </div>
    );
  }

  return (
    <div className={pendingDim}>
      <div className="flex items-center justify-between border-b border-gray-300 pb-4">
        <p className="text-sm text-gray-600">
          {query && <>‘{query}’ 검색 결과 </>}총{" "}
          <span className="font-semibold text-brand-strong">{total}</span>건
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} categorySlug={categorySlug} />
        ))}
      </div>
    </div>
  );
}
