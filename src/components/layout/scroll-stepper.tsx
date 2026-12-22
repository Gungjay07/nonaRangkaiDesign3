"use client";

import { ArrowDownIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Skip blocks whose top is already this close to the top of the screen (they are what we are looking at). */
const MIN_STEP = 48;

/** Top-level blocks worth stopping at: sections and page headers, outermost only, plus the footer. */
function targets(): HTMLElement[] {
  const main = document.querySelector("main");
  if (!main) return [];
  const all = [...main.querySelectorAll<HTMLElement>("section, article > header, article > div, [data-step]")].filter(
    (el) => el.offsetHeight >= 240,
  );
  const outer = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));
  const footer = document.querySelector<HTMLElement>("footer");
  return footer ? [...outer, footer] : outer;
}

/**
 * Floating "next section" button on every page. Click: smooth-scroll to the next block (or about a
 * screen further on long grids). At the bottom it flips into "back to top". Scrolling by hand still works.
 */
export function ScrollStepper() {
  const pathname = usePathname();
  const [atEnd, setAtEnd] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setAtEnd(window.scrollY >= max - 8);
    };
    onScroll();
    const t = window.setTimeout(() => setShown(true), 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Content that renders after mount (the catalog grid) changes the page height without a scroll event.
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const step = useCallback(() => {
    if (atEnd) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const y = window.scrollY;
    const vh = window.innerHeight;
    // Land just under the header, whatever its current height (64px on phones, 56px when slimmed on desktop).
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const next = targets()
      .map((el) => el.getBoundingClientRect().top + y - header)
      .find((top) => top > y + MIN_STEP);
    // Long blocks (a catalog grid) would skip too far; step about one screen instead.
    const top = next === undefined || next > y + vh * 1.5 ? y + vh * 0.85 : next;
    window.scrollTo({ top, behavior: "smooth" });
  }, [atEnd]);

  return (
    <button
      type="button"
      onClick={step}
      aria-label={atEnd ? "Back to top" : "Next section"}
      className={cn(
        "fixed right-4 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-30 inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(41,37,34,0.18)] transition-[opacity,transform,translate,scale,rotate,background-color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 hover:bg-primary active:translate-y-0 sm:right-6",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <ArrowDownIcon
        aria-hidden="true"
        className={cn("size-5 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]", atEnd && "rotate-180")}
      />
    </button>
  );
}
