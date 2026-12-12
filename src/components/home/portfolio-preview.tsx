import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { getPortfolioCategoryLabel, featuredPortfolio } from "@/data/portfolio";

export function PortfolioPreview() {
  const [lead, ...rest] = featuredPortfolio;
  if (!lead) return null;
  const list = rest.slice(0, 3);
  return (
    <section aria-labelledby="portfolio-title" className="container-page py-20 sm:py-28 lg:py-40">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          title={
            <span id="portfolio-title">
              Karya <em>yang sudah berdiri.</em>
            </span>
          }
        />
        <Link href="/portfolio" className="inline-flex min-h-11 items-center self-start border-b border-primary font-medium text-primary hover:text-foreground sm:self-auto">
          Lihat semua portfolio
        </Link>
      </div>
      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <PortfolioCard project={lead} ratio="aspect-[5/4]" sizes="(min-width: 1024px) 55vw, 100vw" />
        </Reveal>
        <ul className="divide-y divide-border border-y lg:col-span-5 lg:self-center">
          {list.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 120} className="group relative flex gap-5 py-5">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-md bg-secondary sm:size-28">
                <Image
                  src={p.coverImage.src}
                  alt={p.coverImage.alt}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div className="self-center">
                <p className="text-sm text-muted-foreground">{getPortfolioCategoryLabel(p.category)}</p>
                <h3 className="mt-1 text-2xl leading-tight">
                  <Link href={`/portfolio/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-primary">
                    {p.title}
                  </Link>
                </h3>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
