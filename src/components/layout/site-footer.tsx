import Link from "next/link";
import { site } from "@/data/site";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Everyday Flowers" },
  { href: "/catalog?category=wedding-bouquet", label: "Wedding Bouquets" },
  { href: "/portfolio", label: "Ruang & Decor" },
  { href: "/brand-activations", label: "Brand Activation" },
  { href: "/about", label: "About" },
] as const;

function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-12" fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Light footer from the Canva template: Instagram, studio address, page links, and the studio line. */
export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-background pb-[env(safe-area-inset-bottom)] text-foreground">
      <div className="container-page flex flex-col gap-6 pt-12 pb-14 sm:flex-row sm:justify-between sm:gap-12 lg:pt-16 lg:pb-20">
        <div>
          {site.instagramUrl ? (
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${site.instagramHandle ?? ""}`.trim()}
              className="-m-1 inline-flex p-1 text-primary transition-opacity hover:opacity-70"
            >
              <InstagramIcon />
            </a>
          ) : null}
          {site.address ? (
            <address className="mt-4 font-sans text-base leading-snug not-italic">
              {site.address}
              <br />
              Studio Visit by Appointment Only
            </address>
          ) : null}
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col sm:items-end">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-12 items-center font-display text-lg underline decoration-1 underline-offset-[5px] transition-colors hover:text-primary hover:decoration-2"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {/* Bottom room on phones so the floating scroll button does not sit on the studio line. */}
      <div className="container-page pb-28 sm:pb-10">
        <p className="font-display text-xl">
          {site.name} Floral Studio {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
