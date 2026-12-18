import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { venues } from "@/data/venues";

export const metadata: Metadata = {
  title: "Client",
  description: "Venue tempat Nona Rangkai pernah menata dekorasi bunga, dari hotel dan restoran sampai kapel dan resort.",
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
            Venue yang pernah <em>kami dekor.</em>
          </>
        }
        description={`${venues.length} venue tempat Nona Rangkai pernah menata dekorasi bunga untuk pernikahan, pertunangan, dan perayaan.`}
      />
      <ul className="mt-14 grid gap-x-10 border-t sm:grid-cols-2 lg:grid-cols-3">
        {venues.map((v) => (
          <li key={v} className="border-b py-4 font-display text-2xl leading-tight">
            {v}
          </li>
        ))}
      </ul>
      <Link href="/portfolio" className={`${buttonVariants({ variant: "outline" })} mt-12`}>
        Lihat portfolio
      </Link>
    </div>
  );
}
