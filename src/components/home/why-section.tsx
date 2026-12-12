import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

/* TODO (owner): confirm these three points describe how Nona Rangkai really works. */
const points = [
  {
    title: "Konsultasi lebih dulu",
    body: "Warna, ukuran, dan suasana dibicarakan sebelum bunga dipilih, supaya rangkaian cocok dengan penerimanya.",
  },
  {
    title: "Disusun sesuai kebutuhan",
    body: "Hadiah personal dan dekorasi meja acara membutuhkan komposisi yang berbeda, dan keduanya kami susun begitu.",
  },
  {
    title: "Perhatian pada detail",
    body: "Bungkus, pita, dan letak tiap bunga diperhatikan satu per satu sebelum rangkaian selesai.",
  },
];

export function WhySection() {
  return (
    <section aria-labelledby="alasan-title" className="bg-secondary py-20 sm:py-28 lg:py-40">
      <div className="container-page">
        <SectionHeading
          title={
            <span id="alasan-title">
              Kenapa <em>Nona Rangkai.</em>
            </span>
          }
        />
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {points.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 150}
              className={`border-t border-foreground/30 pt-6 ${i === 1 ? "md:mt-12" : i === 2 ? "md:mt-24" : ""}`}
            >
              <span aria-hidden="true" className="font-display text-8xl leading-none text-primary italic">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-4xl">{p.title}</h3>
              <p className="mt-3 max-w-xs text-lg text-muted-strong">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
