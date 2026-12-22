import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";
import { CatalogCard } from "@/components/catalog/catalog-card";
import { AccordionItem } from "@/components/product/accordion";
import { MediaGallery } from "@/components/product/media-gallery";
import { ReadMore } from "@/components/product/read-more";
import { ContactTrigger } from "@/components/shared/contact-trigger";
import { ProductStickyBar } from "@/components/product/sticky-bar";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { getCategoryLabel, getProduct, getRelatedProducts, publishedProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";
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
    description: `${product.name}: ${product.shortDescription} Ask us about details and availability on WhatsApp.`,
    alternates: { canonical: `/catalog/${product.slug}` },
    openGraph: { images: [{ url: product.images[0].src, alt: product.images[0].alt }] },
  };
}


export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const [main] = product.images;
  const category = getCategoryLabel(product.category);
  const priceNote = product.price ? formatPrice(product.price) : "Contact us for a quote";
  const message = productMessage(product.name);

  return (
    <article>
      <div className="grid lg:grid-cols-2 lg:items-start">
        {/* Photo half: stacked full-height photos scroll past while the info column stays pinned. */}
        <MediaGallery images={product.images} variant="product" label={product.name} />

        <div className="flex items-center justify-center px-4 py-12 sm:px-6 lg:sticky lg:top-14 lg:h-[calc(100svh-3.5rem)] lg:overflow-y-auto lg:px-10">
          <div className="w-full max-w-sm">
            <p className="text-sm text-muted-foreground">{category}</p>
            <h1 className="mt-1 text-[2.25rem] leading-tight">{product.name}</h1>
            <p className="mt-2 font-sans text-lg font-medium">{priceNote}</p>

            <Link
              href={`/catalog?category=${product.category}`}
              className="mt-8 flex min-h-14 items-center justify-between border-y text-sm transition-colors hover:text-primary"
            >
              <span className="font-medium">Category</span>
              <span className="flex items-center gap-1 text-muted-foreground">
                {category}
                <ChevronRightIcon aria-hidden="true" className="size-4" />
              </span>
            </Link>

            <div id="main-cta" className="mt-6">
              <WhatsAppCTA message={message} size="lg" className="w-full">
                Ask on WhatsApp
              </WhatsAppCTA>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Have a question about this arrangement?{" "}
              <ContactTrigger className="text-foreground underline underline-offset-4 hover:text-primary">
                Contact us
              </ContactTrigger>
              .
            </p>

            <ReadMore className="mt-8">
              <p>{product.description}</p>
              <p>
                The photo shows an example of {product.name}. Size, colours, and flower availability are confirmed on WhatsApp before you order.
              </p>
            </ReadMore>

            <div className="mt-6 divide-y border-y">
              <AccordionItem title="How to order">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Tap the WhatsApp button above. The message already names {product.name}; add what the occasion is and when you need it.
                </p>
              </AccordionItem>
              <AccordionItem title="Arrangement details">
                <dl className="text-sm">
                  <div className="flex justify-between gap-4 py-1.5">
                    <dt className="text-muted-foreground">Category</dt>
                    <dd>{category}</dd>
                  </div>
                  {product.specifications?.map((s) => (
                    <div key={s.label} className="flex justify-between gap-4 py-1.5">
                      <dt className="text-muted-foreground">{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-4 py-1.5">
                    <dt className="text-muted-foreground">Price</dt>
                    <dd>{priceNote}</dd>
                  </div>
                </dl>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>

      <ProductStickyBar
        targetId="main-cta"
        name={product.name}
        note={priceNote}
        image={{ src: main.src, alt: main.alt }}
        cta={
          <WhatsAppCTA message={message} size="sm">
            Ask on WhatsApp
          </WhatsAppCTA>
        }
      />

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="border-t pt-16 lg:pt-20">
          <h2 id="related-title" className="text-center text-[clamp(1.75rem,3vw,2.5rem)]">
            Related <em>arrangements</em>
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 lg:gap-x-5 lg:gap-y-12 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <CatalogCard product={p} note={getCategoryLabel(p.category)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <nav aria-label="Breadcrumb" className="border-t">
        <ol className="container-page flex flex-wrap items-center gap-x-2 py-5 text-sm">
          <li>
            <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">
              Nona Rangkai
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <Link href="/catalog" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">
              Catalogue
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <Link href={`/catalog?category=${product.category}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">
              {category}
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li aria-current="page" className="text-muted-foreground">
            {product.name}
          </li>
        </ol>
      </nav>
    </article>
  );
}
