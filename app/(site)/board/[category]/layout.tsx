import { notFound } from "next/navigation";
import { isBoardCategory } from "@/components/features/board/categories";

/**
 * 없는 카테고리는 여기서 404로 끝낸다.
 * loading.tsx(스트리밍) 안쪽의 page에서 notFound()를 부르면 응답이 이미 시작된 뒤라
 * 상태 코드가 200으로 나가므로, 로딩 경계 바깥인 layout에서 검사한다.
 * 같은 이유로 목록의 loading.tsx는 (list) 그룹 안에 두어 게시글 상세에는 걸리지 않게 한다.
 */
export default async function BoardCategoryLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isBoardCategory(category)) {
    notFound();
  }
  return children;
}
