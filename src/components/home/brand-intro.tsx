import Image from "next/image";
import Link from "next/link";
import { ContactTrigger } from "@/components/shared/contact-trigger";
import { Reveal } from "@/components/shared/reveal";

/* href "#contact" opens the contact drawer instead of navigating. */
type Card = { href: string; title: string; cta: string } & (
  | { image: { src: string; alt: string } }
  | { statement: { lead: string; accent: string } }
);

/* Three doors into the brand. The last card is typographic on purpose: one quiet text panel among photos. */
const cards: Card[] = [
  {
    href: "/about",
    title: "Our story",
    cta: "Read more",
    image: {
      src: "/images/portfolio/plataran-dharmawangsa-merah-hijau/05.webp",
      alt: "Close view of green hydrangea and red flowers",
    },
  },
  {
    href: "/portfolio",
    title: "Decor portfolio",
    cta: "View our work",
    image: {
      src: "/images/portfolio/hermitage-the-portfolio-hotel/07.webp",
      alt: "Pink orchids and dark foliage hanging from the ceiling",
    },
  },
  {
    href: "#contact",
    title: "Consultation",
    cta: "Contact us",
    statement: { lead: "Tell us", accent: "what you need." },
  },
];

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="intro-title" className="text-[clamp(2rem,4vw,3.1rem)]">
            Meet <em>Nona Rangkai.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground sm:text-lg">
            A florist making hand bouquets, vase arrangements, and floral decor for gifts, weddings, and events. Every arrangement starts with simple questions: who it is for, and what mood it should set.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-4">
          {cards.map((c, i) => (
            <Reveal as="li" key={c.href} delay={i * 110}>
              {c.href === "#contact" ? (
                <ContactTrigger className="group block w-full text-center">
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
                </ContactTrigger>
              ) : (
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
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
