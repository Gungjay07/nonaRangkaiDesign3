import type { PortfolioCategory, PortfolioProject, ProductImage } from "@/types";

/*
  TODO (owner): titles and summaries are descriptions of what is visible in each photo plus the
  file name. Replace with the real project names, brief, client and year. `clientName` and `year`
  are intentionally left empty until confirmed.
*/

export const portfolioCategories: { slug: PortfolioCategory; label: string }[] = [
  { slug: "pernikahan", label: "Pernikahan" },
  { slug: "acara", label: "Acara" },
  { slug: "hadiah", label: "Hadiah" },
  { slug: "rangkaian-meja", label: "Rangkaian meja" },
];

function cover(file: string, alt: string): ProductImage {
  return { src: `/images/portfolio/${file}.webp`, width: 900, height: 900, alt };
}

function project(
  p: Omit<PortfolioProject, "id" | "coverImage" | "gallery" | "published"> & {
    file: string;
    alt: string;
  },
): PortfolioProject {
  const { file, alt, ...rest } = p;
  const image = cover(file, alt);
  return { ...rest, id: p.slug, coverImage: image, gallery: [image], published: true };
}

export const portfolio: PortfolioProject[] = [
  project({
    slug: "dekorasi-akad",
    title: "Dekorasi Akad",
    category: "pernikahan",
    summary: "Dua tiang bunga putih dan hijau berdiri di tepi air.",
    description:
      "Dua tiang rangkaian bunga putih dengan daun hijau, ditempatkan di dek tepi danau.",
    featured: true,
    file: "pf-akad",
    alt: "Dua tiang rangkaian bunga putih dan hijau di tepi danau",
  }),
  project({
    slug: "gapura-bunga",
    title: "Gapura Bunga",
    category: "pernikahan",
    summary: "Gapura kayu dengan rangkaian bunga oranye, peach, dan hijau di sudut atasnya.",
    description:
      "Gapura kayu di lapangan rumput, dihias dengan dua kelompok bunga berwarna oranye, peach, dan hijau di sudut atas dan sisi tiang.",
    featured: false,
    file: "pf-gapura",
    alt: "Gapura kayu di lapangan rumput dengan rangkaian bunga oranye dan hijau",
  }),
  project({
    slug: "dekorasi-gala",
    title: "Dekorasi Ruang Gala",
    category: "acara",
    summary: "Bunga menggantung di langit-langit dan rangkaian putih di atas meja.",
    description:
      "Ruang acara dengan bunga putih menggantung dari langit-langit dan rangkaian bunga putih serta hijau di atas meja tamu.",
    featured: true,
    file: "pf-gala",
    alt: "Ruang acara dengan bunga putih menggantung dan rangkaian di atas meja",
  }),
  project({
    slug: "rangkaian-opening",
    title: "Rangkaian Opening",
    category: "acara",
    summary: "Rangkaian bunga campur berwarna di atas tong kayu.",
    description:
      "Rangkaian besar bunga campur berwarna biru, pink, dan oranye di atas tong kayu, ditata di area terbuka.",
    featured: false,
    file: "pf-opening",
    alt: "Rangkaian bunga campur berwarna di atas tong kayu di luar ruangan",
  }),
  project({
    slug: "centerpiece-meja",
    title: "Centerpiece Meja",
    category: "rangkaian-meja",
    summary: "Dahlia, mawar putih, dan hortensia dalam vas kaki tinggi.",
    description:
      "Rangkaian meja dengan dahlia ungu, mawar putih, dan hortensia hijau dalam vas kaki tinggi.",
    featured: true,
    file: "pf-centerpiece",
    alt: "Rangkaian meja dahlia ungu dan mawar putih dalam vas kaki tinggi",
  }),
  project({
    slug: "keranjang-ulang-tahun",
    title: "Keranjang Bunga Ulang Tahun",
    category: "hadiah",
    summary: "Mawar pink dan bunga putih dalam keranjang, dengan papan ucapan Happy Birthday.",
    description:
      "Keranjang besar berisi mawar pink dan bunga putih, dilengkapi papan kayu bertuliskan Happy Birthday.",
    featured: true,
    file: "pf-ultah",
    alt: "Keranjang mawar pink dengan papan Happy Birthday",
  }),
  project({
    slug: "hand-bouquet-krem",
    title: "Hand Bouquet Krem",
    category: "hadiah",
    summary: "Mawar krem dan peach dengan daun hijau, digenggam.",
    description:
      "Hand bouquet mawar krem dan peach dengan ranting daun hijau, difoto di depan latar polos.",
    featured: false,
    file: "pf-handbouquet",
    alt: "Hand bouquet mawar krem dan peach dengan daun hijau",
  }),
];

export const publishedPortfolio = portfolio.filter((p) => p.published);
export const featuredPortfolio = publishedPortfolio.filter((p) => p.featured);

export function getProject(slug: string) {
  return publishedPortfolio.find((p) => p.slug === slug);
}

export function getPortfolioCategoryLabel(slug: PortfolioCategory) {
  return portfolioCategories.find((c) => c.slug === slug)?.label ?? slug;
}
