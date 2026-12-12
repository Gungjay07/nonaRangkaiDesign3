import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { site } from "@/data/site";
import { BrandMark } from "./brand-mark";
import { StickyHeader } from "./sticky-header";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <StickyHeader>
      <div className="container-page flex h-16 items-center justify-between gap-4 transition-[height] duration-300 lg:h-[4.5rem] lg:group-data-[scrolled=true]:h-14">
        <BrandMark />
        <DesktopNav />
        <div className="flex items-center gap-2">
          <WhatsAppCTA message={site.whatsappGreeting} className="hidden sm:inline-flex">
            Pesan via WhatsApp
          </WhatsAppCTA>
          <MobileNav cta={<WhatsAppCTA message={site.whatsappGreeting} className="w-full">Pesan via WhatsApp</WhatsAppCTA>} />
        </div>
      </div>
    </StickyHeader>
  );
}
