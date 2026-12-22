"use client";

import { SlidersHorizontalIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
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
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  const options = [{ slug: "all" as Filter, label: "All" }, ...categories.filter((c) => projects.some((p) => p.category === c.slug))];
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const label = options.find((o) => o.slug === filter)?.label;
  const countFor = (slug: Filter) => (slug === "all" ? projects.length : projects.filter((p) => p.category === slug).length);

  return (
    <>
      {/* Same category tabs as the catalogue: always visible and pinned under the header while scrolling. */}
      <nav
        aria-label="Portfolio occasions"
        className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-20 -mt-1 bg-background/95 lg:top-14"
      >
        <ul className="container-page flex gap-6 overflow-x-auto py-2 sm:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {options.map((o) => {
            const selected = filter === o.slug;
            return (
              <li key={o.slug} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(o.slug)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 bg-[linear-gradient(currentColor,currentColor)] bg-bottom-left bg-no-repeat text-sm whitespace-nowrap transition-[color,background-size,opacity] duration-300 active:opacity-70",
                    selected ? "bg-[length:100%_1px] text-foreground" : "bg-[length:0%_1px] text-muted-foreground hover:bg-[length:100%_1px] hover:text-foreground",
                  )}
                >
                  {o.label}
                  <span className="text-xs text-muted-foreground">{countFor(o.slug)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <p role="status" className="container-page pt-4 pb-4 text-sm text-muted-foreground">
        {visible.length} {visible.length === 1 ? "project" : "projects"}{filter !== "all" ? ` · ${label}` : ""}
      </p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 lg:gap-x-5 lg:gap-y-12 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((p, i) => (
          <li key={p.id}>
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
