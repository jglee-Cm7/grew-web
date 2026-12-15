import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { KakaoMap } from "@/components/features/locations/kakao-map";

export const metadata: Metadata = {
  title: "교회 찾기",
  description: "그루와 함께하는 교회의 위치를 지도에서 확인하세요.",
};

export default function LocationsPage() {
  const locations = [
    {
      // 서울 서대문구 독립문로 56 감리교신학대학교 웨슬리채플관 (카카오맵 장소 13158388)
      title: "시광교회 서대문 캠퍼스",
      lat: 37.56778428189264,
      lng: 126.96262399511103,
    },
    {
      title: "시광교회 신촌 캠퍼스",
      lat: 37.5544148008909,
      lng: 126.934261335891,
    },
  ];

  return (
    <div>
      <PageHeader backgroundImage="/pageheaders/church-planting-bg.webp">
        교회 찾기
      </PageHeader>
      <section className="px-4 py-8 sm:px-6 md:px-8 lg:px-12">
        <div className="mx-auto flex w-full flex-col gap-6 py-12 sm:gap-8 sm:py-16 md:py-20">
          <p className="text-center text-base font-semibold text-gray-800 md:text-lg">
            지도
          </p>
          <KakaoMap markers={locations} />
        </div>
      </section>
    </div>
  );
}
