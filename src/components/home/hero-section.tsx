import Link from "next/link";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { heroSlides } from "@/data/hero";
import { getProject } from "@/data/portfolio";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { HeroSlider, type HeroSlide } from "./hero-slider";

/* CTAs read as underlined text links over the photo, not filled buttons. */
const overPhotoLink =
  "h-11 justify-start rounded-none border-0 border-b border-white bg-transparent px-0 text-base text-white hover:bg-transparent hover:opacity-80 active:bg-transparent";

/** Full-bleed hero on every screen size; the header floats transparent above it. */
export function HeroSection() {
  const slides: HeroSlide[] = heroSlides.flatMap((h) => {
    const p = getProject(h.slug);
    return p ? [{ slug: h.slug, lead: h.lead, accent: h.accent, occasion: p.occasion, venue: p.venue, image: h.image }] : [];
  });

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <HeroSlider
        slides={slides}
        actions={
          <>
            <Link href="/katalog" className={cn(buttonVariants({ size: "lg" }), overPhotoLink)}>
              Lihat Katalog
            </Link>
            <WhatsAppCTA message={site.whatsappGreeting} variant="outline" size="lg" className={overPhotoLink}>
              Konsultasi via WhatsApp
            </WhatsAppCTA>
          </>
        }
      />
    </section>
  );
}
