import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";

interface PageHeaderProps {
  backgroundImage: StaticImageData | string;
  children: ReactNode;
  /** 본문에 이미 h1이 있는 페이지는 "p"로 내려 h1이 한 개만 남게 한다 */
  titleAs?: "h1" | "p";
}

export function PageHeader({
  backgroundImage,
  children,
  titleAs: Title = "h1",
}: PageHeaderProps) {
  return (
    <div className="relative h-[400px] w-full overflow-hidden">
      {/* 배경 이미지 (장식) */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center" }}
          preload
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-30" />
      {/* 투명 내비의 흰 글자가 밝은 사진 위에서도 4.5:1 이상이 되도록 상단 96px만 조금 더 어둡게 한다.
          모바일 내비에는 글자 메뉴가 없어(아이콘 3:1 충족) md 이상에서만 깐다. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 hidden h-24 bg-linear-to-b from-black/25 via-black/20 via-45% to-transparent md:block"
      />

      {/* Content container */}
      <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12">
        <Title className="relative z-10 w-full max-w-5xl animate-enter-down pt-30 text-center text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          {children}
        </Title>
      </div>
    </div>
  );
}
