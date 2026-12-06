import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { ProductShowcaseSection } from "@/components/home/ProductShowcaseSection";
import { WhySolefreshSection } from "@/components/home/WhySolefreshSection";
import { ProductScienceSection } from "@/components/home/ProductScienceSection";
import { HowToUseSection } from "@/components/home/HowToUseSection";
import { ExperienceSliderSection } from "@/components/home/ExperienceSliderSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <BrandIntroSection />
      <ProductShowcaseSection />
      <WhySolefreshSection />
      <ProductScienceSection />
      <HowToUseSection />
      <ExperienceSliderSection />
      <FinalCtaSection />
    </>
  );
}
