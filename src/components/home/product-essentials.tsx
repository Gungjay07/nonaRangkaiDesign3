import Link from "next/link";
import { CatalogCard } from "@/components/catalog/catalog-card";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { featuredProducts, getCategoryLabel } from "@/data/products";

/* A quiet product row: studio-style panels, small captions, and one way into each catalog category. */
export function ProductEssentials() {
  const items = featuredProducts.slice(0, 4);
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="essentials-title" className="bg-card py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-display text-lg text-primary italic">Catalogue</p>
          <h2 id="essentials-title" className="mt-2 text-[clamp(2rem,4vw,3.1rem)]">
            Selected <em>arrangements.</em>
          </h2>
        </Reveal>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 lg:gap-x-5 lg:gap-y-12 lg:grid-cols-4">
        {items.map((p) => (
          <li key={p.id}>
            <CatalogCard product={p} note={getCategoryLabel(p.category)} />
          </li>
        ))}
      </ul>
      <div className="container-page">
        <div className="mt-12 flex justify-center">
          <Link href="/catalog" className={buttonVariants({ variant: "outline" })}>
            View the full catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}
