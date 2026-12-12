import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio/portfolio-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { publishedPortfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Karya Nona Rangkai: dekorasi akad, ruang acara, rangkaian meja, dan hadiah bunga.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="container-page pt-12 pb-24 lg:pt-20 lg:pb-32">
      <SectionHeading
        as="h1"
        title={
          <>
            Portfolio <em>karya.</em>
          </>
        }
        description="Pekerjaan yang sudah ditata, dari dekorasi tepi danau sampai rangkaian di atas meja tamu."
      />
      <div className="mt-14">
        {publishedPortfolio.length > 0 ? (
          <PortfolioGrid projects={publishedPortfolio} />
        ) : (
          <p className="max-w-xl rounded-md border border-dashed border-input bg-card p-8 text-muted-foreground">
            Project akan ditampilkan di sini setelah foto dan detailnya tersedia.
          </p>
        )}
      </div>
    </div>
  );
}
