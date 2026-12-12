"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Slims down slightly on scroll. On the home page the header floats transparent over the
 * full-bleed hero photo and turns solid after the first scroll.
 */
export function StickyHeader({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overlay = isHome && !scrolled;

  return (
    <header
      data-scrolled={scrolled}
      data-overlay={overlay}
      className={cn(
        "group top-0 z-40 border-b bg-background transition-colors duration-300",
        isHome ? "fixed inset-x-0" : "sticky",
        "data-[overlay=true]:border-transparent data-[overlay=true]:bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
