import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { ContentPlaceholder } from "@/components/shared/content-placeholder";
import { clientsAreDummy, publishedClients } from "@/data/clients";

export const metadata: Metadata = {
  title: "Client",
  description: "Klien dan partner yang pernah bekerja sama dengan Nona Rangkai.",
  alternates: { canonical: "/client" },
};

export default function ClientPage() {
  return (
    <div className="container-page pt-12 pb-24 lg:pt-20 lg:pb-32">
      <SectionHeading
        as="h1"
        title={
          <>
            Klien <em>kami.</em>
          </>
        }
        description="Sebagian klien dan partner yang pernah bekerja sama dengan Nona Rangkai."
      />
      <div className="mt-14">
        {publishedClients.length > 0 ? (
          <>
            {clientsAreDummy ? (
              <div className="mb-8 max-w-md">
                <ContentPlaceholder title="Data contoh">
                  Nama dan logo di bawah fiktif, hanya untuk pratinjau lokal. Ganti dengan klien asli sebelum dipublikasikan.
                </ContentPlaceholder>
              </div>
            ) : null}
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {publishedClients.map((c) => (
              <li key={c.id} className="relative aspect-[3/2] rounded-md border bg-card">
                <Image src={c.logo} alt={c.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-8" />
              </li>
            ))}
          </ul>
          </>
        ) : (
          <div className="max-w-xl rounded-md border border-dashed border-input bg-card p-8">
            <h2 className="text-3xl">Daftar klien belum dipublikasikan.</h2>
            <p className="mt-3 text-muted-foreground">
              Logo klien hanya ditampilkan setelah ada izin publikasi. Sementara itu, hasil kerja bisa dilihat di portfolio.
            </p>
            <Link href="/portfolio" className={`${buttonVariants({ variant: "outline" })} mt-6`}>
              Lihat portfolio
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
