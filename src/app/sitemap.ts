import type { MetadataRoute } from "next";
import { publishedPortfolio } from "@/data/portfolio";
import { publishedProducts } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const staticRoutes = ["", "/catalog", "/portfolio", "/client", "/brand-activations", "/about"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}` })),
    ...publishedProducts.map((p) => ({ url: `${base}/catalog/${p.slug}` })),
    ...publishedPortfolio.map((p) => ({ url: `${base}/portfolio/${p.slug}` })),
  ];
}
