import type { Metadata } from "next";
import { PortfolioBrowser } from "@/components/portfolio/portfolio-browser";
import { SectionHeading } from "@/components/shared/section-heading";
import { portfolioCategories, publishedPortfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Dekorasi bunga Nona Rangkai untuk pernikahan, pertunangan, sangjit, dan ulang tahun di berbagai venue di Jakarta dan sekitarnya.",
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
        description="Dekorasi yang sudah kami tata, dari kapel dan restoran sampai taman dan ballroom hotel."
      />
      <div className="mt-14">
        {publishedPortfolio.length > 0 ? (
          <PortfolioBrowser projects={publishedPortfolio} categories={portfolioCategories} />
        ) : (
          <p className="max-w-xl rounded-md border border-dashed border-input bg-card p-8 text-muted-foreground">
            Project akan ditampilkan di sini setelah foto dan detailnya tersedia.
          </p>
        )}
      </div>
    </div>
  );
}
