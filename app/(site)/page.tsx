import type { Metadata } from "next";
import { AboutSection } from "@/components/features/main/about-section";
import { GiveSection } from "@/components/features/main/give-section";
import { HeroSection } from "@/components/features/main/hero-section";
import { LocationSection } from "@/components/features/main/location-section";

export const metadata: Metadata = {
  description:
    "그루(Grew)는 대한민국의 도시에서 새로운 교회를 개척하고 분립하는 일을 지원하는 기관입니다.",
};

export default function MainPage() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <LocationSection />
      <GiveSection />
    </div>
  );
}
