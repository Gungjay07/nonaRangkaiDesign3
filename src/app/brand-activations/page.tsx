import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Brand Activations",
  description: "Floral setups by Nona Rangkai for brand launches, pop-ups, and corporate events.",
  alternates: { canonical: "/brand-activations" },
};

/*
  TODO (owner): no brand activation projects are in the archive yet. Add real ones (client, venue,
  photos) here once there is permission to show them; until then the page only describes the service.
*/
export default function BrandActivationsPage() {
  return (
    <div className="container-page pt-12 pb-24 lg:pt-20 lg:pb-32">
      <SectionHeading
        as="h1"
        title={
          <>
            Flowers for your <em>brand.</em>
          </>
        }
        description="Floral setups for product launches, pop-up stores, store openings, and corporate events, designed around your brand colours and the space you have."
      />
      <div className="mt-10 flex flex-wrap gap-3">
        <WhatsAppCTA message="Hello Nona Rangkai, I would like to discuss flowers for a brand activation.">
          Discuss your activation
        </WhatsAppCTA>
        <Link href="/portfolio" className={buttonVariants({ variant: "outline" })}>
          See our decor work
        </Link>
      </div>
    </div>
  );
}
