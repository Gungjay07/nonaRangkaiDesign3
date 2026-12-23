"use client";

import { SlidersHorizontalIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FilterTabs, useGridSwap } from "@/components/shared/filter-tabs";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";
import { CatalogCard } from "./catalog-card";

type CategoryFilter = ProductCategory | "all";
type Sort = "recommended" | "price-asc" | "price-desc" | "name-az" | "name-za";

const sorts: { value: Sort; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "name-az", label: "Name, A to Z" },
  { value: "name-za", label: "Name, Z to A" },
];

type Props = {
  products: Product[];
  categories: { slug: ProductCategory; label: string }[];
};

function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "flex min-h-11 w-full items-center justify-between text-left text-sm transition-colors hover:text-primary",
        selected ? "font-medium text-foreground" : "text-muted-foreground",
      )}
    >
      {children}
      <span aria-hidden="true" className={cn("size-2 rounded-full transition-colors", selected ? "bg-primary" : "bg-transparent")} />
    </button>
  );
}

/** Remounts when the header search link is used, so the panel opens even if we are already here. */
export function CatalogBrowser(props: Props) {
  const params = useSearchParams();
  const searchKey = params.get("search") === "1" ? "search" : "catalog";
  return <CatalogBrowserInner key={searchKey} {...props} />;
}

