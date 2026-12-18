import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { WishlistButton } from "@/components/wishlist/wishlist-button";
import { featuredProducts, getCategoryLabel, productCategories } from "@/data/products";

/* A quiet product row: studio-style panels, small captions, and one way into each catalog category. */
export function ProductEssentials() {
  const items = featuredProducts.slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="essentials-title" className="border-t bg-card py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-display text-lg text-primary italic">Katalog</p>
          <h2 id="essentials-title" className="mt-2 text-[clamp(2rem,4vw,3.1rem)]">
            Pilihan <em>rangkaian.</em>
          </h2>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
          {items.map((p, i) => {
            const [image] = p.images;
            return (
              <Reveal as="li" key={p.id} delay={(i % 4) * 90} className="relative">
                <Link href={`/katalog/${p.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 24vw, 48vw"
                      className="photo-blend object-contain p-8 transition-transform duration-500 motion-safe:group-hover:scale-[1.04] sm:p-12"
                    />
                  </div>
                  <p className="mt-3 text-sm group-hover:text-primary sm:text-[0.95rem]">{p.name}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{getCategoryLabel(p.category)}</p>
                </Link>
                <WishlistButton slug={p.slug} name={p.name} className="absolute top-1 right-1" />
              </Reveal>
            );
          })}
        </ul>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {productCategories.map((c) => (
            <Link key={c.slug} href={`/katalog?kategori=${c.slug}`} className={buttonVariants({ variant: "outline" })}>
              Lihat {c.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
