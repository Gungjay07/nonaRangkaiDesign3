import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";
import { venues } from "@/data/venues";

export const metadata: Metadata = {
  title: "About",
  description: "The Nona Rangkai story: a florist arranging flowers for gifts, weddings, and events, from chapels to hotel ballrooms.",
  alternates: { canonical: "/about" },
};

/*
  Long-form editorial layout (after the LV heritage article): hero, intro with chapter index,
  numbered chapters broken up by full-bleed, paired, and side-by-side photos, one typographic pause,
  then a closing call to action. All photos are real Nona Rangkai work.
  TODO (owner): chapter 01 is draft copy, shown without a label for a client preview. Replace it with
  the real founding story (and add founding year / founder if wanted) before public launch.
*/

const chapters = [
  { id: "beginning", n: "01", title: "From a single arrangement" },
  { id: "approach", n: "02", title: "Listening first" },
  { id: "venues", n: "03", title: "From chapels to ballrooms" },
  { id: "together", n: "04", title: "Tell us what you need" },
];

function ChapterHead({ n, title, id }: { n: string; title: string; id: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="font-display text-2xl text-primary italic">{n}</p>
      <h2 id={id} className="mt-2 scroll-mt-24 text-[clamp(2.1rem,4.4vw,3.4rem)]">
        {title}
      </h2>
    </Reveal>
  );
}

