import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { InputModality } from "@/components/util/InputModality";
import { JsonLd } from "@/components/util/JsonLd";
import { HOME } from "@/content/pages";
import { DEFAULT_SHARE_IMAGE } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";
import "./big-type.css";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-instrument",
  display: "swap",
});

// Headlines use the wide cut, so the width axis has to ship with the font.
const archivo = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Used for payloads and coordinate labels, not preloaded on every route.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

const title = `${SITE_NAME} | Missed-Call Text-Back for Plumbing & Heating Shops`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description: HOME.metaDescription,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title,
    description: HOME.metaDescription,
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: HOME.metaDescription,
    images: [DEFAULT_SHARE_IMAGE],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0F3B2C",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#firm`,
  name: SITE_NAME,
  url: SITE_URL,
  description: HOME.metaDescription,
  image: `${SITE_URL}${DEFAULT_SHARE_IMAGE.url}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Morristown",
    addressRegion: "NJ",
    addressCountry: "US",
  },
  knowsAbout: [
    "Missed-call text-back",
    "Booking links and calendars",
    "Business texting registration",
  ],
};

const skip =
  "skip-link sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-4 focus-visible:z-[60] focus-visible:bg-forest focus-visible:px-4 focus-visible:py-3 focus-visible:font-semibold focus-visible:text-ivory";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-motion="on"
      data-scroll-behavior="smooth"
      className={`${instrument.variable} ${archivo.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <InputModality />
        <JsonLd data={organization} />
        <a href="#main" className={skip}>
          Skip to content
        </a>
        <a href="#site-footer" className={skip}>
          Skip to footer
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
