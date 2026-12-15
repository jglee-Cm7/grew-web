const formatters = {
  /** 2025. 01. 05. (게시글 목록 카드) */
  numeric: new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "Asia/Seoul",
  }),
  /** 2025년 1월 5일 (게시글 상세) */
  long: new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Seoul",
  }),
};

type DateFormatStyle = keyof typeof formatters;

/**
 * 날짜를 한국 시간 기준으로 표시한다.
 * - `"numeric"`(기본): `2025. 01. 05.` — `post-card.tsx`의 기존 형식
 * - `"long"`: `2025년 1월 5일` — 게시글 상세 페이지의 기존 형식
 */
export function formatDate(
  date: string | Date,
  style: DateFormatStyle = "numeric",
): string {
  return formatters[style].format(new Date(date));
}
