"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Slim product bar that slides in under the header once the main WhatsApp button scrolls out of view,
 * so the action stays one tap away on a long page.
 */
export function ProductStickyBar({
  targetId,
  name,
  note,
  image,
  cta,
}: {
  targetId: string;
  name: string;
  note: string;
  image: { src: string; alt: string };
  cta: ReactNode;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={cn(
        "fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top))] z-30 border-b bg-background transition-[transform,translate,scale,rotate,opacity] duration-300 lg:top-14",
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
      )}
    >
      <div className="container-page flex items-center gap-3 py-2">
        <div className="relative size-12 shrink-0 overflow-hidden bg-muted">
          <Image src={image.src} alt="" fill sizes="48px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{note}</p>
        </div>
        <div className="shrink-0">{cta}</div>
      </div>
    </div>
  );
}
