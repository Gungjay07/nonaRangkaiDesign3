"use client";

import { ChevronDownIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows three lines, then expands with a height animation in pixels (works on every browser).
 * The fade at the bottom says there is more; the toggle only appears when the text overflows.
 */
export function ReadMore({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [full, setFull] = useState(0);
  const [collapsed, setCollapsed] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setFull(el.scrollHeight);
      setCollapsed(Math.round(parseFloat(getComputedStyle(el).lineHeight) * 3));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const overflows = collapsed > 0 && full > collapsed + 1;
  // Before measuring: ~3 lines of relaxed text, so the first paint matches the collapsed state.
  const maxHeight = collapsed === 0 ? "4.9em" : expanded ? full : collapsed;

  return (
    <div className={className}>
      <div className="relative">
        <div
          ref={ref}
          id="deskripsi-produk"
          style={{ maxHeight }}
          className="space-y-3 overflow-hidden text-[0.95rem] leading-relaxed text-muted-foreground transition-[max-height] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-b from-transparent to-background transition-opacity duration-300",
            overflows && !expanded ? "opacity-100" : "opacity-0",
          )}
        />
      </div>
      {overflows ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="deskripsi-produk"
          onClick={() => setExpanded((v) => !v)}
          className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-foreground hover:text-primary active:opacity-70"
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_1px] bg-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:0%_1px]">
            {expanded ? "Show less" : "Read more"}
          </span>
          <ChevronDownIcon aria-hidden="true" className={cn("size-4 transition-transform duration-300", expanded && "rotate-180")} />
        </button>
      ) : null}
    </div>
  );
}
