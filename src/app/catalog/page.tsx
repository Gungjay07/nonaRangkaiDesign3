import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { productCategories, publishedProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "The Nona Rangkai catalogue of bouquets and flower arrangements. Search by name or filter by category, then ask us on WhatsApp.",
  alternates: { canonical: "/catalog" },
};

export default function CatalogPage() {
  return (
    <div className="pb-28">
      <div className="container-page pt-10 pb-2 text-center lg:pt-14">
        <h1 className="text-[clamp(2rem,4vw,3rem)]">
          Our <em>arrangements</em>
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">Ask us on WhatsApp for availability and custom orders.</p>
      </div>
      <Suspense fallback={<p className="container-page text-muted-foreground">Loading the catalogue...</p>}>
        <CatalogBrowser products={publishedProducts} categories={productCategories} />
      </Suspense>
    </div>
  );
}
