"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

export type HeroSlide = {
  slug: string;
  lead: string;
  accent: string;
  occasion: string;
  venue: string;
  image: ProductImage;
};

/**
 * Full-bleed, full-height scroll-snap carousel. The headline and caption follow the active slide.
 * Swipe, trackpad, and keyboard scrolling are native. No autoplay, so nothing moves on its own.
 */
export function HeroSlider({ slides, actions }: { slides: HeroSlide[]; actions: ReactNode }) {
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
      className="relative h-svh min-h-[34rem] min-w-0"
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
              src={s.image.src}
              alt={s.image.alt}
              fill
              priority={i === 0}
              quality={85}
              sizes="100vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      {/* Scrims (purpose: keep white text above 4.5:1 on any photo), kept to the edges the text uses. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(41,37,34,0.76)_0%,rgba(41,37,34,0.7)_11%,rgba(41,37,34,0)_24%,rgba(41,37,34,0)_30%,rgba(41,37,34,0.84)_56%,rgba(41,37,34,0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(41,37,34,0.7)_0%,rgba(41,37,34,0.45)_40%,rgba(41,37,34,0)_70%)] lg:block"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10">
        <div className="container-page text-white">
          <div key={current.slug} className="hero-text-in">
            <p className="pointer-events-auto text-sm text-white/90 sm:text-base">
              {current.occasion} · {current.venue}
            </p>
            <h1
              id="hero-title"
              className="pointer-events-auto mt-3 max-w-3xl text-[clamp(2.5rem,5.6vw,5rem)] leading-[1.02] [&_em]:text-white"
            >
              {current.lead} <em>{current.accent}</em>
            </h1>
          </div>
          <div className="pointer-events-auto mt-7 flex gap-7">{actions}</div>
        </div>
      </div>

      <div className="container-page absolute inset-x-0 bottom-3 z-10 flex items-center justify-between gap-4 text-white">
        <Link
          href={`/portfolio/${current.slug}`}
          aria-live="polite"
          className="inline-flex min-h-11 items-center text-sm underline underline-offset-4 hover:opacity-80"
        >
          Lihat project ini
          <span className="sr-only">: {current.venue}</span>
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
