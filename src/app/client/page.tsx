import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { venues } from "@/data/venues";

export const metadata: Metadata = {
  title: "Client",
  description: "Venues where Nona Rangkai has set up floral decor, from hotels and restaurants to chapels and resorts.",
  alternates: { canonical: "/client" },
};

/*
  Client logos need written permission, so this page lists the venues Nona Rangkai has decorated
  (a fact from the project archive), not a claim of partnership with them.
*/
export default function ClientPage() {
  return (
    <div className="container-page pt-12 pb-24 lg:pt-20 lg:pb-32">
      <SectionHeading
        as="h1"
        title={
          <>
            Venues we have <em>decorated.</em>
          </>
        }
        description={`${venues.length} venues where Nona Rangkai has set up floral decor for weddings, engagements, and celebrations.`}
      />
      <ul className="mt-14 grid gap-x-10 border-t sm:grid-cols-2 lg:grid-cols-3">
        {venues.map((v) => (
          <li key={v} className="border-b py-4 font-display text-2xl leading-tight">
            {v}
          </li>
        ))}
      </ul>
      <Link href="/portfolio" className={`${buttonVariants({ variant: "outline" })} mt-12`}>
        View portfolio
      </Link>
    </div>
  );
}
