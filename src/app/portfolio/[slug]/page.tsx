import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortfolioCard } from "@/components/portfolio/portfolio-card";
import { PageBreadcrumb } from "@/components/shared/breadcrumb";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { getPortfolioCategoryLabel, getProject, publishedPortfolio } from "@/data/portfolio";
import { projectMessage } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedPortfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: { images: [{ url: project.coverImage.src, alt: project.coverImage.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = publishedPortfolio.filter((p) => p.id !== project.id).slice(0, 2);
  const [, ...extra] = project.gallery;

  return (
    <article className="container-page pt-8 pb-24 lg:pt-12 lg:pb-32">
      <PageBreadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-md bg-secondary lg:col-span-7">
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
          <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)]">{project.title}</h1>
          <p className="mt-5 text-lg">{project.summary}</p>
          <dl className="mt-8 divide-y border-y">
            <div className="grid grid-cols-3 gap-4 py-3">
              <dt className="text-muted-foreground">Jenis</dt>
              <dd className="col-span-2">{getPortfolioCategoryLabel(project.category)}</dd>
            </div>
            {project.clientName ? (
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Klien</dt>
                <dd className="col-span-2">{project.clientName}</dd>
              </div>
            ) : null}
            {project.year ? (
              <div className="grid grid-cols-3 gap-4 py-3">
                <dt className="text-muted-foreground">Tahun</dt>
                <dd className="col-span-2">{project.year}</dd>
              </div>
            ) : null}
          </dl>
          <p className="mt-8 max-w-prose text-muted-foreground">{project.description}</p>
          <div className="mt-8">
            <WhatsAppCTA message={projectMessage(project.title)} size="lg" className="w-full sm:w-auto">
              Buat project serupa
            </WhatsAppCTA>
          </div>
        </div>
      </div>

      {extra.length > 0 ? (
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {extra.map((img) => (
            <li key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-md bg-secondary">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      ) : null}

      {others.length > 0 ? (
        <section aria-labelledby="lainnya-title" className="mt-24 lg:mt-32">
          <h2 id="lainnya-title" className="text-[clamp(1.75rem,3vw,2.5rem)]">
            Project <em>lainnya</em>
          </h2>
          <ul className="mt-8 grid gap-10 sm:grid-cols-2">
            {others.map((p) => (
              <li key={p.id}>
                <PortfolioCard project={p} ratio="aspect-[5/4]" />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
