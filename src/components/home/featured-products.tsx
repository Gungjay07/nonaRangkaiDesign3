import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { ProductGrid } from "@/components/catalog/product-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { featuredProducts } from "@/data/products";

export function FeaturedProducts() {
  const items = featuredProducts.slice(0, 6);
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="produk-title" className="bg-card py-20 sm:py-28 lg:py-40">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <SectionHeading
            title={
              <span id="produk-title">
                Pilihan <em>dari katalog.</em>
              </span>
            }
            description="Beberapa rangkaian yang bisa langsung ditanyakan lewat WhatsApp."
          />
          <Link href="/katalog" className={`${buttonVariants({ variant: "outline" })} mt-8`}>
            Lihat semua katalog
          </Link>
        </div>
        <div className="lg:col-span-8">
          <Reveal delay={100}>
            <ProductGrid products={items} columns={3} sizes="(min-width: 1024px) 26vw, 50vw" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
