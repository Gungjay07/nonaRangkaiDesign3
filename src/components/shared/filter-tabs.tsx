"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Option<T extends string> = { value: T; label: string; count: number };

/**
 * Category tabs pinned under the header. One underline slides from the old tab to the new one,
 * and on phones the chosen tab scrolls into the middle of the row.
 */
export function FilterTabs<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const buttons = useRef(new Map<T, HTMLButtonElement>());
  const [bar, setBar] = useState<{ x: number; w: number; ready: boolean }>({ x: 0, w: 0, ready: false });
  const firstMeasure = useRef(true);

  const measure = useCallback(() => {
    const el = buttons.current.get(value);
    if (!el) return;
    setBar({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
  }, [value]);

  useLayoutEffect(() => {
    measure();
    const list = listRef.current;
    const el = buttons.current.get(value);
    if (list && el && list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2,
        behavior: firstMeasure.current ? "auto" : "smooth",
      });
    }
    firstMeasure.current = false;
  }, [measure, value]);

  // Web fonts and the viewport change tab widths after the first measure.
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  return (
    <nav aria-label={label} className="sticky top-[calc(4rem+env(safe-area-inset-top))] z-20 -mt-1 bg-background/95 lg:top-14">
      <ul
        ref={listRef}
        className="container-page relative flex gap-6 overflow-x-auto py-2 sm:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {options.map((o) => {
          const selected = value === o.value;
          return (
            <li key={o.value} className="shrink-0">
              <button
                ref={(el) => {
                  if (el) buttons.current.set(o.value, el);
                  else buttons.current.delete(o.value);
                }}
                type="button"
                aria-pressed={selected}
                onClick={() => onChange(o.value)}
                className={cn(
                  // Unselected tabs preview the underline on hover; the chosen one gets the sliding bar.
                  "inline-flex min-h-11 items-center gap-1.5 bg-[linear-gradient(currentColor,currentColor)] bg-bottom-left bg-no-repeat text-sm whitespace-nowrap transition-[color,background-size,opacity] duration-300 active:opacity-70",
                  selected ? "bg-[length:0%_1px] text-foreground" : "bg-[length:0%_1px] text-muted-foreground hover:bg-[length:100%_1px] hover:text-foreground",
                )}
              >
                {o.label}
                <span className="text-xs text-muted-foreground">{o.count}</span>
              </button>
            </li>
          );
        })}
        <li
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-2 left-0 h-px bg-foreground motion-safe:transition-[translate,width] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]",
            !bar.ready && "opacity-0",
          )}
          style={{ translate: `${bar.x}px 0`, width: bar.w }}
        />
      </ul>
    </nav>
  );
}

/**
 * Filter changes: the grid fades out, the new results swap in, then each card rises in turn
 * (see .grid-item-in). If the grid top is already under the pinned tabs, scroll back to it.
 */
export function useGridSwap(anchor: React.RefObject<HTMLElement | null>) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  return {
    leaving,
    swap(apply: () => void) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const el = anchor.current;
      if (el && el.getBoundingClientRect().top < 120) {
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      if (reduce) return apply();
      clearTimeout(timer.current);
      setLeaving(true);
      timer.current = setTimeout(() => {
        apply();
        setLeaving(false);
      }, 200);
    },
  };
}
