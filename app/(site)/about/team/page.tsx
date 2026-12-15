import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { StaffCard, type StaffMember } from "@/components/ui/staff-card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";

export const metadata: Metadata = {
  title: "섬기는 사람들",
  description:
    "그루를 섬기는 사람들을 소개합니다. 대표 이정규 목사(시광교회)와 자문위원 고상섭 목사(고신교회 담임, CTCKorea 이사), 임형규 목사(라이트하우스 서울숲 담임)가 함께합니다.",
};

export default function AboutTeamPage() {
  const staffMembers: StaffMember[] = [
    {
      id: "1",
      name: "이정규 목사",
      affiliations: ["시광교회"],
      imageSrc: "/about-page/pastor-lee.webp",
      badgeText: "대표",
    },
    {
      id: "2",
      name: "고상섭 목사",
      affiliations: ["고신교회 담임", "CTCKorea 이사 / 옥한흠 은보 포럼 이사"],
      imageSrc: "/about-page/pastor-go.webp",
      badgeText: "자문위원",
    },
    {
      id: "3",
      name: "임형규 목사",
      affiliations: ["라이트하우스 서울숲 담임", "한동신학대학원 졸업 (M.Div)"],
      imageSrc: "/about-page/pastor-lim.webp",
      badgeText: "자문위원",
    },
  ];
  return (
    <div>
      <PageHeader backgroundImage="/pageheaders/about-team-bg.webp">
        섬기는 사람들
      </PageHeader>
      <section className="mt-20 mb-40 bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <FadeIn delay="short">
            <h2 className="mb-8 text-3xl font-bold">자문단</h2>
          </FadeIn>
          <StaggerContainer>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {staffMembers.map((member) => (
                <StaggerItem key={member.id}>
                  <StaffCard member={member} />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
}
