import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { PromotionsSection } from "@/components/sections/PromotionsSection";
import { DoctorsSection } from "@/components/sections/DoctorsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CasesSection } from "@/components/sections/CasesSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { MapSection } from "@/components/sections/MapSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <ServicesSection />
      <WhyUsSection />
      <PromotionsSection />
      <DoctorsSection />
      <ProcessSection />
      <CasesSection />
      <ReviewsSection />
      <FaqSection />
      <CtaSection />
      <MapSection />
    </>
  );
}
