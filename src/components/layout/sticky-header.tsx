"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Brand-green bar with the white logo. On the home page it floats transparent over the hero photo
 * and turns green after the first scroll. Slims down slightly on scroll.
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

  // iOS Safari paints the status bar and the area around its floating toolbar with the page
  // background. Over the dark hero that showed as a light strip, so darken it while overlaid.
  useEffect(() => {
    document.documentElement.classList.toggle("chrome-dark", overlay);
    return () => document.documentElement.classList.remove("chrome-dark");
  }, [overlay]);

  return (
    <header
      data-scrolled={scrolled}
      data-overlay={overlay}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
      className={cn(
        "theme-green group top-0 z-40 border-b bg-background text-foreground transition-colors duration-300",
        isHome ? "fixed inset-x-0" : "sticky",
        "data-[overlay=true]:border-transparent data-[overlay=true]:bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
