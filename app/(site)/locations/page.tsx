import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ChurchCard } from "@/components/features/locations/church-card";
import {
  churchMarkers,
  churches,
} from "@/components/features/locations/churches";
import { KakaoMap } from "@/components/features/locations/kakao-map";

export const metadata: Metadata = {
  title: "교회 찾기",
  description: "그루와 함께하는 교회의 위치를 지도에서 확인하세요.",
};

export default function LocationsPage() {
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
          <KakaoMap markers={churchMarkers} />
          {/* 모바일은 한 줄에 하나, 768px부터 두 개씩 */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {churches.map((church) => (
              <ChurchCard key={church.name} church={church} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
