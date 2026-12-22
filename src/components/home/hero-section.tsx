import { heroSlides } from "@/data/hero";
import { HeroSlider } from "./hero-slider";

/** Full-bleed hero on every screen size; the header floats transparent above it. */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <HeroSlider slides={heroSlides} />
    </section>
  );
}
