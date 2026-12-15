import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Top section with logo and description */}
        <FadeIn>
          <div className="mb-16 flex flex-row flex-wrap items-center gap-5 sm:gap-8 md:flex-nowrap">
            <div className="flex justify-end md:w-1/3">
              <div className="relative size-24 sm:size-34 md:size-44">
                <Image
                  src={"/logo/logo-image-black.svg"}
                  alt="그루 로고"
                  fill
                  sizes="(min-width: 768px) 176px, (min-width: 640px) 136px, 96px"
                  className="object-contain"
                />
              </div>
            </div>
            <div className="min-w-0 grow basis-28 md:w-2/3 md:grow-0 md:basis-auto">
              <h2 className="mb-2 text-2xl sm:mb-3 sm:text-3xl">
                <span className="font-bold text-brand-strong">그루</span>{" "}
                <span className="font-medium text-[#231916]">란?</span>
              </h2>
              <p className="text-base leading-relaxed text-[#646464] sm:text-lg">
                그루(Grew)는 대한민국의 도시에서 새로운 교회를 개척하고{" "}
                <br className="hidden md:block" />
                분립하는 일을 지원하는 기관입니다.
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Three card section
            아이콘은 표시 폭(120px)의 3배 이상으로 만든 WebP라 최적화를 거치지 않고 그대로 내보낸다. */}
        <StaggerContainer className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {/* Vision Card */}
          <StaggerItem>
            <div className="flex h-full flex-col justify-between rounded-lg bg-gray-50 p-6 py-8 text-center shadow-sm md:py-10 lg:py-14">
              <div className="mb-6 flex justify-center">
                <Image
                  src="/mainpage/img-main-01.webp"
                  alt=""
                  width={120}
                  height={120}
                  unoptimized
                />
              </div>
              <h3 className="mb-3 text-xl font-bold">우리의 비전</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                교회 개척을 통해
                <br />
                도시의 방황하는 사람들에게
                <br />
                복음을 전합니다
              </p>
            </div>
          </StaggerItem>

          {/* Ministry Card */}
          <StaggerItem>
            <div className="flex h-full flex-col justify-between rounded-lg bg-gray-50 p-6 py-8 text-center shadow-sm md:py-10 lg:py-14">
              <div className="mb-6 flex justify-center">
                <Image
                  src="/mainpage/img-main-02.webp"
                  alt=""
                  width={120}
                  height={120}
                  unoptimized
                />
              </div>
              <h3 className="mb-3 text-xl font-bold">우리의 사역</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                새로운 교회를 세우는
                <br />
                개척자들을 지원하고, 교육하며,
                <br />
                개척 프로세스를 연구합니다
              </p>
            </div>
          </StaggerItem>

          {/* Community Card */}
          <StaggerItem>
            <div className="flex h-full flex-col justify-between rounded-lg bg-gray-50 p-6 py-8 text-center shadow-sm md:py-10 lg:py-14">
              <div className="mb-6 flex justify-center">
                <Image
                  src="/mainpage/img-main-03.webp"
                  alt=""
                  width={120}
                  height={120}
                  unoptimized
                />
              </div>
              <h3 className="mb-3 text-xl font-bold">우리의 소망</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                도시를 사랑하고,
                <br />
                도시에서 복음을 전하는
                <br />
                개척자들을 후원합니다
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
