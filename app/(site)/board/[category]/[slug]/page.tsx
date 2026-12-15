import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  PortableText,
  type PortableTextComponents,
  type PortableTextTypeComponentProps,
} from "next-sanity";
import {
  Calendar,
  User,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { JsonLd, organizationRef } from "@/components/seo/json-ld";
import {
  BOARD_CATEGORIES,
  BOARD_CATEGORY_SLUGS,
  isBoardCategory,
} from "@/components/features/board/categories";
import { boardPostHref } from "@/components/features/board/href";
import { BackToListLink } from "@/components/features/board/list-state";
import { formatDate } from "@/lib/format";
import { urlFor } from "@/lib/sanity/client";
import { siteConfig } from "@/lib/site";
import { getPostBySlug, getPostParams } from "@/lib/sanity/queries";
import type { PostImageBlock } from "@/lib/sanity/types";

// Sanity에서 고친 글이 재배포 없이 최대 60초 안에 반영된다 (목록 페이지와 같은 값).
export const revalidate = 60;

interface PostPageProps {
  params: Promise<{ category: string; slug: string }>;
}

/**
 * Sanity 이미지 참조 `image-<id>-<w>x<h>-<ext>`에서 크기를 읽는다.
 * 편집자가 자르기(crop)를 했으면 잘린 비율로 계산해 자리와 실제 이미지 비율을 맞춘다.
 */
function imageDimensions(
  image: PostImageBlock,
): { width: number; height: number } | null {
  const match = /-(\d+)x(\d+)-[a-z0-9]+$/i.exec(image.asset?._ref ?? "");
  if (!match) return null;
  const { top = 0, bottom = 0, left = 0, right = 0 } = image.crop ?? {};
  const width = Math.round(Number(match[1]) * (1 - left - right));
  const height = Math.round(Number(match[2]) * (1 - top - bottom));
  return width > 0 && height > 0 ? { width, height } : null;
}

function PostImage({ value }: PortableTextTypeComponentProps<PostImageBlock>) {
  if (!value.asset?._ref) return null;
  // 크기를 못 읽으면 기존과 같은 정사각형 자리로 둔다.
  const { width, height } = imageDimensions(value) ?? {
    width: 800,
    height: 800,
  };

  return (
    // not-prose: typography의 figure/img 여백 규칙 대신 아래 클래스(my-8, mt-2)를 그대로 쓴다.
    <figure className="not-prose my-8">
      <Image
        src={urlFor(value).width(1600).fit("max").url()}
        alt={value.alt || ""}
        width={width}
        height={height}
        sizes="(max-width: 896px) 100vw, 832px"
        className="h-auto w-full rounded-lg"
      />
      {value.caption && (
        <figcaption className="mt-2 text-center text-sm text-gray-500">
          {value.caption}
        </figcaption>
      )}
    </figure>
  );
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: PostImage,
  },
};

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const post = isBoardCategory(categorySlug)
    ? await getPostBySlug(categorySlug, slug)
    : null;

  if (!post) {
    // 404 화면의 제목과 noindex가 그대로 쓰이도록 여기서도 notFound로 끝낸다.
    notFound();
  }

  const title = `${post.title} - ${post.category.title}`;
  const description = post.excerpt || post.title;
  const ogImageSource = post.firstImage ?? post.category.headerImage;
  const images = ogImageSource
    ? [
        {
          url: urlFor(ogImageSource).width(1200).height(630).fit("crop").url(),
          width: 1200,
          height: 630,
          alt: post.firstImage?.alt || post.title,
        },
      ]
    : undefined;

  return {
    title,
    description,
    // 레이아웃의 openGraph를 통째로 대체하므로 siteName, locale도 다시 적는다.
    openGraph: {
      type: "article",
      title,
      description,
      url: boardPostHref(categorySlug, post.slug.current),
      siteName: siteConfig.name,
      locale: "ko_KR",
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author] : undefined,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images?.map((image) => image.url),
    },
  };
}

