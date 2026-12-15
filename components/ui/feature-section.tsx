import Image from "next/image";
import { ReactNode } from "react";
import { FadeIn } from "@/components/ui/motion";

interface SubSection {
  title: string;
  content: string | ReactNode;
}

interface FeatureSectionProps {
  imageUrl: string;
  /** 이미지 설명. 장식 이미지면 빈 문자열 */
  imageAlt: string;
  /** 이미지를 오른쪽에 둔다 (기본: 왼쪽) */
  imageOnRight?: boolean;
  /** 라벨 배지 문구. 없으면 배지를 그리지 않는다. */
  labelText?: string;
  /** 제목. 없으면 제목을 그리지 않는다. */
  headingText?: string;
  bodyText?: string | ReactNode;
  subSections?: SubSection[];
  className?: string;
}

const TEXT_COLOR = "#231916";
const LABEL_COLOR = "#27AF58";

/** 이미지와 글을 좌우로 나란히 보여 주는 섹션 */
export function FeatureSection({
  imageUrl,
  imageAlt,
  imageOnRight = false,
  labelText,
  headingText,
  bodyText,
  subSections = [],
  className = "",
}: FeatureSectionProps) {
  return (
    <section
      className={`w-full py-12 ${className}`}
      style={{ backgroundColor: "white", color: TEXT_COLOR }}
    >
      <div className="container mx-auto max-w-screen-xl px-4">
        <div
          className={`flex flex-col ${
            imageOnRight ? "md:flex-row-reverse" : "md:flex-row"
          } items-center gap-8 md:gap-16`}
        >
          {/* Image Container */}
          <div className="w-full md:w-1/2">
            <FadeIn>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={imageUrl}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </FadeIn>
          </div>
          {/* Content Container */}
          <div className="flex w-full flex-col md:w-1/2">
            <FadeIn>
              {labelText && (
                <div
                  className="mb-4 inline-block self-start rounded-full px-4 py-2 text-sm font-medium"
                  style={{
                    color: LABEL_COLOR,
                    border: `1px solid ${LABEL_COLOR}`,
                  }}
                >
                  {labelText}
                </div>
              )}
              {headingText && (
                <h2 className="mb-6 text-3xl font-bold md:text-4xl">
                  {headingText}
                </h2>
              )}

              {/* Main body text */}
              {bodyText && (
                <div className="mb-6 text-base leading-relaxed md:text-lg">
                  {typeof bodyText === "string" ? <p>{bodyText}</p> : bodyText}
                </div>
              )}

              {/* Subsections */}
              {subSections.length > 0 && (
                <div className="mt-2 space-y-5">
                  {subSections.map((subsection) => (
                    <div key={subsection.title} className="mb-4">
                      <h3 className="mb-2 text-xl font-bold">
                        {subsection.title}
                      </h3>
                      <div className="text-base leading-relaxed md:text-lg">
                        {typeof subsection.content === "string" ? (
                          <p>{subsection.content}</p>
                        ) : (
                          subsection.content
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
