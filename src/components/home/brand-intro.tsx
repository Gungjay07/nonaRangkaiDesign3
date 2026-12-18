import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";

type Card = { href: string; title: string; cta: string } & (
  | { image: { src: string; alt: string } }
  | { statement: { lead: string; accent: string } }
);

/* Three doors into the brand. The last card is typographic on purpose: one quiet text panel among photos. */
const cards: Card[] = [
  {
    href: "/tentang-kami",
    title: "Cerita kami",
    cta: "Baca selengkapnya",
    image: {
      src: "/images/portfolio/plataran-dharmawangsa-merah-hijau/05.webp",
      alt: "Rangkaian hortensia hijau dan bunga merah dari dekat",
    },
  },
  {
    href: "/portfolio",
    title: "Portfolio dekorasi",
    cta: "Lihat karya",
    image: {
      src: "/images/portfolio/hermitage-the-portfolio-hotel/07.webp",
      alt: "Anggrek merah muda dan daun gelap yang digantung dari langit-langit",
    },
  },
  {
    href: "/kontak",
    title: "Konsultasi",
    cta: "Hubungi kami",
    statement: { lead: "Ceritakan", accent: "kebutuhannya." },
  },
];

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="intro-title" className="text-[clamp(2rem,4vw,3.1rem)]">
            Mengenal <em>Nona Rangkai.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground sm:text-lg">
            Florist yang merangkai hand bouquet, rangkaian vas, dan dekorasi bunga untuk hadiah, pernikahan, dan acara. Setiap rangkaian dimulai dari pertanyaan sederhana: untuk siapa, dan suasana seperti apa.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-4">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.href} delay={i * 110}>
              <Link href={c.href} className="group block text-center">
                <div className="@container relative aspect-[4/5] overflow-hidden bg-secondary">
                  {"image" in c ? (
                    <Image
                      src={c.image.src}
                      alt={c.image.alt}
                      fill
                      sizes="(min-width: 768px) 32vw, 100vw"
                      className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
                    />
                  ) : (
                    <p className="absolute inset-0 flex flex-col justify-center px-[12%] text-left font-display text-[13cqw] leading-[0.95] font-medium text-foreground">
                      {c.statement.lead}
                      <em className="text-primary italic">{c.statement.accent}</em>
                    </p>
                  )}
                </div>
                <h3 className="mt-5 text-[1.75rem] group-hover:text-primary">{c.title}</h3>
                <span className="mt-2 inline-block border-b border-foreground pb-0.5 text-sm group-hover:border-primary group-hover:text-primary">
                  {c.cta}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
