import Link from "next/link";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { getPortfolioCategoryLabel, publishedPortfolio } from "@/data/portfolio";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { HeroSlider, type HeroSlide } from "./hero-slider";

/* CTAs read as underlined text links over the photo, not filled buttons. */
const overPhotoLink =
  "h-11 justify-start rounded-none border-0 border-b border-white bg-transparent px-0 text-base text-white hover:bg-transparent hover:opacity-80 active:bg-transparent";

/**
 * Full-bleed hero on every screen size: the slider is the whole first screen, the header floats
 * transparent above it, and the headline sits bottom-left. The scrims between photo and text are
 * functional (keep white text above 4.5:1 on any photo), not decoration.
 */
export function HeroSection() {
  const slides: HeroSlide[] = publishedPortfolio.slice(0, 5).map((p) => ({
    slug: p.slug,
    title: p.title,
    category: getPortfolioCategoryLabel(p.category),
    src: p.coverImage.src,
    alt: p.coverImage.alt,
  }));

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <HeroSlider slides={slides} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-[linear-gradient(to_bottom,rgba(41,37,34,0.78)_0%,rgba(41,37,34,0.78)_9%,rgba(41,37,34,0)_24%,rgba(41,37,34,0)_28%,rgba(41,37,34,0.82)_52%,rgba(41,37,34,0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] hidden bg-[linear-gradient(to_right,rgba(41,37,34,0.72)_0%,rgba(41,37,34,0.5)_40%,rgba(41,37,34,0)_75%)] lg:block"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10">
        <div className="container-page text-white">
          <h1
            id="hero-title"
            className="pointer-events-auto max-w-2xl text-[clamp(2.6rem,6.2vw,5.5rem)] leading-[1] [&_em]:text-white"
          >
            Merangkai Bunga, <em>Mengabadikan Cerita.</em>
          </h1>
          <p className="pointer-events-auto mt-5 max-w-md text-base text-white/90 max-sm:hidden sm:text-lg">
            Hand bouquet, rangkaian vas, dan dekorasi bunga untuk hadiah, pernikahan, dan acara. Ceritakan kebutuhannya, kami bantu menyusunnya.
          </p>
          <div className="pointer-events-auto mt-6 flex gap-7">
            <Link href="/katalog" className={cn(buttonVariants({ size: "lg" }), overPhotoLink)}>
              Lihat Katalog
            </Link>
            <WhatsAppCTA message={site.whatsappGreeting} variant="outline" size="lg" className={overPhotoLink}>
              Konsultasi via WhatsApp
            </WhatsAppCTA>
          </div>
        </div>
      </div>
    </section>
  );
}
