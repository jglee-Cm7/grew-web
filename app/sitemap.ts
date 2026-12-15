import type { MetadataRoute } from "next";
import { client } from "@/lib/sanity/client";
import { navItems, siteConfig } from "@/lib/site";

// 새 게시글이 빌드 없이도 반영되도록 1시간마다 다시 만든다.
export const revalidate = 3600;

type SitemapPost = {
  slug: string;
  category: string;
  updatedAt: string;
};

const POSTS_QUERY = `*[_type == "post" && defined(slug.current) && defined(category->slug.current)] {
  "slug": slug.current,
  "category": category->slug.current,
  "updatedAt": coalesce(_updatedAt, publishedAt)
}`;

const CATEGORIES_QUERY = `*[_type == "category" && defined(slug.current)].slug.current`;

/** 내비 메뉴에 있는 내부 경로 + 홈, 후원 */
function getStaticPaths(): string[] {
  const navPaths = navItems
    .flatMap((item) => (item.children ? item.children : [item]))
    .map((link) => link.href)
    .filter((href) => href.startsWith("/"));
  return Array.from(new Set(["/", ...navPaths, "/give"]));
}

const toUrl = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = getStaticPaths().map((path) => ({
    url: toUrl(path),
  }));

  try {
    const [categories, posts] = await Promise.all([
      client.fetch<string[]>(CATEGORIES_QUERY),
      client.fetch<SitemapPost[]>(POSTS_QUERY),
    ]);

    const knownUrls = new Set(staticEntries.map((entry) => entry.url));
    const categoryEntries: MetadataRoute.Sitemap = categories
      .map((slug) => toUrl(`/board/${encodeURIComponent(slug)}`))
      .filter((url) => !knownUrls.has(url))
      .map((url) => ({ url }));

    const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
      url: toUrl(
        `/board/${encodeURIComponent(post.category)}/${encodeURIComponent(post.slug)}`,
      ),
      lastModified: post.updatedAt,
    }));

    return [...staticEntries, ...categoryEntries, ...postEntries];
  } catch (error) {
    // Sanity 설정 누락이나 네트워크 오류 시에도 정적 경로는 제공한다.
    console.error("[sitemap] Sanity 조회 실패, 정적 경로만 반환합니다.", error);
    return staticEntries;
  }
}
