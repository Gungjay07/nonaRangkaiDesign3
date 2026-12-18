import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { getProject } from "@/data/portfolio";

/* Eight real projects, chosen for range: chapel, restaurant, garden, ballroom, and each event type. */
const SHOWCASE = [
  "hermitage-the-portfolio-hotel",
  "plataran-dharmawangsa-merah-hijau",
  "canisius-chapel",
  "the-chinese-national-restaurant",
  "royal-tulip-gunung-geulis",
  "amaryllis-boutique-resort",
  "the-rooang-at-bimasena",
  "kaum-jakarta",
];

export function PortfolioShowcase() {
  const projects = SHOWCASE.flatMap((slug) => {
    const p = getProject(slug);
    return p ? [p] : [];
  });
  if (projects.length === 0) return null;

  return (
    <section aria-labelledby="showcase-title" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="font-display text-lg text-primary italic">Portfolio</p>
          <h2 id="showcase-title" className="mt-2 text-[clamp(2rem,4vw,3.1rem)]">
            Jelajahi dekorasi <em>yang sudah kami tata.</em>
          </h2>
        </Reveal>
        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 4) * 90}>
              <Link href={`/portfolio/${p.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                  <Image
                    src={p.coverImage.src}
                    alt={p.coverImage.alt}
                    fill
                    sizes="(min-width: 1024px) 24vw, 48vw"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 text-center text-sm leading-snug group-hover:text-primary sm:text-[0.95rem]">{p.venue}</p>
                <p className="mt-0.5 text-center text-xs text-muted-foreground sm:text-sm">{p.occasion}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Link href="/portfolio" className={buttonVariants({ variant: "outline" })}>
            Lihat semua portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
