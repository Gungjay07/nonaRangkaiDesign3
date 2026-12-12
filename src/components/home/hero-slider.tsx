"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  slug: string;
  title: string;
  category: string;
  src: string;
  alt: string;
};

/**
 * Full-bleed, full-height scroll-snap carousel. Swipe, trackpad, and keyboard scrolling are native.
 * No autoplay, so nothing moves on its own (no pause control needed).
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    setIndex(Math.min(slides.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))));
  }, [slides.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  function go(delta: number) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: (index + delta) * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }

  const current = slides[index];
  const arrow =
    "hidden size-11 items-center justify-center rounded-md border border-white/70 text-white transition-colors hover:bg-white/15 disabled:opacity-40 disabled:hover:bg-transparent sm:inline-flex";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Karya Nona Rangkai"
      className="relative h-svh max-h-[64rem] min-h-[34rem] min-w-0"
    >
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Slide karya, geser atau gunakan tombol panah"
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <li
            key={s.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${slides.length}`}
            className="relative h-full w-full shrink-0 snap-start"
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      {/* Current project link, position ticks, and (sm and up) arrow buttons, pinned to the photo's bottom edge */}
      <div className="container-page absolute inset-x-0 bottom-3 z-10 flex items-center justify-between gap-4 text-white">
        <Link
          href={`/portfolio/${current.slug}`}
          aria-live="polite"
          className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:opacity-80"
        >
          {current.title}
        </Link>
        <div className="flex items-center gap-4">
          <div aria-hidden="true" className="flex gap-1.5">
            {slides.map((s, i) => (
              <span key={s.slug} className={cn("h-0.5 w-6 transition-colors", i === index ? "bg-white" : "bg-white/40")} />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Slide sebelumnya" className={arrow}>
              <ChevronLeftIcon aria-hidden="true" className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} disabled={index >= slides.length - 1} aria-label="Slide berikutnya" className={arrow}>
              <ChevronRightIcon aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
