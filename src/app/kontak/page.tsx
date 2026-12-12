import type { Metadata } from "next";
import Image from "next/image";
import { ContentPlaceholder } from "@/components/shared/content-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { site } from "@/data/site";
import { getWhatsAppNumber } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Nona Rangkai lewat WhatsApp untuk konsultasi dan pemesanan rangkaian bunga.",
  alternates: { canonical: "/kontak" },
};

export default function ContactPage() {
  const configured = getWhatsAppNumber() !== null;
  return (
    <div className="container-page grid gap-14 pt-12 pb-24 lg:grid-cols-12 lg:gap-16 lg:pt-20 lg:pb-32">
      <div className="lg:col-span-6">
        <SectionHeading
          as="h1"
          title={
            <>
              Ceritakan <em>kebutuhannya.</em>
            </>
          }
          description="WhatsApp adalah jalur utama. Sebutkan untuk siapa atau acara apa, dan kapan dibutuhkan."
        />
        <div className="mt-10">
          <WhatsAppCTA message={site.whatsappGreeting} size="lg" className="w-full sm:w-auto">
            Konsultasi via WhatsApp
          </WhatsAppCTA>
        </div>
        {!configured ? (
          <div className="mt-8 max-w-md">
            <ContentPlaceholder title="Nomor WhatsApp belum diatur">
              Isi NEXT_PUBLIC_WHATSAPP_NUMBER di .env.local (angka dengan kode negara, tanpa tanda plus), lalu jalankan ulang server.
            </ContentPlaceholder>
          </div>
        ) : null}

        {site.instagramUrl || site.address || site.openingHours ? (
          <dl className="mt-12 max-w-md divide-y border-y">
            {site.instagramUrl ? (
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Instagram</dt>
                <dd className="col-span-2">
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">
                    Buka Instagram
                  </a>
                </dd>
              </div>
            ) : null}
            {site.address ? (
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Alamat</dt>
                <dd className="col-span-2">{site.address}</dd>
              </div>
            ) : null}
            {site.openingHours ? (
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Jam operasional</dt>
                <dd className="col-span-2">{site.openingHours}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary lg:col-span-5 lg:col-start-8">
        <Image
          src="/images/journal/a-hari-ibu.webp"
          alt="Gerbera dan bunga merah muda digenggam di tangan"
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
