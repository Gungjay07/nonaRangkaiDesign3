import Link from "next/link";
import { PortfolioListCard } from "@/components/portfolio/portfolio-list-card";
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
            Explore the decor <em>we have set up.</em>
          </h2>
        </Reveal>
      </div>
      <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 lg:gap-x-5 lg:gap-y-12 lg:grid-cols-4">
        {projects.map((p) => (
          <li key={p.id}>
            <PortfolioListCard project={p} />
          </li>
        ))}
      </ul>
      <div className="container-page">
        <div className="mt-12 flex justify-center">
          <Link href="/portfolio" className={buttonVariants({ variant: "outline" })}>
            View the full portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
