"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Product, ProductCategory } from "@/types";
import { CatalogFilters, type CategoryFilter } from "./catalog-filters";
import { ProductGrid } from "./product-grid";

type Props = {
  products: Product[];
  categories: { slug: ProductCategory; label: string }[];
};

export function CatalogBrowser({ products, categories }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get("kategori");
  const focusSearch = params.get("cari") === "1";
  const validInitial = categories.some((c) => c.slug === initial) ? (initial as ProductCategory) : "semua";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>(validInitial);

  function changeCategory(next: CategoryFilter) {
    setCategory(next);
    router.replace(next === "semua" ? "/katalog" : `/katalog?kategori=${next}`, { scroll: false });
  }

  function reset() {
    setQuery("");
    changeCategory("semua");
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "semua" || p.category === category) &&
        (q === "" || p.name.toLowerCase().includes(q)),
    );
  }, [products, query, category]);

  return (
    <div>
      <CatalogFilters
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={changeCategory}
        categories={categories}
        autoFocus={focusSearch}
      />
      <p role="status" className="mt-8 mb-6 text-sm text-muted-foreground">
        {visible.length === 0 ? "Tidak ada rangkaian yang cocok." : `Menampilkan ${visible.length} dari ${products.length} rangkaian`}
      </p>
      {visible.length > 0 ? (
        <ProductGrid products={visible} />
      ) : (
        <div className="max-w-xl rounded-md border border-dashed border-input bg-card p-8">
          <h2 className="text-3xl">Belum ada yang cocok.</h2>
          <p className="mt-3 text-muted-foreground">
            {query.trim()
              ? `Tidak ada rangkaian dengan nama "${query.trim()}"${category === "semua" ? "" : " di kategori ini"}. Coba kata lain, atau tampilkan semua kategori.`
              : "Kategori ini belum memiliki rangkaian."}
          </p>
          <Button variant="outline" onClick={reset} className="mt-6">
            Tampilkan semua rangkaian
          </Button>
        </div>
      )}
    </div>
  );
}
