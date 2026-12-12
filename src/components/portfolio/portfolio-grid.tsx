import type { PortfolioProject } from "@/types";
import { PortfolioCard } from "./portfolio-card";

/** Two staggered columns: the second column is pushed down so rows do not line up like a template grid. */
export function PortfolioGrid({ projects }: { projects: PortfolioProject[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:gap-x-14">
      {projects.map((p, i) => (
        <li key={p.id} className={i % 2 === 1 ? "sm:mt-24" : undefined}>
          <PortfolioCard project={p} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
