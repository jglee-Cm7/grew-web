// 게시판 목록 진입 스켈레톤 (같은 목록 안의 페이지 이동/검색은 기존 목록을 흐리게 유지)
export default function Loading() {
  return (
    <div className="flex flex-1 flex-col" aria-busy="true">
      {/* 헤더 이미지 자리: 투명 내비의 흰 로고가 보이도록 어둡게 */}
      <div className="h-[400px] w-full bg-gray-800" />
      <section className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="sr-only" role="status">
          게시글을 불러오는 중입니다
        </p>
        <div className="mb-8 h-8 w-32 animate-pulse rounded bg-gray-200" />
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="border-b border-gray-200 py-6">
            <div className="h-5 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="mt-3 h-4 w-full animate-pulse rounded bg-gray-100" />
            <div className="mt-3 h-3 w-24 animate-pulse rounded bg-gray-100" />
          </div>
        ))}
      </section>
    </div>
  );
}
