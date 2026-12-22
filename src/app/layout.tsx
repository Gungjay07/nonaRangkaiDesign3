import type { Metadata, Viewport } from "next";
import { DM_Sans, Marcellus } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollStepper } from "@/components/layout/scroll-stepper";
import { SiteHeader } from "@/components/layout/site-header";
import { TouchActive } from "@/components/layout/touch-active";
import { site } from "@/data/site";
import "./globals.css";

// Marcellus: flared capitals closest to the Nona Rangkai logo lettering, used for headings.
// DM Sans: round, open sans for UI and body, stays readable at small sizes.
const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.ogImage, width: 900, height: 900, alt: "Hand bouquet of cream and peach roses by Nona Rangkai" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [site.ogImage] },
};

export const viewport: Viewport = { themeColor: "#26382d", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <ScrollStepper />
        <TouchActive />
      </body>
    </html>
  );
}
