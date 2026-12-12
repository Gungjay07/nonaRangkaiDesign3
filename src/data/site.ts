/**
 * Site-wide configuration. Anything marked TODO is waiting on the business owner (design.md section 12).
 */
export const site = {
  name: "Nona Rangkai",
  title: "Nona Rangkai | Flower Arrangement & Florist",
  description:
    "Nona Rangkai merangkai hand bouquet, rangkaian vas, dan dekorasi bunga untuk hadiah, pernikahan, dan acara. Konsultasi dan pemesanan lewat WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Shared Open Graph image: a real Nona Rangkai photo. TODO: replace with a branded OG image. */
  ogImage: "/images/portfolio/pf-handbouquet.webp",
  whatsappGreeting: "Halo Nona Rangkai, saya ingin berkonsultasi soal rangkaian bunga.",
  /** TODO: owner to provide. Leave undefined and the link is not rendered. */
  instagramUrl: undefined as string | undefined,
  /** TODO: owner to confirm before showing. */
  address: undefined as string | undefined,
  openingHours: undefined as string | undefined,
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/katalog", label: "Katalog" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/client", label: "Client" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
] as const;
