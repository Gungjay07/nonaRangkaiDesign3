import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/section-heading";
import { WishlistView } from "@/components/wishlist/wishlist-view";
import { publishedProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Rangkaian yang Anda simpan di Nona Rangkai.",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <div className="container-page pt-12 pb-24 lg:pt-20 lg:pb-32">
      <SectionHeading
        as="h1"
        title={
          <>
            Wishlist <em>Anda.</em>
          </>
        }
        description="Simpan rangkaian yang Anda suka, lalu tanyakan semuanya sekaligus lewat WhatsApp."
      />
      <WishlistView products={publishedProducts} />
    </div>
  );
}
