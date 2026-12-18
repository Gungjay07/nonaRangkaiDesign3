import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { WishlistLink } from "@/components/wishlist/wishlist-link";
import { site } from "@/data/site";
import { BrandMark } from "./brand-mark";
import { MenuDrawer } from "./mobile-nav";
import { StickyHeader } from "./sticky-header";

/** LV-style bar: menu and search on the left, wordmark centred, contact and wishlist on the right. */
export function SiteHeader() {
  return (
    <StickyHeader>
      <div className="container-page grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-2 transition-[height] duration-300 group-data-[overlay=true]:text-white lg:h-[4.5rem] lg:group-data-[scrolled=true]:h-14">
        <div className="flex items-center gap-2 sm:gap-4">
          <MenuDrawer cta={<WhatsAppCTA message={site.whatsappGreeting} className="w-full">Pesan via WhatsApp</WhatsAppCTA>} />
          <Link href="/katalog?cari=1" aria-label="Cari rangkaian" className="hidden min-h-11 items-center gap-2 px-2 text-sm transition-opacity hover:opacity-70 sm:inline-flex">
            <SearchIcon aria-hidden="true" className="size-[1.1rem]" />
            <span>Cari</span>
          </Link>
        </div>
        <BrandMark className="justify-self-center" />
        <div className="flex items-center justify-end gap-1 sm:gap-3">
          <Link href="/kontak" className="hidden min-h-11 items-center px-2 text-sm transition-opacity hover:opacity-70 md:inline-flex">
            Hubungi kami
          </Link>
          <WishlistLink />
        </div>
      </div>
    </StickyHeader>
  );
}
