import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="container-page py-20 sm:py-28 lg:py-40">
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md bg-secondary lg:max-w-none">
            <Image
              src="/images/journal/a-warna.webp"
              alt="Tulip putih dengan daun hijau, dilihat dari dekat"
              fill
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-7 lg:col-start-6 lg:pt-16">
          <SectionHeading
            title={
              <span id="intro-title">
                Setiap rangkaian disusun <em>sesuai ceritanya.</em>
              </span>
            }
          />
          <div className="mt-10 max-w-prose space-y-6 text-xl">
            <p>
              Nona Rangkai adalah florist yang merangkai hand bouquet, rangkaian vas, dan dekorasi bunga untuk hadiah, pernikahan, dan acara.
            </p>
            <p className="text-muted-foreground">
              Kami mulai dari pertanyaan sederhana: untuk siapa, untuk acara apa, dan suasana seperti apa yang diinginkan. Dari situ warna, ukuran, dan jenis bunga dibicarakan bersama.
            </p>
          </div>
          <Link href="/tentang-kami" className="mt-10 inline-flex min-h-11 items-center border-b border-primary font-medium text-primary hover:text-foreground">
            Baca tentang Nona Rangkai
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
