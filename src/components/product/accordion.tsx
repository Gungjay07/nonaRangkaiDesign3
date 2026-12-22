"use client";

import { PlusIcon } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Accordion row. The panel height is measured and animated in pixels, which every browser can
 * transition (grid-rows and `lh` tricks silently snap on older iOS and Android). Kept under reduced
 * motion: a short height and fade change is not the large movement that setting is about.
 */
export function AccordionItem({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const inner = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div>
      <h3 className="font-sans text-sm font-normal">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
          className="group flex min-h-14 w-full items-center justify-between gap-4 text-left transition-colors hover:text-primary active:opacity-70"
        >
          <span className="transition-transform duration-300 group-hover:translate-x-1">{title}</span>
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex size-8 items-center justify-center rounded-full transition-[background-color,transform,translate,scale,rotate] duration-300 group-hover:bg-secondary",
              open && "rotate-45 bg-secondary",
            )}
          >
            <PlusIcon className="size-4" />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        inert={!open}
        style={{ height: open ? height : 0 }}
        className={cn(
          "overflow-hidden transition-[height,opacity] duration-[450ms] ease-[cubic-bezier(0.2,0.7,0.2,1)]",
          open ? "opacity-100" : "opacity-0",
        )}
      >
        <div ref={inner} className="pb-5">
          {children}
        </div>
      </div>
    </div>
  );
}
