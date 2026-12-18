import Image from "next/image";
import Link from "next/link";
import { WishlistButton } from "@/components/wishlist/wishlist-button";
import { getCategoryLabel } from "@/data/products";
import type { Product } from "@/types";

export function ProductCard({ product, sizes }: { product: Product; sizes?: string }) {
  const [image] = product.images;
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 22vw, (min-width: 640px) 33vw, 50vw"}
          className="photo-blend object-contain p-5 transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <WishlistButton slug={product.slug} name={product.name} className="absolute top-1 right-1" />
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted-foreground">{getCategoryLabel(product.category)}</p>
        <h3 className="mt-1 text-2xl leading-tight">
          <Link
            href={`/katalog/${product.slug}`}
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.95rem] text-muted-foreground">{product.shortDescription}</p>
        {product.price ? (
          <p className="mt-2 text-sm font-medium">
            Rp{product.price.toLocaleString("id-ID")}
          </p>
        ) : null}
        <span aria-hidden="true" className="mt-3 inline-block border-b border-primary pb-0.5 text-sm font-medium text-primary">
          Lihat Detail
        </span>
      </div>
    </article>
  );
}
