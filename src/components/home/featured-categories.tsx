import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { productCategories } from "@/data/products";
import { cn } from "@/lib/utils";

/* Atmospheric portfolio photos lead here; the cut-out product shots stay inside the catalog. */
const covers: Record<string, { src: string; alt: string }> = {
  "hand-bouquet": {
    src: "/images/portfolio/pf-handbouquet.webp",
    alt: "Hand bouquet mawar krem dan peach dengan daun hijau",
  },
  "rangkaian-vas": {
    src: "/images/portfolio/pf-centerpiece.webp",
    alt: "Rangkaian meja dahlia ungu dan mawar putih dalam vas kaki tinggi",
  },
};

export function FeaturedCategories() {
  return (
    <section aria-labelledby="kategori-title" className="container-page pb-20 sm:pb-28 lg:pb-40">
      <Reveal>
        <SectionHeading
          title={
            <span id="kategori-title">
              Dua cara <em>membawa bunga pulang.</em>
            </span>
          }
          description="Genggam sebagai hadiah, atau taruh di meja. Pilih bentuk yang sesuai momennya."
        />
      </Reveal>
      <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-8">
        {productCategories.map((cat, i) => {
          const cover = covers[cat.slug];
          const large = i === 0;
          return (
            <Reveal key={cat.slug} delay={i * 140} className={cn(large ? "md:col-span-7" : "md:col-span-5 md:mt-28")}>
              <Link href={`/katalog?kategori=${cat.slug}`} className="group block">
                <div className={cn("relative overflow-hidden rounded-md bg-secondary", large ? "aspect-[7/6]" : "aspect-square")}>
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes={large ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 38vw, 100vw"}
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-6 text-5xl group-hover:text-primary">{cat.label}</h3>
                <p className="mt-3 max-w-sm text-lg text-muted-foreground">{cat.blurb}</p>
                <span className="mt-4 inline-block border-b border-primary pb-0.5 font-medium text-primary">
                  Lihat {cat.label}
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
