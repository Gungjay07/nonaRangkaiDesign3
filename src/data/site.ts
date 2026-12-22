/**
 * Site-wide configuration. Anything marked TODO is waiting on the business owner (design.md section 12).
 */
export const site = {
  name: "Nona Rangkai",
  title: "Nona Rangkai | Flower Arrangement & Florist",
  description:
    "Nona Rangkai creates hand bouquets, vase arrangements, and floral decor for gifts, weddings, and events. Consultations and orders through WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Shared Open Graph image: a real Nona Rangkai photo. TODO: replace with a branded OG image. */
  ogImage: "/images/portfolio/pf-handbouquet.webp",
  whatsappGreeting: "Hello Nona Rangkai, I would like to ask about a flower arrangement.",
  /*
    Real WhatsApp number and email from the owner. The Instagram handle is still text only (no link)
    and the address is a district, not a street. TODO (owner): confirm Instagram, address, and hours.
  */
  /** Used when NEXT_PUBLIC_WHATSAPP_NUMBER is not set. */
  whatsappNumber: "6281315961633",
  /** Real profile URL; leave undefined while the handle below is a dummy so no link is rendered. */
  instagramUrl: undefined as string | undefined,
  instagramHandle: "@nonarangkai" as string | undefined,
  email: "nonarangkai@gmail.com" as string | undefined,
  address: "South Jakarta" as string | undefined,
  openingHours: "Monday to Saturday, 9 am to 6 pm" as string | undefined,
} as const;

export const navItems = [
  { href: "/catalog", label: "Everyday Flowers" },
  { href: "/catalog?category=wedding-bouquet", label: "Wedding Bouquet" },
  { href: "/portfolio", label: "Ruang & Decor" },
  { href: "/brand-activations", label: "Brand Activations" },
  { href: "/about", label: "About Us" },
] as const;
