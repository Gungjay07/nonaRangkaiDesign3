"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

/* Slow enough to look at each photo; the crossfade overlaps most of the gap. */
const INTERVAL = 1800;

/**
 * Card photo that cycles while hovered, focused, or (on touch screens) centred in the viewport: the next photo shows on enter, then advances
 * every INTERVAL ms, and resets to the first on leave. No buttons. Extra photos only mount after the
 * first hover, so listings stay light. Under reduced motion it still crossfades, without the zoom.
 */
export function HoverGallery({
  images,
  variant,
  sizes,
  priority,
  className,
  children,
}: {
  images: ProductImage[];
  variant: "product" | "photo";
  sizes: string;
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [armed, setArmed] = useState(false);
  // True while hovered / focused / centred on touch: drives the slow zoom, even for single-photo cards.
  const [active, setActive] = useState(false);
  const timer = useRef<number | null>(null);
  const n = images.length;

  const stop = useCallback(() => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    setIndex(0);
    setActive(false);
  }, []);

  const start = useCallback(() => {
    setActive(true);
    if (n < 2 || timer.current !== null) return;
    setArmed(true);
    setIndex(1);
    timer.current = window.setInterval(() => setIndex((i) => (i + 1) % n), INTERVAL);
  }, [n]);

  // Listen on the whole card: its stretched title link covers the photo, so hover never reaches us directly.
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const card = root.current?.closest("article") ?? root.current;
    if (!card) return;
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && start();
    const focusOut = (e: FocusEvent) => {
      if (!card.contains(e.relatedTarget as Node | null)) stop();
    };
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", stop);
    card.addEventListener("focusin", start);
    card.addEventListener("focusout", focusOut);

    // Touch screens have no hover: cycle while the card sits in the middle band of the screen instead.
    let io: IntersectionObserver | null = null;
    if (window.matchMedia("(hover: none)").matches) {
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), {
        rootMargin: "-35% 0px -35% 0px",
      });
      io.observe(card);
    }
    return () => {
      io?.disconnect();
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", stop);
      card.removeEventListener("focusin", start);
      card.removeEventListener("focusout", focusOut);
      if (timer.current !== null) window.clearInterval(timer.current);
    };
  }, [start, stop]);

  const shown = armed ? images : images.slice(0, 1);

  return (
    // overflow-hidden: waiting photos sit at scale 1.04, which must not widen the page.
    <div ref={root} data-active={active} className={cn("group/gallery relative overflow-hidden", className)}>
      {shown.map((img, i) => (
        <Image
          key={img.src}
          src={img.src}
          alt={i === 0 ? img.alt : ""}
          aria-hidden={i === 0 ? undefined : true}
          fill
          priority={priority && i === 0}
          sizes={sizes}
          className={cn(
            "transition-[opacity,scale] duration-[800ms,1600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-opacity motion-reduce:duration-700",
            variant === "product" ? "photo-blend object-contain p-[14%]" : "object-cover",
            // Showing photo: slow 1.04 zoom while active (small enough to keep the bottom watermark in frame).
            i === index
              ? "scale-100 opacity-100 group-data-[active=true]/gallery:scale-[1.04] motion-reduce:group-data-[active=true]/gallery:scale-100"
              : "scale-[1.04] opacity-0 motion-reduce:scale-100",
          )}
        />
      ))}
      {children}
    </div>
  );
}
