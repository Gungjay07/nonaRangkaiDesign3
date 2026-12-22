import type { Product, ProductCategory } from "@/types";

/*
  Real Nona Rangkai product photos, one per product, exported from the owner's Canva catalogs.
  Names are neutral ("Vase Arrangement 01") because no product names were supplied; no prices are
  published. TODO (owner): rename products, add prices or details in `specifications` when ready.
*/

export const productCategories: { slug: ProductCategory; label: string; blurb: string }[] = [
  { slug: "vase", label: "Vase Arrangement", blurb: "Flowers arranged in a vase, for a table, a living room, or a message." },
  { slug: "bloombox", label: "Bloom Box", blurb: "Flowers arranged in a box, easy to carry as a gift." },
  { slug: "rattan", label: "Rattan Arrangement", blurb: "Flowers arranged in a rattan basket." },
  { slug: "standing", label: "Standing Arrangement", blurb: "Standing flower arrangements for messages and events." },
  { slug: "bouquet", label: "Bouquet", blurb: "Hand-tied bouquets for gifts, graduations, and birthdays." },
  { slug: "wedding-bouquet", label: "Wedding Bouquet", blurb: "Bouquets for the bride on the wedding day." },
];

const blurbs = Object.fromEntries(productCategories.map((c) => [c.slug, c])) as Record<
  ProductCategory,
  (typeof productCategories)[number]
>;

/* Shown on the home page "Selected arrangements" row, one from each of several categories. */
const FEATURED = new Set(["vase-arrangement-02", "bloom-box-06", "wedding-bouquet-05", "rattan-arrangement-09", "bouquet-02", "standing-arrangement-04"]);

function build(category: ProductCategory, count: number): Product[] {
  const { label, blurb } = blurbs[category];
  return Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    const name = `${label} ${n}`;
    const slug = `${label.toLowerCase().replace(/\s+/g, "-")}-${n}`;
    return {
      id: slug,
      slug,
      name,
      category,
      shortDescription: blurb,
      description: `${name}. ${blurb}`,
      images: [
        {
          src: `/images/products/${category}/${category}-${n}.webp`,
          width: 1080,
          height: 1350,
          alt: `${name}, a Nona Rangkai flower arrangement`,
        },
      ],
      featured: FEATURED.has(slug),
      published: true,
    };
  });
}

export const products: Product[] = [
  ...build("vase", 48),
  ...build("bloombox", 14),
  ...build("rattan", 15),
  ...build("standing", 14),
  ...build("bouquet", 11),
  ...build("wedding-bouquet", 28),
];

export const publishedProducts = products.filter((p) => p.published);
export const featuredProducts = publishedProducts.filter((p) => p.featured);

export function getProduct(slug: string) {
  return publishedProducts.find((p) => p.slug === slug);
}

export function getCategoryLabel(slug: ProductCategory) {
  return productCategories.find((c) => c.slug === slug)?.label ?? slug;
}

export function getRelatedProducts(product: Product, limit = 4) {
  return publishedProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}
