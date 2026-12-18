import type { ProductImage } from "@/types";

/* Hero slides: landscape shots re-rendered from the original files so they stay sharp full-width. */
export type HeroSlideData = {
  slug: string;
  lead: string;
  accent: string;
  image: ProductImage;
};

export const heroSlides: HeroSlideData[] = [
  { slug: "hermitage-the-portfolio-hotel", lead: "Merangkai Bunga,", accent: "Mengabadikan Cerita.", image: { src: "/images/hero/hermitage-the-portfolio-hotel.webp", width: 2400, height: 1598, alt: "Altar bunga merah muda dan ungu dengan lorong bunga ungu" } },
  { slug: "plataran-dharmawangsa-merah-hijau", lead: "Gerbang bunga di", accent: "ruang makan berkayu.", image: { src: "/images/hero/plataran-dharmawangsa-merah-hijau.webp", width: 2400, height: 1600, alt: "Meja panjang berhias bunga merah dan hijau menuju gerbang bunga di bawah lampu kristal" } },
  { slug: "royal-tulip-gunung-geulis", lead: "Lengkung putih,", accent: "bunga pastel di bawah tenda.", image: { src: "/images/hero/royal-tulip-gunung-geulis.webp", width: 2400, height: 1597, alt: "Backdrop lengkung putih dengan rangkaian bunga pastel di tenda transparan" } },
  { slug: "the-brassey-pik", lead: "Lorong kain putih menuju", accent: "gerbang warna karat.", image: { src: "/images/hero/the-brassey-pik.webp", width: 2400, height: 1598, alt: "Lorong bertirai kain putih menuju gerbang bunga kering warna karat" } },
  { slug: "the-rooang-at-bimasena", lead: "Bougainvillea pink untuk", accent: "ulang tahun ke-60.", image: { src: "/images/hero/the-rooang-at-bimasena.webp", width: 2400, height: 1600, alt: "Backdrop jendela biru dengan bougainvillea pink" } },
];
