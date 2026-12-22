import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioListCard } from "@/components/portfolio/portfolio-list-card";
import { MediaGallery } from "@/components/product/media-gallery";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { getProject, publishedPortfolio } from "@/data/portfolio";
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
    description: `${project.occasion} at ${project.venue}. ${project.summary}`,
    alternates: { canonical: `/portfolio/${project.slug}` },
    openGraph: { images: [{ url: project.coverImage.src, alt: project.coverImage.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = publishedPortfolio.filter((p) => p.id !== project.id && p.category === project.category).slice(0, 2);

  return (
    <article>
      <div className="grid lg:grid-cols-2 lg:items-start">
        {/* Every real photo of the project, stacked: scrolling walks through the decor. */}
        <MediaGallery images={project.gallery} variant="photo" label={`${project.venue}, ${project.occasion}`} />

        <div className="flex items-center justify-center px-4 py-12 sm:px-6 lg:sticky lg:top-14 lg:h-[calc(100svh-3.5rem)] lg:overflow-y-auto lg:px-10">
          <div className="w-full max-w-sm">
            <p className="text-sm text-muted-foreground">{project.occasion}</p>
            <h1 className="mt-1 text-[2.25rem] leading-tight">{project.title}</h1>
            <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
            <dl className="mt-8 divide-y border-y text-sm">
              <div className="flex min-h-12 items-center justify-between gap-4">
                <dt className="font-medium">Occasion</dt>
                <dd className="text-muted-foreground">{project.occasion}</dd>
              </div>
              <div className="flex min-h-12 items-center justify-between gap-4">
                <dt className="font-medium">Venue</dt>
                <dd className="text-right text-muted-foreground">{project.venue}</dd>
              </div>
              <div className="flex min-h-12 items-center justify-between gap-4">
                <dt className="font-medium">Photos</dt>
                <dd className="text-muted-foreground">{project.gallery.length} photos, scroll to view</dd>
              </div>
            </dl>
            <div className="mt-6">
              <WhatsAppCTA message={projectMessage(project.venue)} size="lg" className="w-full">
                Request similar decor
              </WhatsAppCTA>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Click a photo to enlarge it.{" "}
              <Link href="/portfolio" className="text-foreground underline underline-offset-4 hover:text-primary">
                See other projects
              </Link>
              .
            </p>
          </div>
        </div>
      </div>

      {others.length > 0 ? (
        <section aria-labelledby="others-title" className="border-t py-16 lg:py-20">
          <div className="container-page">
            <h2 id="others-title" className="text-center text-[clamp(1.75rem,3vw,2.5rem)]">
              Other <em>projects</em>
            </h2>
            <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-x-3 gap-y-8 lg:gap-x-5 lg:gap-y-12">
              {others.map((p) => (
                <li key={p.id}>
                  <PortfolioListCard project={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav aria-label="Breadcrumb" className="border-t">
        <ol className="container-page flex flex-wrap items-center gap-x-2 py-5 text-sm">
          <li>
            <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">Nona Rangkai</Link>
          </li>
          <li aria-hidden="true">·</li>
          <li>
            <Link href="/portfolio" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">Portfolio</Link>
          </li>
          <li aria-hidden="true">·</li>
          <li aria-current="page" className="text-muted-foreground">{project.title}</li>
        </ol>
      </nav>
    </article>
  );
}
