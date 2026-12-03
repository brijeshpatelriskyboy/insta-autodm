import type { Metadata } from "next";
import { CTASection } from "@/components/marketing/CTASection";
import { FAQSection } from "@/components/marketing/FAQSection";
import { FeaturesGrid } from "@/components/marketing/FeaturesGrid";
import { HeroSection } from "@/components/marketing/HeroSection";
import { HowItWorksSection, ReelsSection } from "@/components/marketing/HowItWorksSection";
import { PricingSection } from "@/components/marketing/PricingSection";

export const metadata: Metadata = {
  title: "Instagram Comment to DM Automation",
  description:
    "Automatically send a private Instagram DM when someone comments your chosen keyword on a Reel or post. Set up your first comment-to-DM rule with Comment2DM.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CTASection />
      <FeaturesGrid />
      <HowItWorksSection />
      <PricingSection />
      <FAQSection limit={6} />
      <ReelsSection />
    </>
  );
}
