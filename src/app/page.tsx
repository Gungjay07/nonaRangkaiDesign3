import type { Metadata } from "next";
import { BrandIntro } from "@/components/home/brand-intro";
import { ClientStrip } from "@/components/home/client-strip";
import { CtaSection } from "@/components/home/cta-section";
import { HeroSection } from "@/components/home/hero-section";
import { PortfolioShowcase } from "@/components/home/portfolio-showcase";
import { ProductEssentials } from "@/components/home/product-essentials";
import { WhySection } from "@/components/home/why-section";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
};

/*
  Testimonial section is intentionally absent: no real, permitted testimonials have been provided
  (design.md section 4.1 item 8). Add it here once they exist.
*/
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PortfolioShowcase />
      <ProductEssentials />
      <BrandIntro />
      <WhySection />
      <ClientStrip />
      <CtaSection />
    </>
  );
}
