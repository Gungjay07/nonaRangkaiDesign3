"use client";

import Link from "next/link";
import { HeartIcon } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";

/** Header heart: count badge bumps each time the wishlist changes. */
export function WishlistLink() {
  const { items } = useWishlist();
  const count = items.length;
  return (
    <Link
      href="/wishlist"
      aria-label={count > 0 ? `Wishlist, ${count} rangkaian` : "Wishlist"}
      className="relative inline-flex size-11 items-center justify-center transition-opacity hover:opacity-70"
    >
      <HeartIcon aria-hidden="true" className={count > 0 ? "size-5 fill-current" : "size-5"} />
      {count > 0 ? (
        <span
          key={count}
          aria-hidden="true"
          className="badge-bump absolute top-1.5 right-1 flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[0.65rem] leading-4 font-medium text-primary-foreground"
        >
          {count}
        </span>
      ) : null}
    </Link>
  );
}
