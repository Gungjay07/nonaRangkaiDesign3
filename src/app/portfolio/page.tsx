import type { Metadata } from "next";
import { PortfolioBrowser } from "@/components/portfolio/portfolio-browser";
import { portfolioCategories, publishedPortfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Nona Rangkai floral decor for weddings, engagements, sangjit ceremonies, and birthdays at venues in and around Jakarta.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="pb-28">
      <div className="container-page pt-10 pb-2 text-center lg:pt-14">
        <h1 className="text-[clamp(2rem,4vw,3rem)]">
          Decor <em>portfolio</em>
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          Decor we have set up, from chapels and restaurants to gardens and hotel ballrooms.
        </p>
      </div>
      <PortfolioBrowser projects={publishedPortfolio} categories={portfolioCategories} />
    </div>
  );
}
