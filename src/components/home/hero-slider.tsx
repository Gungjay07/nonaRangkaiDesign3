"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlideData } from "@/data/hero";
import { cn } from "@/lib/utils";

/** Two lines as in the Canva template: everything before the last word, then the last word. */
function splitTitle(title: string) {
  const at = title.lastIndexOf(" ");
  return at < 0 ? [title, ""] : [title.slice(0, at), title.slice(at + 1)];
}

/* Through a custom property so breakpoint classes can still override the crop. */
function focusStyle(focus?: string) {
  return focus ? ({ "--focus": focus } as React.CSSProperties) : undefined;
}

/**
 * Full-bleed, full-height scroll-snap carousel, one slide per service. The title, tagline, and button
 * follow the active slide, and each photo links to the same page as its button.
 * Swipe, trackpad, and keyboard scrolling are native; the centred dashes also jump to a slide.
 * No autoplay, so nothing moves on its own.
 */
export function HeroSlider({ slides }: { slides: HeroSlideData[] }) {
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

  function goTo(i: number) {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  const current = slides[index];
  const [line1, line2] = splitTitle(current.title);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Nona Rangkai services"
      className="relative h-svh min-h-[34rem] min-w-0 supports-[height:100lvh]:h-lvh"
    >
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Service slides, swipe or scroll sideways"
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <li
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            className="relative h-full w-full shrink-0 snap-start"
          >
            <Link href={s.cta.href} tabIndex={-1} aria-hidden="true" className="absolute inset-0 block bg-[#292522]">
              <Image
                src={s.image.src}
                alt=""
                fill
                priority={i === 0}
                quality={90}
                sizes="100vw"
                className="object-cover [object-position:var(--focus,50%_50%)]"
                style={focusStyle(s.focus)}
              />
            </Link>
          </li>
        ))}
      </ul>

      {/*
        Scrims (purpose: keep white text above 4.5:1 on any photo), kept to the edges the text uses.
        Phones: the copy spans the width, so the shade runs across the bottom. Desktop: the copy sits
        bottom-left, so the shade stays there and the flowers on the right are left clear.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(41,37,34,0.6)_0%,rgba(41,37,34,0)_16%,rgba(41,37,34,0)_38%,rgba(41,37,34,0.72)_60%,rgba(41,37,34,0.85)_100%)] lg:bg-[linear-gradient(to_bottom,rgba(41,37,34,0.5)_0%,rgba(41,37,34,0)_14%,rgba(41,37,34,0)_50%,rgba(41,37,34,0.5)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(41,37,34,0.8)_0%,rgba(41,37,34,0.75)_38%,rgba(41,37,34,0)_62%)] lg:block"
      />

      {/* 100lvh - 100dvh = space currently taken by browser toolbars; lift the copy above them. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 supports-[height:100lvh]:bottom-[calc(4rem+100lvh-100dvh+env(safe-area-inset-bottom))]">
        <div className="container-page text-white max-sm:px-10">
          <div key={current.id} className="hero-text-in">
            <h1 id="hero-title" className="pointer-events-auto text-[clamp(2.5rem,10vw,5.5rem)] leading-[1.35]">
              <span className="block">{line1}</span>
              {line2 ? <span className="block">{line2}</span> : null}
            </h1>
            <p className="mt-2 text-[clamp(1.375rem,2.2vw,1.75rem)]">{current.tagline}</p>
          </div>
          <Link
            href={current.cta.href}
            className="pointer-events-auto mt-8 flex min-h-16 w-full items-center justify-center rounded-md border-[1.5px] border-white font-display text-lg text-white transition-colors hover:bg-white hover:text-primary active:bg-white/80 sm:max-w-sm"
          >
            {current.cta.label}
            <span className="sr-only">: {current.title}</span>
          </Link>
        </div>
      </div>

      {/* Slide dashes, centred under the copy. */}
      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center text-white supports-[height:100lvh]:bottom-[calc(0.75rem+100lvh-100dvh+env(safe-area-inset-bottom))]">
        <div className="flex">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1} of ${slides.length}: ${s.title}`}
              aria-current={i === index ? "true" : undefined}
              className="group/dash flex h-11 w-[2.875rem] items-center justify-center"
            >
              {/* As in the Canva template: the current dash is brand green, the others white. */}
              <span className={cn("h-[3px] w-9 transition-colors duration-300", i === index ? "bg-[#26382d]" : "bg-white group-hover/dash:bg-white/70")} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
