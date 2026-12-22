export type ProductCategory = "vase" | "bloombox" | "rattan" | "standing" | "bouquet" | "wedding-bouquet";

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  /** Rupiah. Leave undefined until the owner approves publishing prices. */
  price?: number;
  featured: boolean;
  specifications?: { label: string; value: string }[];
  published: boolean;
}

export type PortfolioCategory = "wedding" | "engagement" | "birthday";

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  /** Where the decor was set up. */
  venue: string;
  /** Type of event, e.g. "Wedding", "Sangjit". */
  occasion: string;
  category: PortfolioCategory;
  clientName?: string;
  year?: number;
  summary: string;
  description: string;
  coverImage: ProductImage;
  gallery: ProductImage[];
  featured: boolean;
  published: boolean;
}

export interface Client {
  id: string;
  name: string;
  /** Official logo file under /public/images/clients. */
  logo: string;
  website?: string;
  published: boolean;
}