// 빌드 시 현재 글을 미리 만들고, 이후 새 글은 첫 요청 때 만들어 60초 단위로 갱신한다.
export async function generateStaticParams() {
  return getPostParams(BOARD_CATEGORY_SLUGS);
}

export default async function PostPage({ params }: PostPageProps) {
  const { category: categorySlug, slug } = await params;
  if (!isBoardCategory(categorySlug)) {
    notFound();
  }

  const post = await getPostBySlug(categorySlug, slug);
  if (!post) {
    notFound();
  }

  const { category, prev, next } = post;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt || undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: post.author
      ? { "@type": "Person", name: post.author }
      : organizationRef,
    publisher: organizationRef,
    image: post.firstImage
      ? urlFor(post.firstImage).width(1200).url()
      : undefined,
    mainEntityOfPage: `${siteConfig.url}${boardPostHref(categorySlug, post.slug.current)}`,
    articleSection: category.title,
    inLanguage: "ko-KR",
  };

  // 헤더 배경: CMS 이미지가 없으면 카테고리별 기본 이미지
  const headerImage = category.headerImage
    ? urlFor(category.headerImage).width(1920).url()
    : BOARD_CATEGORIES[categorySlug].fallbackHeader;

  return (
    <div>
      <PageHeader backgroundImage={headerImage} titleAs="p">
        {category.title}
      </PageHeader>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <JsonLd data={articleJsonLd} />
        {/* 목록으로 돌아가기 (마지막으로 본 페이지/검색 상태 유지) */}
        <BackToListLink categorySlug={categorySlug} />

        {/* 게시글 헤더 */}
        <header className="mb-8 border-b border-gray-200 pb-6">
          {post.featured && (
            <span className="mb-2 inline-block rounded-full bg-brand-strong px-3 py-1 text-xs font-medium text-white">
              중요
            </span>
          )}
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt, "long")}
              </time>
            </div>
            {post.author && (
              <div className="flex items-center gap-1">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
            )}
          </div>
        </header>

        {/* 본문 */}
        {post.content && (
          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-brand-strong prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg">
            <PortableText
              value={post.content}
              components={portableTextComponents}
            />
          </div>
        )}

        {/* 첨부파일 */}
        {post.attachment?.asset?.url && (
          <div className="mt-8 rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h3 className="mb-2 text-sm font-medium text-gray-700">첨부파일</h3>
            <a
              href={post.attachment.asset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hit-area inline-flex items-center gap-2 text-sm text-brand-strong [--hit-h:40px] hover:underline"
            >
              <Download className="h-4 w-4" />
              {post.attachment.description || "파일 다운로드"}
              <span className="sr-only">(새 창)</span>
            </a>
          </div>
        )}

        {/* 이전/다음 게시글 네비게이션 */}
        <nav className="mt-12 grid grid-cols-1 gap-4 border-t border-gray-200 pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              href={boardPostHref(categorySlug, prev.slug.current)}
              className="group flex items-center gap-2 rounded-lg border border-gray-200 p-4 transition-colors hover:border-brand/50 hover:bg-brand/5"
            >
              <ChevronLeft className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-brand-deep" />
              <div className="min-w-0">
                <span className="text-xs text-gray-500">이전 글</span>
                <p className="truncate text-sm font-medium text-gray-900 group-hover:text-brand-deep">
                  {prev.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={boardPostHref(categorySlug, next.slug.current)}
              className="group flex items-center justify-end gap-2 rounded-lg border border-gray-200 p-4 text-right transition-colors hover:border-brand/50 hover:bg-brand/5"
            >
              <div className="min-w-0">
                <span className="text-xs text-gray-500">다음 글</span>
                <p className="truncate text-sm font-medium text-gray-900 group-hover:text-brand-deep">
                  {next.title}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 shrink-0 text-gray-400 group-hover:text-brand-deep" />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </article>
    </div>
  );
}
