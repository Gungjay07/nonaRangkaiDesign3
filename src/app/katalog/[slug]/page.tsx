import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/catalog/product-grid";
import { PageBreadcrumb } from "@/components/shared/breadcrumb";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { WishlistButton } from "@/components/wishlist/wishlist-button";
import { getCategoryLabel, getProduct, getRelatedProducts, publishedProducts } from "@/data/products";
import { productMessage } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.name}: ${product.shortDescription} Tanyakan detail dan ketersediaan lewat WhatsApp.`,
    alternates: { canonical: `/katalog/${product.slug}` },
    openGraph: { images: [{ url: product.images[0].src, alt: product.images[0].alt }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const [main, ...gallery] = product.images;

  return (
    <article className="container-page pt-8 pb-24 lg:pt-12 lg:pb-32">
      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Katalog", href: "/katalog" },
          { label: product.name },
        ]}
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
            <Image
              src={main.src}
              alt={main.alt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="photo-blend object-contain p-8"
            />
          </div>
          {gallery.length > 0 ? (
            <ul className="mt-4 grid grid-cols-4 gap-3">
              {gallery.map((img) => (
                <li key={img.src} className="relative aspect-square overflow-hidden rounded-md bg-muted">
                  <Image src={img.src} alt={img.alt} fill sizes="12vw" className="photo-blend object-contain p-2" />
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
          <p className="text-muted-foreground">{getCategoryLabel(product.category)}</p>
          <h1 className="mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)]">{product.name}</h1>
          <p className="mt-6 max-w-prose text-lg">{product.description}</p>

          {product.specifications?.length ? (
            <dl className="mt-8 divide-y border-y">
              {product.specifications.map((s) => (
                <div key={s.label} className="grid grid-cols-3 gap-4 py-3">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="col-span-2">{s.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <p className="mt-8 font-display text-3xl">
            {product.price ? `Rp${product.price.toLocaleString("id-ID")}` : "Hubungi kami untuk penawaran"}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <WhatsAppCTA message={productMessage(product.name)} size="lg" className="flex-1 sm:flex-none">
              Tanya {product.name} via WhatsApp
            </WhatsAppCTA>
            <WishlistButton slug={product.slug} name={product.name} className="size-12 rounded-md border border-input" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Pesan otomatis menyebut nama produk. Ukuran, warna, dan ketersediaan dikonfirmasi lewat percakapan.
          </p>
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="terkait-title" className="mt-24 lg:mt-32">
          <h2 id="terkait-title" className="text-[clamp(1.75rem,3vw,2.5rem)]">
            Rangkaian <em>terkait</em>
          </h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      ) : null}
    </article>
  );
}
