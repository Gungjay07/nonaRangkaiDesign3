import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { clientsAreDummy, publishedClients } from "@/data/clients";

/** Renders nothing until real, permitted client logos exist in data/clients.ts. */
export function ClientStrip() {
  if (publishedClients.length === 0) return null;
  return (
    <section aria-labelledby="client-title" className="container-page pb-24 lg:pb-32">
      <SectionHeading title={<span id="client-title">Pernah bekerja <em>bersama.</em></span>} />
      {clientsAreDummy ? (
        <p className="mt-3 text-sm text-muted-foreground">Data contoh: nama dan logo fiktif untuk pratinjau.</p>
      ) : null}
      <ul className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
        {publishedClients.map((c) => (
          <li key={c.id} className="relative flex aspect-[3/2] items-center justify-center rounded-md border bg-card p-4">
            <Image src={c.logo} alt={c.name} fill sizes="160px" className="object-contain p-5" />
          </li>
        ))}
      </ul>
    </section>
  );
}
