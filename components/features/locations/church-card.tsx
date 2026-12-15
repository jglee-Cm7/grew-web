import { ArrowUpRight } from "lucide-react";
import {
  type Church,
  campusTitle,
  kakaoDirectionsUrl,
} from "@/components/features/locations/churches";

const NEW_WINDOW = <span className="sr-only"> (새 창에서 열림)</span>;

/** 교회 하나: 캠퍼스별 주소와 길찾기, 아래에 홈페이지 링크 */
export function ChurchCard({ church }: { church: Church }) {
  return (
    <article className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-bold text-gray-900">{church.name}</h2>

      <ul className="flex flex-col gap-3">
        {church.campuses.map((campus) => {
          const title = campusTitle(church, campus);
          return (
            <li key={title} className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                {campus.name && (
                  <p className="font-semibold text-gray-900">{campus.name}</p>
                )}
                <p className="text-sm text-gray-600">{campus.address}</p>
              </div>
              <a
                href={kakaoDirectionsUrl(title, campus.lat, campus.lng)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} 카카오맵 길찾기 (새 창에서 열림)`}
                // 글자는 작아도 누르는 영역은 44px을 확보한다.
                className="-my-2.5 inline-flex min-h-11 shrink-0 items-center text-sm font-medium text-brand-deep underline underline-offset-4 hover:text-brand-strong"
              >
                길찾기
              </a>
            </li>
          );
        })}
      </ul>

      <a
        href={church.homepage}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 items-center gap-1 self-start rounded-full border border-brand-strong px-4 text-sm font-semibold text-brand-deep transition-colors duration-150 ease-out-strong hover:bg-brand-strong hover:text-white"
      >
        {church.name} 홈페이지
        <ArrowUpRight className="size-4" aria-hidden="true" />
        {NEW_WINDOW}
      </a>
    </article>
  );
}
