"use client";

import { SlidersHorizontalIcon } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FilterTabs, useGridSwap } from "@/components/shared/filter-tabs";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { PortfolioCategory, PortfolioProject } from "@/types";
import { PortfolioListCard } from "./portfolio-list-card";

type Filter = PortfolioCategory | "all";

export function PortfolioBrowser({
  projects,
  categories,
}: {
  projects: PortfolioProject[];
  categories: { slug: PortfolioCategory; label: string }[];
}) {
  const [filter, setFilterNow] = useState<Filter>("all");
  const statusRef = useRef<HTMLParagraphElement>(null);
  const { leaving, swap } = useGridSwap(statusRef);
  const setFilter = (next: Filter) => {
    if (next !== filter) swap(() => setFilterNow(next));
  };
  const [open, setOpen] = useState(false);
  const options = [{ slug: "all" as Filter, label: "All" }, ...categories.filter((c) => projects.some((p) => p.category === c.slug))];
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const label = options.find((o) => o.slug === filter)?.label;
  const countFor = (slug: Filter) => (slug === "all" ? projects.length : projects.filter((p) => p.category === slug).length);

  return (
    <>
      <FilterTabs
        label="Portfolio occasions"
        value={filter}
        onChange={setFilter}
        options={options.map((o) => ({ value: o.slug, label: o.label, count: countFor(o.slug) }))}
      />

      <p ref={statusRef} role="status" className="container-page scroll-mt-[calc(7.75rem+env(safe-area-inset-top))] pt-4 pb-4 text-sm text-muted-foreground lg:scroll-mt-[7.25rem]">
        {visible.length} {visible.length === 1 ? "project" : "projects"}{filter !== "all" ? ` · ${label}` : ""}
      </p>
      <ul
        key={filter}
        className={cn(
          "grid grid-cols-2 gap-x-3 gap-y-8 transition-opacity duration-200 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-12",
          leaving && "opacity-0",
        )}
      >
        {visible.map((p, i) => (
          <li key={p.id} className="grid-item-in" style={{ animationDelay: `${Math.min(i, 11) * 55}ms` }}>
            <PortfolioListCard project={p} priority={i < 4} />
          </li>
        ))}
      </ul>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-1/2 z-30 inline-flex min-h-12 -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-6 text-sm text-primary-foreground shadow-[0_8px_24px_rgba(41,37,34,0.18)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
          <SlidersHorizontalIcon aria-hidden="true" className="size-4" />
          Filter
          {filter !== "all" ? (
            <span className="ml-1 inline-flex size-5 items-center justify-center rounded-full bg-background text-xs text-foreground">1</span>
          ) : null}
        </SheetTrigger>
        <SheetContent side="right" className="gap-0 p-0 data-[side=right]:w-[min(26rem,100vw)] data-[side=right]:sm:max-w-none">
          <div className="flex h-16 items-center border-b px-6">
            <SheetTitle className="font-sans text-base font-medium">Filter</SheetTitle>
            <SheetDescription className="sr-only">Choose an occasion</SheetDescription>
          </div>
          <fieldset className="flex-1 overflow-y-auto px-6 py-6">
            <legend className="text-sm font-medium">Occasion</legend>
            <div className="mt-1 divide-y">
              {options.map((o) => {
                const selected = filter === o.slug;
                const count = o.slug === "all" ? projects.length : projects.filter((p) => p.category === o.slug).length;
                return (
                  <button
                    key={o.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilter(o.slug)}
                    className={cn(
                      "flex min-h-11 w-full items-center justify-between text-left text-sm transition-colors hover:text-primary",
                      selected ? "font-medium text-foreground" : "text-muted-foreground",
                    )}
                  >
                    <span>
                      {o.label} <span className="text-muted-foreground">({count})</span>
                    </span>
                    <span aria-hidden="true" className={cn("size-2 rounded-full transition-colors", selected ? "bg-primary" : "bg-transparent")} />
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="flex gap-3 border-t px-6 py-4">
            <Button variant="outline" onClick={() => setFilter("all")} className="flex-1">
              Clear filter
            </Button>
            <Button onClick={() => setOpen(false)} className="flex-1">
              Show {visible.length} {visible.length === 1 ? "project" : "projects"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
