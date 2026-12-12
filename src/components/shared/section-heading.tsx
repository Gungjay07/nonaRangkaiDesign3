import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: ReactNode;
  description?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  tone?: "default" | "inverse";
};

/** Serif heading with an optional italic accent (wrap the accent in <em>). */
export function SectionHeading({ title, description, as: Tag = "h2", className, tone = "default" }: Props) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {Tag === "h2" ? (
        <span aria-hidden="true" className={cn("mb-6 block h-px w-14 max-sm:hidden", tone === "inverse" ? "bg-white/70" : "bg-primary")} />
      ) : null}
      <Tag
        className={cn(
          Tag === "h1"
            ? "text-[clamp(2.75rem,6vw,5rem)]"
            : "text-[clamp(2.25rem,4.6vw,3.75rem)]",
          tone === "inverse" && "text-white [&_em]:text-white",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "mt-6 max-w-prose text-lg sm:text-xl",
            tone === "inverse" ? "text-white/90" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
