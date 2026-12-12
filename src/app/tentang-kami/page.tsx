import type { Metadata } from "next";
import Image from "next/image";
import { ContentPlaceholder } from "@/components/shared/content-placeholder";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Nona Rangkai adalah florist yang merangkai hand bouquet, rangkaian vas, dan dekorasi bunga untuk hadiah, pernikahan, dan acara.",
  alternates: { canonical: "/tentang-kami" },
};

/* TODO (owner): the approach text is a draft from design.md; the story section is dummy content. */
export default function AboutPage() {
  return (
    <>
      <div className="container-page grid items-end gap-12 pt-12 pb-20 lg:grid-cols-12 lg:pt-20 lg:pb-28">
        <SectionHeading
          as="h1"
          className="lg:col-span-7"
          title={
            <>
              Tentang <em>Nona Rangkai.</em>
            </>
          }
          description="Florist yang merangkai bunga untuk hadiah, pernikahan, dan acara."
        />
        <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-secondary lg:col-span-5">
          <Image
            src="/images/journal/a-merawat.webp"
            alt="Dua tangan menggenggam bunga putih dan merah muda"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <section aria-labelledby="cara-title" className="bg-secondary py-20 lg:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="cara-title" className="text-[clamp(2rem,4vw,3rem)] lg:col-span-5">
            Mulai dari <em>kebutuhan.</em>
          </h2>
          <div className="max-w-prose space-y-5 text-lg lg:col-span-6 lg:col-start-7">
            <p>
              Hadiah untuk orang tersayang dan dekorasi untuk ruang acara menuntut komposisi yang berbeda. Karena itu percakapan di awal menentukan banyak hal: siapa penerimanya, di mana bunga akan diletakkan, dan warna apa yang sudah ada di sekitarnya.
            </p>
            <p className="text-muted-strong">
              Katalog di situs ini adalah contoh. Untuk menanyakan ketersediaan, ukuran, atau kebutuhan khusus, hubungi kami lewat WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* DUMMY CONTENT (requested by owner for local preview). TODO: replace story, year, and studio photo with real ones. */}
      <section aria-labelledby="cerita-title" className="container-page py-20 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
              <Image
                src="/images/portfolio/pf-gala.webp"
                alt="Foto contoh pengganti foto studio: ruang acara dengan bunga putih menggantung"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Foto contoh. Ganti dengan foto studio atau tim Nona Rangkai.
            </figcaption>
          </figure>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="cerita-title" className="text-[clamp(2rem,4vw,3rem)]">
              Cerita <em>kami.</em>
            </h2>
            <div className="mt-8 max-w-prose space-y-5 text-lg">
              <p>
                Nona Rangkai bermula dari meja kecil di rumah, tempat bunga pertama dirangkai untuk teman dekat yang berulang tahun. Dari satu buket itu, pesanan berikutnya datang lewat cerita dari mulut ke mulut.
              </p>
              <p className="text-muted-foreground">
                Sekarang Nona Rangkai merangkai hand bouquet, rangkaian vas, dan dekorasi untuk pernikahan serta acara. Cara kerjanya tetap sama: mendengarkan dulu, baru memilih bunga.
              </p>
            </div>
            <dl className="mt-10 max-w-md divide-y border-y">
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Berdiri</dt>
                <dd className="col-span-2">2020 (contoh)</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Pendiri</dt>
                <dd className="col-span-2">Nama pendiri (contoh)</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Fokus</dt>
                <dd className="col-span-2">Hand bouquet, rangkaian vas, dekorasi acara</dd>
              </div>
            </dl>
            <div className="mt-8 max-w-md">
              <ContentPlaceholder title="Teks contoh">
                Cerita, tahun berdiri, dan nama pendiri di atas adalah data dummy untuk pratinjau lokal. Ganti sebelum dipublikasikan.
              </ContentPlaceholder>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-cta" className="border-t">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-16 sm:flex-row sm:items-center">
          <h2 id="about-cta" className="max-w-md text-[clamp(1.75rem,3vw,2.5rem)]">
            Punya acara atau hadiah <em>yang ingin dirangkai?</em>
          </h2>
          <WhatsAppCTA message={site.whatsappGreeting} size="lg">
            Konsultasi via WhatsApp
          </WhatsAppCTA>
        </div>
      </section>
    </>
  );
}