function Figure({ src, alt, caption, className }: { src: string; alt: string; caption?: string; className?: string }) {
  return (
    <figure className={cn("group", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="photo-zoom object-cover" />
        {/* A thin inner frame draws in on hover, like a mount around a print. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 scale-[1.03] border border-white/70 opacity-0 transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 sm:inset-4"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 flex items-center text-sm text-muted-foreground transition-colors duration-500 group-hover:text-foreground">
          <span aria-hidden="true" className="mr-3 h-px w-4 bg-current transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-10" />
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export default function AboutPage() {
  return (
    <article>
      {/* Hero */}
      <header className="relative isolate flex h-[calc(100svh-4.5rem)] min-h-[32rem] items-end overflow-hidden">
        <Image
          src="/images/hero/royal-tulip-gunung-geulis.webp"
          alt="White arches with pastel flower arrangements under a tent, Royal Tulip Gunung Geulis"
          fill
          priority
          sizes="100vw"
          className="photo-settle -z-20 object-cover"
        />
        {/* Scrim: keeps the white title above 4.5:1 on any part of the photo. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(41,37,34,0)_30%,rgba(41,37,34,0.82)_72%,rgba(41,37,34,0.9)_100%)]" />
        <div className="container-page pb-14 text-center text-white lg:pb-20">
          <p className="text-sm text-white/90">Our story</p>
          <h1 className="mt-3 text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[1] [&_em]:text-white">
            About <em>Nona Rangkai</em>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base text-white/90 sm:text-lg">
            A florist arranging flowers for gifts, weddings, and events.
          </p>
        </div>
      </header>

      {/* Intro + chapter index */}
      <section className="container-page py-20 sm:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-snug">
            We make hand bouquets, vase arrangements, and floral decor. Every piece starts with the same questions: who it is for, and what mood it should set.
          </p>
        </Reveal>
        <nav aria-label="Chapters" className="mx-auto mt-14 max-w-xl border-y">
          <ol className="divide-y">
            {chapters.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="group flex min-h-14 items-center gap-5 text-left transition-colors hover:text-primary">
                  <span className="font-display text-xl text-primary italic">{c.n}</span>
                  <span className="flex-1">{c.title}</span>
                  <span aria-hidden="true" className="text-muted-foreground transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* 01: origin (dummy) */}
      <section aria-labelledby="beginning" className="border-t py-20 sm:py-28">
        <div className="container-page">
          <ChapterHead {...chapters[0]} />
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5 lg:col-start-2">
              <Figure
                src="/images/portfolio/bunga-rampai-restaurant/04.webp"
                alt="Foliage and yellow flowers on a carved wooden table"
                caption="Table arrangement, Bunga Rampai Restaurant"
              />
            </Reveal>
            <Reveal delay={120} className="max-w-prose lg:col-span-5">
              <div className="space-y-5 text-lg leading-relaxed">
                <p>
                  Nona Rangkai began at a small table at home, where the first flowers were arranged for a close friend&rsquo;s birthday. From that one bouquet, the next orders came by word of mouth.
                </p>
                <p className="text-muted-foreground">
                  Today Nona Rangkai makes hand bouquets, vase arrangements, and decor for weddings and events. The way we work has not changed: listen first, then choose the flowers.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02: approach */}
      <section aria-labelledby="approach" className="border-t py-20 sm:py-28">
        <div className="container-page">
          <ChapterHead {...chapters[1]} />
          <Reveal className="mx-auto mt-8 max-w-xl text-center text-lg leading-relaxed text-muted-foreground">
            <p>
              A gift for someone dear and decor for an event space call for different compositions. So the first conversation decides a lot: who will receive the flowers, where they will stand, and which colours are already in the room.
            </p>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
            <Reveal>
              <Figure
                src="/images/portfolio/amaryllis-boutique-resort/03.webp"
                alt="White and green flowers in a vase in a garden"
                caption="Siraman and midodareni, Amaryllis Boutique Resort"
              />
            </Reveal>
            <Reveal delay={120} className="sm:mt-24">
              <Figure
                src="/images/portfolio/seribu-rasa-menteng/01.webp"
                alt="Flower and foliage arch with candles along the aisle"
                caption="Wedding, Seribu Rasa Menteng"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full-bleed pause */}
      <div className="group relative aspect-[4/5] overflow-hidden sm:aspect-[21/9]">
        <Image
          src="/images/hero/plataran-dharmawangsa-merah-hijau.webp"
          alt="Long table dressed in red and green flowers leading to a floral arch under crystal chandeliers"
          fill
          sizes="100vw"
          className="photo-zoom photo-zoom-soft object-cover"
        />
      </div>

      {/* 03: venues */}
      <section aria-labelledby="venues" className="py-20 sm:py-28">
        <div className="container-page">
          <ChapterHead {...chapters[2]} />
          <Reveal className="mx-auto mt-8 max-w-xl text-center text-lg leading-relaxed text-muted-foreground">
            <p>
              So far we have set up decor at {venues.length} venues: chapels and churches, restaurants, gardens, resorts, and hotel ballrooms. For weddings, engagements, sangjit and siraman ceremonies, and birthdays.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              { src: "/images/portfolio/canisius-chapel/01.webp", alt: "Chapel aisle dressed with red flower arrangements", caption: "Wedding blessing, Canisius Chapel" },
              { src: "/images/portfolio/the-chinese-national-restaurant/02.webp", alt: "Long table dressed with orange and red flowers in a restaurant", caption: "Sangjit, The Chinese National Restaurant" },
              { src: "/images/portfolio/the-rooang-at-bimasena/02.webp", alt: "Long black-clothed table with pink bougainvillea", caption: "60th birthday, The Rooang at Bimasena" },
            ].map((f, i) => (
              <Reveal key={f.src} delay={i * 110}>
                <Figure {...f} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-16 max-w-4xl">
            <h3 className="text-center font-sans text-sm font-medium">Venues we have decorated</h3>
            <ul className="mt-6 columns-2 gap-8 text-sm text-muted-foreground sm:columns-3 lg:columns-4">
              {venues.map((v) => (
                <li key={v} className="mb-2 break-inside-avoid">
                  {v}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Typographic pause */}
      <section aria-label="Our line" className="bg-secondary py-24 sm:py-32">
        <Reveal className="container-page text-center">
          <p className="mx-auto max-w-4xl font-display text-[clamp(2.4rem,6vw,5rem)] leading-[1.05]">
            Arranging flowers, <em className="text-primary italic">keeping stories.</em>
          </p>
        </Reveal>
      </section>

      {/* 04: closing */}
      <section aria-labelledby="together" className="py-20 sm:py-28">
        <div className="container-page">
          <ChapterHead {...chapters[3]} />
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="max-w-prose lg:col-span-5 lg:col-start-2">
              <p className="text-lg leading-relaxed text-muted-foreground">
                For a personal gift, a family occasion, or a company order, start with a short message. Tell us who or what it is for, and when you need it.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppCTA message={site.whatsappGreeting} size="lg">
                  Consult on WhatsApp
                </WhatsAppCTA>
                <Link href="/portfolio" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  View portfolio
                </Link>
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <Figure
                src="/images/portfolio/kembang-goela/01.webp"
                alt="Pink and green tropical arrangements in a dark dining room"
                caption="Wedding, Kembang Goela"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </article>
  );
}
