import type { Product, ProductCategory, ProductImage } from "@/types";

/*
  TODO (owner): product names, counts and descriptions below were derived from the photo file names
  and what is visible in each photo. Confirm or correct them. No prices are published
  (set `price` per product once approved). Photos are small, replace with higher resolution files.
*/

export const productCategories: { slug: ProductCategory; label: string; blurb: string }[] = [
  {
    slug: "hand-bouquet",
    label: "Hand Bouquet",
    blurb: "Buket genggam untuk hadiah, wisuda, ulang tahun, dan momen yang ingin diingat.",
  },
  {
    slug: "rangkaian-vas",
    label: "Rangkaian Vas",
    blurb: "Rangkaian siap taruh di meja, ruang tamu, atau meja resepsi.",
  },
];

function photo(file: string, width: number, height: number, alt: string): ProductImage {
  return { src: `/images/products/${file}.webp`, width, height, alt };
}

function product(
  p: Omit<Product, "id" | "images" | "published" | "description"> & {
    file: string;
    width: number;
    height: number;
    alt: string;
    description?: string;
  },
): Product {
  const { file, width, height, alt, description, ...rest } = p;
  return {
    ...rest,
    id: p.slug,
    description: description ?? p.shortDescription,
    images: [photo(file, width, height, alt)],
    published: true,
  };
}

