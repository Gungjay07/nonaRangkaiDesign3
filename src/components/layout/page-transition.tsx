"use client";

import { useEffect, useState, type ReactNode } from "react";

// Module scope survives client navigations but starts fresh on every full page load.
const session = { navigated: false };

/**
 * Fades the page in on client-side navigation only. The first load is never faded, so the hero
 * paints immediately instead of flashing the white page background.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const [animate] = useState(() => typeof window !== "undefined" && session.navigated);
  useEffect(() => {
    session.navigated = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
