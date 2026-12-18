"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { PortfolioCategory, PortfolioProject } from "@/types";
import { PortfolioGrid } from "./portfolio-grid";

type Filter = PortfolioCategory | "semua";

export function PortfolioBrowser({
  projects,
  categories,
}: {
  projects: PortfolioProject[];
  categories: { slug: PortfolioCategory; label: string }[];
}) {
  const [filter, setFilter] = useState<Filter>("semua");
  const options = [{ slug: "semua" as Filter, label: "Semua" }, ...categories.filter((c) => projects.some((p) => p.category === c.slug))];
  const visible = filter === "semua" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter jenis acara" className="flex flex-wrap gap-2">
        {options.map((o) => {
          const selected = filter === o.slug;
          return (
            <button
              key={o.slug}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(o.slug)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md border px-4 text-sm transition-colors",
                selected ? "border-primary bg-primary font-medium text-primary-foreground" : "border-input hover:bg-secondary",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-6 mb-10 text-sm text-muted-foreground">
        Menampilkan {visible.length} dari {projects.length} project
      </p>
      <PortfolioGrid key={filter} projects={visible} />
    </div>
  );
}
