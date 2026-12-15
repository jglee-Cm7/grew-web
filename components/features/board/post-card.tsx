import Link from "next/link";
import { Clock } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { PostListItem } from "@/lib/sanity/types";
import { boardPostHref } from "./href";

interface PostCardProps {
  post: PostListItem;
  categorySlug: string;
}

export function PostCard({ post, categorySlug }: PostCardProps) {
  return (
    <article className="border-b border-gray-200 transition-colors hover:bg-gray-50">
      <Link
        href={boardPostHref(categorySlug, post.slug.current)}
        className="group block py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-strong"
      >
        <div className="flex items-start gap-2">
          {post.featured && (
            <span className="inline-flex shrink-0 items-center rounded-full bg-brand-strong px-2 py-0.5 text-xs font-medium text-white">
              중요
            </span>
          )}
          <h3 className="line-clamp-1 text-lg font-semibold text-gray-900 transition-colors group-hover:text-brand-strong">
            {post.title}
          </h3>
        </div>

        {post.excerpt && (
          <p className="mt-2 line-clamp-2 text-sm text-gray-600">
            {post.excerpt}
          </p>
        )}

        <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
          </div>
          {post.author && <span>작성자: {post.author}</span>}
        </div>
      </Link>
    </article>
  );
}
