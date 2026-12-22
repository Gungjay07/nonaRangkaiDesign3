"use client";

import { useEffect, useState } from "react";
import { XIcon } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { site } from "@/data/site";
import { CONTACT_EVENT } from "@/lib/contact";
import { formatPhone } from "@/lib/format";
import { getWhatsAppNumber, getWhatsAppUrl } from "@/lib/whatsapp";

type Row = { label: string; value?: string; href?: string; external?: boolean };

/** "Contact us" slides in from the right with every contact channel that has been configured. */
export function ContactDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(CONTACT_EVENT, onOpen);
    return () => window.removeEventListener(CONTACT_EVENT, onOpen);
  }, []);
  const number = getWhatsAppNumber();
  const waUrl = getWhatsAppUrl(site.whatsappGreeting);

  const rows: Row[] = [
    { label: "WhatsApp", value: number ? formatPhone(number) : undefined, href: waUrl ?? undefined, external: true },
    { label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : undefined },
    { label: "Instagram", value: site.instagramHandle, href: site.instagramUrl, external: true },
    { label: "Address", value: site.address },
    { label: "Opening hours", value: site.openingHours },
  ];
  const missing = rows.filter((r) => !r.value).map((r) => r.label);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="hidden min-h-11 items-center px-2 text-sm transition-opacity hover:opacity-70 md:inline-flex">
        Contact us
      </SheetTrigger>
      <SheetContent side="right" showCloseButton={false} className="gap-0 border-l-0 p-0 data-[side=right]:w-[min(26rem,100vw)] data-[side=right]:sm:max-w-none">
        <div className="flex h-16 items-center justify-between px-6 lg:h-[4.5rem]">
          <SheetTitle className="font-sans text-base font-medium">Contact us</SheetTitle>
          <button type="button" onClick={() => setOpen(false)} className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm hover:text-primary">
            Close
            <XIcon aria-hidden="true" className="size-5 transition-transform duration-300 hover:rotate-90" />
          </button>
        </div>
        <SheetDescription className="sr-only">Phone, email, and other ways to reach Nona Rangkai</SheetDescription>

        <div className="flex-1 overflow-y-auto px-6 pt-4 pb-8">
          <p className="drawer-item-in font-display text-[1.75rem] leading-tight" style={{ animationDelay: "80ms" }}>
            Tell us <em className="text-primary italic">what you need.</em>
          </p>
          <p className="drawer-item-in mt-3 text-sm leading-relaxed text-muted-foreground" style={{ animationDelay: "130ms" }}>
            WhatsApp is the fastest way to consult and order. Tell us who or what it is for, and when you need it.
          </p>
          <div className="drawer-item-in mt-6" style={{ animationDelay: "180ms" }}>
            <WhatsAppCTA message={site.whatsappGreeting} size="lg" className="w-full">
              Chat via WhatsApp
            </WhatsAppCTA>
          </div>

          <dl className="mt-8 divide-y border-y">
            {rows.map((r, i) => (
              <div key={r.label} className="drawer-item-in flex min-h-14 items-center justify-between gap-4 py-2 text-sm" style={{ animationDelay: `${230 + i * 50}ms` }}>
                <dt className="text-muted-foreground">{r.label}</dt>
                <dd className="text-right">
                  {r.value && r.href ? (
                    <a
                      href={r.href}
                      target={r.external ? "_blank" : undefined}
                      rel={r.external ? "noopener noreferrer" : undefined}
                      className="underline underline-offset-4 hover:text-primary"
                    >
                      {r.value}
                    </a>
                  ) : r.value ? (
                    r.value
                  ) : (
                    <span className="text-muted-foreground">Not set</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          {missing.length > 0 ? (
            <p className="drawer-item-in mt-4 text-xs leading-relaxed text-muted-foreground" style={{ animationDelay: "520ms" }}>
              {/* TODO (owner): fill these in .env.local (WhatsApp) and src/data/site.ts (the rest). */}
              Not set: {missing.join(", ")}.
            </p>
          ) : null}

        </div>
      </SheetContent>
    </Sheet>
  );
}
