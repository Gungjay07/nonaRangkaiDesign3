import Link from "next/link";
import { navItems, site } from "@/data/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  const whatsapp = getWhatsAppUrl(site.whatsappGreeting);
  return (
    <footer className="mt-auto border-t bg-card">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.6fr_1fr_1fr] lg:py-16">
        <div className="max-w-sm">
          <BrandMark />
          <p className="mt-4 text-muted-foreground">
            Florist yang merangkai hand bouquet, rangkaian vas, dan dekorasi bunga untuk hadiah, pernikahan, dan acara.
          </p>
        </div>
        <nav aria-label="Navigasi footer">
          <p className="font-display text-xl">Jelajahi</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-muted-foreground hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-xl">Hubungi kami</p>
          <ul className="mt-3 space-y-1">
            <li>
              {whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-muted-foreground hover:text-primary">
                  WhatsApp
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center text-muted-foreground">
                  WhatsApp (nomor belum diatur)
                </span>
              )}
            </li>
            {site.instagramUrl ? (
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-muted-foreground hover:text-primary">
                  Instagram
                </a>
              </li>
            ) : null}
            {site.address ? <li className="text-muted-foreground">{site.address}</li> : null}
            {site.openingHours ? <li className="text-muted-foreground">{site.openingHours}</li> : null}
          </ul>
        </div>
      </div>
      <div aria-hidden="true" className="container-page overflow-hidden pb-2 select-none max-sm:hidden">
        <p className="font-display text-[clamp(3.5rem,15vw,13rem)] leading-[0.9] font-medium tracking-tight whitespace-nowrap text-secondary">
          Nona <em className="italic">Rangkai</em>
        </p>
      </div>
      <div className="border-t">
        <p className="container-page py-5 text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Nona Rangkai. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
