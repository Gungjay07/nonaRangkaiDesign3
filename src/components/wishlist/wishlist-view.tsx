"use client";

import Image from "next/image";
import Link from "next/link";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { getCategoryLabel } from "@/data/products";
import { useWishlist } from "@/lib/wishlist";
import type { Product } from "@/types";

export function WishlistView({ products }: { products: Product[] }) {
  const { items, remove, clear } = useWishlist();
  const saved = items.map((slug) => products.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p));

  if (saved.length === 0) {
    return (
      <div className="mt-12 max-w-xl rounded-md border border-dashed border-input bg-card p-8">
        <h2 className="text-3xl">Belum ada rangkaian yang disimpan.</h2>
        <p className="mt-3 text-muted-foreground">
          Tekan ikon hati di katalog untuk menyimpan rangkaian yang Anda suka. Daftarnya tersimpan di browser ini.
        </p>
        <Link href="/katalog" className={`${buttonVariants({ variant: "outline" })} mt-6`}>
          Buka katalog
        </Link>
      </div>
    );
  }

  const message = `Halo Nona Rangkai, saya tertarik dengan rangkaian berikut: ${saved.map((p) => p.name).join(", ")}. Boleh minta informasi lebih lanjut?`;

  return (
    <div className="mt-12">
      <p role="status" className="text-sm text-muted-foreground">
        {saved.length} rangkaian tersimpan di browser ini
      </p>
      <ul className="mt-6 divide-y border-y">
        {saved.map((p) => (
          <li key={p.id} className="flex items-center gap-4 py-4 sm:gap-6">
            <Link href={`/katalog/${p.slug}`} className="relative size-24 shrink-0 overflow-hidden bg-muted sm:size-28">
              <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="112px" className="photo-blend object-contain p-2" />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-muted-foreground">{getCategoryLabel(p.category)}</p>
              <Link href={`/katalog/${p.slug}`} className="mt-1 block font-display text-2xl leading-tight hover:text-primary">
                {p.name}
              </Link>
            </div>
            <button
              type="button"
              onClick={() => remove(p.slug)}
              className="inline-flex min-h-11 shrink-0 items-center px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
            >
              Hapus<span className="sr-only"> {p.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <WhatsAppCTA message={message} size="lg">
          Tanya semua via WhatsApp
        </WhatsAppCTA>
        <button
          type="button"
          onClick={clear}
          className="inline-flex min-h-11 items-center px-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
        >
          Kosongkan wishlist
        </button>
      </div>
    </div>
  );
}
