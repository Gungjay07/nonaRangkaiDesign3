import Link from "next/link";
import { HoverGallery } from "@/components/shared/hover-gallery";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

/** LV-style listing cell: tall photo panel, photos cycle on hover. */
export function CatalogCard({ product, note, priority }: { product: Product; note: string; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col transition-[transform,translate,scale,rotate,opacity] duration-200 ease-out active:scale-[0.985] motion-reduce:active:scale-100 motion-reduce:active:opacity-75">
      <HoverGallery
        images={product.images}
        variant="photo"
        priority={priority}
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="aspect-[4/5] bg-muted"
      />
      <div className="px-3 pt-3 pb-5 sm:px-4">
        <h2 className="font-sans text-sm leading-snug font-normal">
          <Link href={`/catalog/${product.slug}`} className="transition-colors duration-300 after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {product.name}
            </span>
          </Link>
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{note}</p>
        {product.price ? <p className="mt-1.5 font-sans text-sm font-medium">{formatPrice(product.price)}</p> : null}
      </div>
    </article>
  );
}
