import Link from "next/link";
import { HoverGallery } from "@/components/shared/hover-gallery";
import type { PortfolioProject } from "@/types";

/** Listing cell matching the catalog: the cover photo zooms in slowly on hover, like product cards. */
export function PortfolioListCard({ project, priority }: { project: PortfolioProject; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col transition-[transform,translate,scale,rotate,opacity] duration-200 ease-out active:scale-[0.985] motion-reduce:active:scale-100 motion-reduce:active:opacity-75">
      <HoverGallery
        images={[project.coverImage]}
        variant="photo"
        priority={priority}
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="aspect-[3/4] overflow-hidden bg-secondary"
      />
      <div className="px-3 pt-3 pb-5 sm:px-4">
        <h3 className="font-sans text-sm leading-snug font-normal">
          <Link href={`/portfolio/${project.slug}`} className="transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {project.venue}
            </span>
          </Link>
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{project.occasion}</p>
      </div>
    </article>
  );
}
