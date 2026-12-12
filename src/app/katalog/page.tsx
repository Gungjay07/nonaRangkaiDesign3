import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/catalog/catalog-browser";
import { SectionHeading } from "@/components/shared/section-heading";
import { productCategories, publishedProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Katalog",
  description: "Katalog hand bouquet dan rangkaian vas Nona Rangkai. Cari berdasarkan nama atau filter kategori, lalu tanyakan lewat WhatsApp.",
  alternates: { canonical: "/katalog" },
};

export default function KatalogPage() {
  return (
    <div className="container-page pt-12 pb-24 lg:pt-20 lg:pb-32">
      <SectionHeading
        as="h1"
        title={
          <>
            Katalog <em>rangkaian.</em>
          </>
        }
        description="Contoh rangkaian Nona Rangkai. Harga dan ketersediaan ditanyakan langsung lewat WhatsApp."
      />
      <div className="mt-12">
        <Suspense fallback={<p className="text-muted-foreground">Memuat katalog...</p>}>
          <CatalogBrowser products={publishedProducts} categories={productCategories} />
        </Suspense>
      </div>
    </div>
  );
}
