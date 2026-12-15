import type { Metadata } from "next";
import { JsonLd, organizationJsonLd } from "@/components/seo/json-ld";
import { AboutSection } from "@/components/features/main/about-section";
import { GiveSection } from "@/components/features/main/give-section";
import { HeroSection } from "@/components/features/main/hero-section";
import { LocationSection } from "@/components/features/main/location-section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  description: siteConfig.description,
};

export default function MainPage() {
  return (
    <div>
      <JsonLd data={organizationJsonLd} />
      <HeroSection />
      <AboutSection />
      <LocationSection />
      <GiveSection />
    </div>
  );
}
