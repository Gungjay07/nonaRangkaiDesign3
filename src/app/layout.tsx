import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Gotu } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollStepper } from "@/components/layout/scroll-stepper";
import { SiteHeader } from "@/components/layout/site-header";
import { TouchActive } from "@/components/layout/touch-active";
import { site } from "@/data/site";
import "./globals.css";

// Fonts from the Nona Rangkai Canva website template: Gotu for headings, Be Vietnam Pro for body and UI.
const gotu = Gotu({
  variable: "--font-gotu",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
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
    <html lang="en" data-scroll-behavior="smooth" className={`${gotu.variable} ${beVietnamPro.variable} h-full antialiased`}>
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
