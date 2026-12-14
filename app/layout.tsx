import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { DEFAULT_LOGO, SITE_URL, home, site, siteProps } from "@/content/load";
import "./globals.css";

// Fonts are bundled at build time and served from lawai.ch itself (no requests to Google).
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const description = site.seo?.description || site.footer?.tagline || undefined;
const shareImage = home.hero?.photo?.src;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { absolute: site.seo?.homeTitle || "la wai | Pilates" },
  description,
  openGraph: {
    type: "website",
    locale: "de_CH",
    title: site.seo?.homeTitle || "la wai | Pilates",
    description,
    images: shareImage ? [{ url: shareImage }] : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#110e0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de-CH"
      className={`${archivo.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SiteShell {...siteProps} fallbackLogo={DEFAULT_LOGO}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
