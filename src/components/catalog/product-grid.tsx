import type { Product } from "@/types";
import { ProductCard } from "./product-card";

export function ProductGrid({ products, sizes, columns = 4 }: { products: Product[]; sizes?: string; columns?: 3 | 4 }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 ${columns === 4 ? "lg:grid-cols-4" : ""}`}>
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} sizes={sizes} />
        </li>
      ))}
    </ul>
  );
}
