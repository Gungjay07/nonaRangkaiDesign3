import type { ReactNode } from "react";

/** Visible marker for content the owner still has to supply. Never styled like final copy. */
export function ContentPlaceholder({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-md border border-dashed border-input bg-card p-5 text-sm">
      <p className="font-medium text-foreground">{title}</p>
      <p className="mt-1 text-muted-foreground">{children}</p>
    </div>
  );
}
