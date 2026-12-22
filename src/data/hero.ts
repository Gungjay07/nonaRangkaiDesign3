import type { ProductImage } from "@/types";

/*
  Hero slides, one per service, copy as written in the Canva website template.
  Ruang & Decor and Brand Activations use the closest real project photos; swap in the photos from the
  Canva file once the originals are supplied.
*/
export type HeroSlideData = {
  id: string;
  title: string;
  tagline: string;
  cta: { label: string; href: string };
  image: ProductImage;
  /** CSS object-position, so the flowers stay in frame when the photo is cropped. */
  focus?: string;
};

export const heroSlides: HeroSlideData[] = [
  {
    id: "everyday",
    title: "Everyday Flowers",
    tagline: "for your everyday stories",
    cta: { label: "Our Collection", href: "/catalog" },
    image: { src: "/images/hero/everyday-flowers.webp", width: 2160, height: 2700, alt: "Sunflower arrangement in a terracotta pot on a white plinth" },
    focus: "50% 35%",
  },
  {
    id: "wedding-bouquet",
    title: "Wedding Bouquet",
    tagline: "to hold only by you",
    cta: { label: "Our Collection", href: "/catalog?category=wedding-bouquet" },
    image: { src: "/images/hero/wedding-bouquet.webp", width: 2160, height: 2700, alt: "Red and pink wedding bouquet with trailing amaranthus, held out by hand" },
    focus: "50% 30%",
  },
  {
    id: "ruang-decor",
    title: "Ruang & Decor",
    tagline: "A space that felt like you",
    cta: { label: "Our Portfolio", href: "/portfolio" },
    image: { src: "/images/hero/royal-tulip-gunung-geulis.webp", width: 2400, height: 1597, alt: "White arched backdrop with pastel flower arrangements in a clear tent" },
  },
  {
    id: "brand-activations",
    title: "Brand Activations",
    tagline: "Elevate Your Brand Story",
    cta: { label: "Our Portfolio", href: "/brand-activations" },
    image: { src: "/images/hero/plataran-dharmawangsa-merah-hijau.webp", width: 2400, height: 1600, alt: "Long table dressed in red and green flowers leading to a floral arch under crystal chandeliers" },
  },
];
