import Link from "next/link";
import { ContactTrigger } from "@/components/shared/contact-trigger";
import { productCategories } from "@/data/products";
import { site } from "@/data/site";
import { formatPhone } from "@/lib/format";
import { getWhatsAppNumber, getWhatsAppUrl } from "@/lib/whatsapp";
import { BrandMark } from "./brand-mark";

const linkClass = "inline-flex min-h-10 items-center text-sm hover:text-primary";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-sm font-medium text-foreground">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

/** Four plain columns, a quiet bottom row, and a small centred wordmark. */
export function SiteFooter() {
  const whatsapp = getWhatsAppUrl(site.whatsappGreeting);
  const number = getWhatsAppNumber();
  return (
    <footer className="theme-green mt-auto bg-background pb-[env(safe-area-inset-bottom)] text-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <Column title="Help">
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Consultations and orders through{" "}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">
                WhatsApp
              </a>
            ) : (
              <span className="text-foreground">WhatsApp (number not set)</span>
            )}
            .
          </p>
          <ul className="mt-3 space-y-0.5 text-sm text-muted-foreground">
            {number && whatsapp ? (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-foreground hover:text-primary">
                  {formatPhone(number)}
                </a>
              </li>
            ) : null}
            {site.email ? (
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center text-foreground hover:text-primary">
                  {site.email}
                </a>
              </li>
            ) : null}
            {site.address ? <li className="py-1">{site.address}</li> : null}
            {site.openingHours ? <li className="py-1">{site.openingHours}</li> : null}
            <li><ContactTrigger className={linkClass}>Contact us</ContactTrigger></li>
          </ul>
        </Column>
        <Column title="Catalogue">
          <ul>
            {productCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/catalog?category=${c.slug}`} className={linkClass}>{c.label}</Link>
              </li>
            ))}
            <li><Link href="/catalog" className={linkClass}>All arrangements</Link></li>
          </ul>
        </Column>
        <Column title="About Nona Rangkai">
          <ul>
            <li><Link href="/about" className={linkClass}>Our story</Link></li>
            <li><Link href="/portfolio" className={linkClass}>Portfolio</Link></li>
            <li><Link href="/client" className={linkClass}>Venues we have decorated</Link></li>
          </ul>
        </Column>
        <Column title="Connect">
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            See our latest work in the{" "}
            <Link href="/portfolio" className="text-foreground underline underline-offset-4 hover:text-primary">portfolio</Link>.
          </p>
          {site.instagramUrl ? (
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-3`}>
              Instagram {site.instagramHandle}
            </a>
          ) : site.instagramHandle ? (
            <p className="mt-3 text-sm">Instagram {site.instagramHandle}</p>
          ) : null}
        </Column>
      </div>
      <div className="border-t">
        <p className="container-page py-5 text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Nona Rangkai</p>
      </div>
      <div className="flex justify-center pb-8">
        <BrandMark className="text-foreground" />
      </div>
    </footer>
  );
}
