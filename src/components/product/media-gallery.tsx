"use client";

import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

type Variant = "product" | "photo";

/**
 * LV-style gallery. Desktop: photos stack at full viewport height so scrolling the page walks
 * through them while the info column stays pinned. Phone: a swipeable strip. Any photo opens a
 * full-screen viewer with click/tap-to-zoom and pan.
 */
export function MediaGallery({ images, variant, label }: { images: ProductImage[]; variant: Variant; label: string }) {
  const [active, setActive] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const n = images.length;
  const panel = variant === "product" ? "bg-muted" : "bg-secondary";

  // Desktop: which stacked photo is mostly in view.
  useEffect(() => {
    const list = listRef.current;
    if (!list || n < 2) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
      },
      { threshold: 0.55 },
    );
    list.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, [n]);

  // Phone: strip position.
  useEffect(() => {
    const el = stripRef.current;
    if (!el || n < 2) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setMobileIndex(Math.round(el.scrollLeft / el.clientWidth)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [n]);

  function scrollToPhoto(i: number) {
    const li = listRef.current?.querySelector<HTMLElement>(`li[data-index="${i}"]`);
    li?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const media = (img: ProductImage, i: number) =>
    variant === "product" ? (
      // Whole photo, never cropped: the maker's mark sits at the bottom edge of every product shot.
      <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
    ) : (
      <Image src={img.src} alt={img.alt} fill priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    );

  return (
    <>
      {/* Desktop stack */}
      <div className="relative hidden lg:block">
        <ul ref={listRef}>
          {images.map((img, i) => (
            <li key={img.src} data-index={i} className={cn("relative h-[calc(100svh-3.5rem)] scroll-mt-14", panel)}>
              <button
                type="button"
                onClick={() => setViewer(i)}
                aria-label={`Enlarge photo ${i + 1} of ${n}`}
                className="absolute inset-0 flex cursor-zoom-in items-center justify-center"
              >
                {media(img, i)}
              </button>
            </li>
          ))}
        </ul>
        {n > 1 ? (
          <div className="pointer-events-none absolute inset-y-0 left-6">
            <div className="pointer-events-auto sticky top-1/2 flex -translate-y-1/2 flex-col gap-1">
              {images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => scrollToPhoto(i)}
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={i === active ? "true" : undefined}
                  className="group flex h-6 w-6 items-center justify-center"
                >
                  <span
                    className={cn(
                      "block w-px transition-all duration-300",
                      variant === "photo" ? "bg-white" : "bg-foreground",
                      i === active ? "h-5 opacity-100" : "h-2.5 opacity-40 group-hover:opacity-80",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Phone strip */}
      <div className="relative lg:hidden">
        <ul
          ref={stripRef}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <li key={img.src} className={cn("relative aspect-[4/5] w-full shrink-0 snap-start", variant === "photo" && "sm:aspect-[5/4]", panel)}>
              <button
                type="button"
                onClick={() => setViewer(i)}
                aria-label={`Enlarge photo ${i + 1} of ${n}`}
                className="absolute inset-0 flex items-center justify-center"
              >
                {media(img, i)}
              </button>
            </li>
          ))}
        </ul>
        {n > 1 ? (
          <p
            aria-live="polite"
            className={cn(
              "absolute right-3 bottom-3 rounded-sm px-2 py-0.5 text-xs",
              variant === "photo" ? "bg-black/55 text-white" : "bg-background/90 text-foreground",
            )}
          >
            {mobileIndex + 1} / {n}
          </p>
        ) : null}
      </div>

      <Viewer images={images} index={viewer} onIndex={setViewer} label={label} variant={variant} />
    </>
  );
}

function Viewer({
  images,
  index,
  onIndex,
  label,
  variant,
}: {
  images: ProductImage[];
  index: number | null;
  onIndex: (i: number | null) => void;
  label: string;
  variant: Variant;
}) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const n = images.length;
  const open = index !== null;
  const img = open ? images[index] : null;

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setZoom(false);
      onIndex((index + d + n) % n);
    },
    [index, n, onIndex],
  );

  function point(clientX: number, clientY: number, el: HTMLElement) {
    const r = el.getBoundingClientRect();
    setOrigin(`${((clientX - r.left) / r.width) * 100}% ${((clientY - r.top) / r.height) * 100}%`);
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        if (!o) {
          setZoom(false);
          onIndex(null);
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          onKeyDown={(e) => {
            if (n > 1 && e.key === "ArrowRight") go(1);
            if (n > 1 && e.key === "ArrowLeft") go(-1);
          }}
          className="fixed inset-0 z-50 flex flex-col outline-none transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-4 sm:px-8">
            <Dialog.Title className="truncate text-sm">
              {label}
              {n > 1 && index !== null ? <span className="ml-3 text-muted-foreground">{index + 1} / {n}</span> : null}
            </Dialog.Title>
            <Dialog.Close className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm hover:text-primary">
              Close
              <XIcon aria-hidden="true" className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Click or tap the photo to zoom, then move to see details. Use the left and right arrows to change photos.
          </Dialog.Description>

          <div className={cn("relative min-h-0 flex-1 overflow-hidden", variant === "product" ? "bg-muted" : "bg-background")}>
            {img ? (
              <button
                type="button"
                aria-label={zoom ? "Zoom out" : "Zoom in"}
                aria-pressed={zoom}
                onClick={(e) => {
                  point(e.clientX, e.clientY, e.currentTarget);
                  setZoom((z) => !z);
                }}
                onMouseMove={(e) => zoom && point(e.clientX, e.clientY, e.currentTarget)}
                onTouchMove={(e) => zoom && point(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget)}
                className={cn("absolute inset-0 touch-none", zoom ? "cursor-zoom-out" : "cursor-zoom-in")}
              >
                <span
                  className="absolute inset-4 block transition-transform duration-300 ease-out motion-reduce:duration-150 sm:inset-8"
                  style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}
                >
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    fill
                    quality={85}
                    sizes="100vw"
                    className="object-contain"
                  />
                </span>
              </button>
            ) : null}
            {n > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 hover:bg-background"
                >
                  <ChevronLeftIcon aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 hover:bg-background"
                >
                  <ChevronRightIcon aria-hidden="true" className="size-5" />
                </button>
              </>
            ) : null}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
