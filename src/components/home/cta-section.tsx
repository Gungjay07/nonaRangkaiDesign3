import Image from "next/image";
import { ContactTrigger } from "@/components/shared/contact-trigger";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { site } from "@/data/site";

/* The photo sits under a 90% rose scrim so white text stays above 4.5:1 on any part of the image. */
export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-primary py-24 text-primary-foreground lg:py-36">
      <Image
        src="/images/portfolio/pf-gapura.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary/90" />
      <Reveal className="container-page grid items-end gap-10 lg:grid-cols-12">
        <SectionHeading
          tone="inverse"
          className="lg:col-span-7"
          title={
            <span id="cta-title">
              For gifts, events, or company orders, <em>tell us what you need.</em>
            </span>
          }
          description="We will help you choose the right arrangement in a WhatsApp chat."
        />
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <WhatsAppCTA message={site.whatsappGreeting} variant="inverse" size="lg">
            Consult on WhatsApp
          </WhatsAppCTA>
          <ContactTrigger className="inline-flex min-h-12 items-center justify-center border-b border-white/70 px-2 font-medium text-white hover:border-white">
            Contact details
          </ContactTrigger>
        </div>
      </Reveal>
    </section>
  );
}