export const products: Product[] = [
  product({
    slug: "hand-bouquet-mawar-merah-50",
    name: "Hand Bouquet Mawar Merah 50",
    category: "hand-bouquet",
    shortDescription: "Mawar merah padat dalam bungkus goni dengan pita merah.",
    featured: false,
    file: "h-mawar-merah-50",
    width: 542,
    height: 720,
    alt: "Hand bouquet mawar merah dalam bungkus goni dengan pita merah",
  }),
  product({
    slug: "hand-bouquet-mawar-putih-100",
    name: "Hand Bouquet Mawar Putih 100",
    category: "hand-bouquet",
    shortDescription: "Mawar putih dalam jumlah besar, dibungkus goni dengan pita putih.",
    featured: false,
    file: "h-mawar-putih-100",
    width: 617,
    height: 720,
    alt: "Hand bouquet mawar putih dalam bungkus goni dengan pita putih",
  }),
  product({
    slug: "mawar-merah-10",
    name: "Mawar Merah 10",
    category: "hand-bouquet",
    shortDescription: "Buket mawar merah ukuran ringkas, bungkus goni dan pita merah.",
    featured: false,
    file: "p-mawar-merah-10",
    width: 438,
    height: 720,
    alt: "Buket sepuluh mawar merah dalam bungkus goni dengan pita merah",
  }),
  product({
    slug: "mawar-merah-25",
    name: "Mawar Merah 25",
    category: "hand-bouquet",
    shortDescription: "Buket mawar merah ukuran sedang, bungkus goni dan pita merah.",
    featured: false,
    file: "p-mawar-merah-25",
    width: 555,
    height: 720,
    alt: "Buket mawar merah dalam bungkus goni dengan pita merah",
  }),
  product({
    slug: "mawar-putih-50",
    name: "Mawar Putih 50",
    category: "hand-bouquet",
    shortDescription: "Mawar putih dalam bungkus goni dengan pita putih.",
    featured: true,
    file: "p-mawar-putih-50",
    width: 540,
    height: 720,
    alt: "Buket mawar putih dalam bungkus goni dengan pita putih",
  }),
  product({
    slug: "mawar-pink-putih",
    name: "Mawar Pink dan Putih",
    category: "hand-bouquet",
    shortDescription: "Mawar pink dan putih dengan bunga pengisi kecil, kertas pembungkus pink.",
    featured: false,
    file: "p-mawar-pink-putih",
    width: 431,
    height: 371,
    alt: "Buket mawar pink dan putih dengan kertas pembungkus pink",
  }),
  product({
    slug: "garden-rose",
    name: "Garden Rose Peach",
    category: "hand-bouquet",
    shortDescription: "Garden rose warna peach dengan daun hijau, disusun lepas.",
    featured: true,
    file: "p-garden-rose",
    width: 352,
    height: 387,
    alt: "Rangkaian garden rose warna peach dengan daun hijau",
  }),
  product({
    slug: "calla-putih",
    name: "Calla Putih",
    category: "hand-bouquet",
    shortDescription: "Calla putih dalam bungkus kertas emas dengan pita cokelat.",
    featured: false,
    file: "p-calla",
    width: 272,
    height: 437,
    alt: "Buket calla putih dalam bungkus kertas emas dengan pita cokelat",
  }),
  product({
    slug: "lily-putih",
    name: "Lily Putih",
    category: "hand-bouquet",
    shortDescription: "Lily putih dengan tangkai panjang, diikat sederhana.",
    featured: false,
    file: "p-lily-putih",
    width: 659,
    height: 720,
    alt: "Buket lily putih bertangkai panjang",
  }),
  product({
    slug: "tulip-pink",
    name: "Tulip Pink",
    category: "hand-bouquet",
    shortDescription: "Tulip pink dengan pita merah.",
    featured: true,
    file: "p-tulip-pink",
    width: 366,
    height: 350,
    alt: "Buket tulip pink dengan pita merah",
  }),
  product({
    slug: "tulip-merah",
    name: "Tulip Merah",
    category: "hand-bouquet",
    shortDescription: "Tulip merah dalam buket genggam dengan pita biru muda.",
    featured: false,
    file: "p-tulip-merah-vas",
    width: 208,
    height: 361,
    alt: "Buket tulip merah dengan pita biru muda",
  }),
  product({
    slug: "anyelir-putih",
    name: "Anyelir Putih",
    category: "rangkaian-vas",
    shortDescription: "Bunga putih halus dalam vas tabung bening.",
    featured: false,
    file: "p-anyelir-putih",
    width: 560,
    height: 720,
    alt: "Rangkaian bunga putih dalam vas tabung",
  }),
  product({
    slug: "campur-ceria",
    name: "Campur Ceria",
    category: "rangkaian-vas",
    shortDescription: "Gerbera, lily, dan bunga ungu berwarna cerah dalam vas kaca.",
    featured: true,
    file: "p-campur-ceria",
    width: 343,
    height: 387,
    alt: "Rangkaian gerbera, lily, dan bunga ungu berwarna cerah dalam vas kaca",
  }),
  product({
    slug: "gerbera-oranye",
    name: "Gerbera Oranye",
    category: "rangkaian-vas",
    shortDescription: "Gerbera oranye dengan mawar merah dan daun hijau dalam vas.",
    featured: false,
    file: "p-gerbera-oranye",
    width: 354,
    height: 358,
    alt: "Rangkaian gerbera oranye dan mawar merah dalam vas",
  }),
  product({
    slug: "gerbera-putih",
    name: "Gerbera Putih",
    category: "rangkaian-vas",
    shortDescription: "Gerbera putih dengan daun hijau, bentuk membulat.",
    featured: true,
    file: "p-gerbera-putih",
    width: 720,
    height: 674,
    alt: "Rangkaian gerbera putih dengan daun hijau",
  }),
  product({
    slug: "lisianthus-ungu",
    name: "Lisianthus Ungu",
    category: "rangkaian-vas",
    shortDescription: "Lisianthus ungu dalam vas kaca, tampilan ringan.",
    featured: true,
    file: "p-lisianthus",
    width: 346,
    height: 400,
    alt: "Lisianthus ungu dalam vas kaca",
  }),
  product({
    slug: "mawar-merah-vas",
    name: "Mawar Merah dalam Vas",
    category: "rangkaian-vas",
    shortDescription: "Mawar merah dengan daun hijau dalam vas kaca.",
    featured: false,
    file: "p-mawar-merah-vas",
    width: 284,
    height: 290,
    alt: "Mawar merah dalam vas kaca",
  }),
  product({
    slug: "mawar-merah-pot-hati",
    name: "Mawar Merah Pot Hati",
    category: "rangkaian-vas",
    shortDescription: "Mawar merah dalam pot putih bermotif hati.",
    featured: false,
    file: "p-mawar-hati",
    width: 510,
    height: 468,
    alt: "Rangkaian mawar merah dalam pot putih bermotif hati",
  }),
  product({
    slug: "tulip-merah-kuning",
    name: "Tulip Merah Kuning",
    category: "rangkaian-vas",
    shortDescription: "Tulip merah berujung kuning dalam vas kaca.",
    featured: false,
    file: "p-tulip-merah-kuning",
    width: 253,
    height: 378,
    alt: "Tulip merah kuning dalam vas kaca",
  }),
  product({
    slug: "tulip-putih",
    name: "Tulip Putih",
    category: "rangkaian-vas",
    shortDescription: "Tulip putih dalam vas tabung putih.",
    featured: false,
    file: "p-tulip-putih",
    width: 288,
    height: 373,
    alt: "Tulip putih dalam vas tabung putih",
  }),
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
  return publishedProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}
