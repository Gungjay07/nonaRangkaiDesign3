"use client";

import { HeartIcon } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/utils";

/** Heart toggle. Pops when saved; the label always says what pressing it will do. */
export function WishlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const saved = has(slug);
  const [pop, setPop] = useState(0);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Hapus ${name} dari wishlist` : `Simpan ${name} ke wishlist`}
      onClick={() => {
        if (!saved) setPop((n) => n + 1);
        toggle(slug);
      }}
      className={cn(
        "relative z-10 inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:text-primary",
        className,
      )}
    >
      <HeartIcon
        key={pop}
        aria-hidden="true"
        className={cn("size-5 transition-[fill,color] duration-200", saved && "fill-primary text-primary", pop > 0 && saved && "heart-pop")}
      />
      {pop > 0 && saved ? <span key={`ring-${pop}`} aria-hidden="true" className="heart-ring" /> : null}
    </button>
  );
}
