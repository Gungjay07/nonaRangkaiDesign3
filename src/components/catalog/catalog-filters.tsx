"use client";

import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types";

export type CategoryFilter = ProductCategory | "semua";

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
  category: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  categories: { slug: ProductCategory; label: string }[];
  /** Set when the visitor arrives from the header search link. */
  autoFocus?: boolean;
};

export function CatalogFilters({ query, onQueryChange, category, onCategoryChange, categories, autoFocus }: Props) {
  const options: { slug: CategoryFilter; label: string }[] = [{ slug: "semua", label: "Semua" }, ...categories];
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="w-full md:max-w-sm">
        <label htmlFor="cari-produk" className="mb-2 block text-sm font-medium">
          Cari rangkaian
        </label>
        <div className="relative">
          <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="cari-produk"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Misalnya: tulip, mawar putih"
            autoComplete="off"
            autoFocus={autoFocus}
            className="h-11 rounded-md bg-card pl-10"
          />
        </div>
      </div>
      <div role="group" aria-label="Filter kategori" className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const selected = category === opt.slug;
          return (
            <button
              key={opt.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => onCategoryChange(opt.slug)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md border px-4 text-sm transition-colors",
                selected
                  ? "border-primary bg-primary font-medium text-primary-foreground"
                  : "border-input bg-transparent text-foreground hover:bg-secondary",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
