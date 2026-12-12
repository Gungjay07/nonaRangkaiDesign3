import Image from "next/image";
import Link from "next/link";
import { getPortfolioCategoryLabel } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

type Props = {
  project: PortfolioProject;
  sizes?: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
};

export function PortfolioCard({ project, sizes, className, ratio = "aspect-[4/5]", priority }: Props) {
  const meta = [getPortfolioCategoryLabel(project.category), project.clientName, project.year].filter(Boolean).join(", ");
  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden rounded-md bg-secondary", ratio)}>
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          priority={priority}
          sizes={sizes ?? "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted-foreground">{meta}</p>
        <h3 className="mt-1 text-[1.75rem] leading-tight">
          <Link
            href={`/portfolio/${project.slug}`}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary"
          >
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 max-w-md text-[0.95rem] text-muted-foreground">{project.summary}</p>
      </div>
    </article>
  );
}
