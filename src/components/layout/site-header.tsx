import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { site } from "@/data/site";
import { BrandMark } from "./brand-mark";
import { ContactDrawer } from "./contact-drawer";
import { MenuDrawer } from "./mobile-nav";
import { StickyHeader } from "./sticky-header";

/** Wordmark on the left; search and contact (from tablet up) and the menu icon on the right, as in the Canva template. */
export function SiteHeader() {
  return (
    <StickyHeader>
      <div className="container-page flex h-16 items-center justify-between gap-4 transition-[height] duration-300 lg:h-[4.5rem] lg:group-data-[scrolled=true]:h-14">
        <BrandMark className="text-foreground" />
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/catalog?search=1" aria-label="Search arrangements" className="hidden min-h-11 items-center gap-2 px-2 text-sm transition-opacity hover:opacity-70 md:inline-flex">
            <SearchIcon aria-hidden="true" className="size-[1.1rem]" />
            <span>Search</span>
          </Link>
          <ContactDrawer />
          <MenuDrawer cta={<WhatsAppCTA message={site.whatsappGreeting} className="w-full">Order on WhatsApp</WhatsAppCTA>} />
        </div>
      </div>
    </StickyHeader>
  );
}