function CatalogBrowserInner({ products, categories }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get("category");
  const validInitial = categories.some((c) => c.slug === initial) ? (initial as ProductCategory) : "all";

  const [query, setQuery] = useState("");
  // Category lives in the URL (?category=), so links from the menu or home page always apply. Local
  // state mirrors it so a tab click swaps the grid at once instead of waiting for the URL update.
  const [category, setCategory] = useState<CategoryFilter>(validInitial);
  const [urlCategory, setUrlCategory] = useState<CategoryFilter>(validInitial);
  if (urlCategory !== validInitial) {
    setUrlCategory(validInitial);
    setCategory(validInitial);
  }
  const [sort, setSort] = useState<Sort>("recommended");
  // Arriving from the header search link opens the panel with the search field ready.
  const [open, setOpen] = useState(params.get("search") === "1");

  const statusRef = useRef<HTMLParagraphElement>(null);
  const { leaving, swap } = useGridSwap(statusRef);

  function changeCategory(next: CategoryFilter) {
    if (next === category) return;
    // Native history update: useSearchParams follows it without a round trip to the server.
    swap(() => {
      setCategory(next);
      window.history.replaceState(null, "", next === "all" ? "/catalog" : `/catalog?category=${next}`);
    });
  }

  function changeSort(next: Sort) {
    if (next !== sort) swap(() => setSort(next));
  }

  function reset() {
    setQuery("");
    setSort("recommended");
    changeCategory("all");
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter(
      (p) => (category === "all" || p.category === category) && (q === "" || p.name.toLowerCase().includes(q)),
    );
    if (sort === "price-asc") return [...list].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "name-az") return [...list].sort((a, b) => a.name.localeCompare(b.name, "en"));
    if (sort === "name-za") return [...list].sort((a, b) => b.name.localeCompare(a.name, "en"));
    return list;
  }, [products, query, category, sort]);

  const activeCount = (category !== "all" ? 1 : 0) + (query.trim() ? 1 : 0) + (sort !== "recommended" ? 1 : 0);
  const categoryLabel = (slug: ProductCategory) => categories.find((c) => c.slug === slug)?.label ?? slug;

  const countFor = (slug: CategoryFilter) => (slug === "all" ? products.length : products.filter((p) => p.category === slug).length);

  return (
    <>
      <FilterTabs
        label="Catalogue categories"
        value={category}
        onChange={changeCategory}
        options={[{ value: "all" as CategoryFilter, label: "All" }, ...categories.map((c) => ({ value: c.slug as CategoryFilter, label: c.label }))].map((o) => ({
          ...o,
          count: countFor(o.value),
        }))}
      />

      <p ref={statusRef} role="status" className="container-page scroll-mt-[calc(7.75rem+env(safe-area-inset-top))] pt-4 pb-4 text-sm text-muted-foreground lg:scroll-mt-[7.25rem]">
        {visible.length} {visible.length === 1 ? "arrangement" : "arrangements"}
        {category !== "all" ? ` · ${categoryLabel(category)}` : ""}
        {query.trim() ? ` · "${query.trim()}"` : ""}
      </p>

      {visible.length > 0 ? (
        <ul
          key={`${category}-${sort}`}
          className={cn(
            "grid grid-cols-2 gap-x-3 gap-y-8 transition-opacity duration-200 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12",
            leaving && "opacity-0",
          )}
        >
          {visible.map((p, i) => (
            <li key={p.id} className="grid-item-in" style={{ animationDelay: `${Math.min(i, 11) * 55}ms` }}>
              <CatalogCard product={p} note={categoryLabel(p.category)} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="container-page pb-24">
          <div className="max-w-xl rounded-md border border-dashed border-input bg-card p-8">
            <h2 className="text-3xl">No matches yet.</h2>
            <p className="mt-3 text-muted-foreground">
              {query.trim() ? `No arrangement is named "${query.trim()}". Try another word, or clear the filters.` : "This category has no arrangements yet."}
            </p>
            <Button variant="outline" onClick={reset} className="mt-6">
              Clear filters
            </Button>
          </div>
        </div>
      )}

      <Sheet
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          // Drop ?search=1 once the panel closes, so the header search link works again next time.
          if (!next && params.get("search") === "1") {
            router.replace(category === "all" ? "/catalog" : `/catalog?category=${category}`, { scroll: false });
          }
        }}
      >
        <SheetTrigger className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-1/2 z-30 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-6 text-sm text-primary-foreground shadow-[0_8px_24px_rgba(41,37,34,0.18)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
          <SlidersHorizontalIcon aria-hidden="true" className="size-4" />
          Filter & sort
          {activeCount > 0 ? (
            <span className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-background text-xs text-foreground">{activeCount}</span>
          ) : null}
        </SheetTrigger>
        <SheetContent side="right" className="gap-0 p-0 data-[side=right]:w-[min(26rem,100vw)] data-[side=right]:sm:max-w-none">
          <div className="flex h-16 items-center border-b px-6">
            <SheetTitle className="font-sans text-base font-medium">Filter & sort</SheetTitle>
            <SheetDescription className="sr-only">Search, choose a category, and sort the catalogue</SheetDescription>
          </div>
          <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
            <div>
              <label htmlFor="product-search" className="text-sm font-medium">
                Search
              </label>
              <Input
                id="product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="For example: bouquet, vase"
                autoComplete="off"
                autoFocus={params.get("search") === "1"}
                className="mt-2 h-11 rounded-md bg-card"
              />
            </div>
            <fieldset>
              <legend className="text-sm font-medium">Category</legend>
              <div className="mt-1 divide-y">
                <Choice selected={category === "all"} onClick={() => changeCategory("all")}>All</Choice>
                {categories.map((c) => (
                  <Choice key={c.slug} selected={category === c.slug} onClick={() => changeCategory(c.slug)}>
                    {c.label}
                  </Choice>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-medium">Sort</legend>
              <div className="mt-1 divide-y">
                {sorts.map((s) => (
                  <Choice key={s.value} selected={sort === s.value} onClick={() => changeSort(s.value)}>
                    {s.label}
                  </Choice>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="flex gap-3 border-t px-6 py-4">
            <Button variant="outline" onClick={reset} className="flex-1">
              Clear filters
            </Button>
            <Button
              onClick={() => {
                setOpen(false);
                if (params.get("search") === "1") router.replace(category === "all" ? "/catalog" : `/catalog?category=${category}`, { scroll: false });
              }}
              className="flex-1"
            >
              Show {visible.length} {visible.length === 1 ? "arrangement" : "arrangements"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
