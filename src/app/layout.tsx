import type { Metadata } from "next";
import localFont from "next/font/local";
import { CookieBanner } from "../components/CookieBanner";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { sitePath } from "../lib/site-path";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  variable: "--font-display",
  weight: "500 800",
  display: "swap",
});

const lato = localFont({
  src: [
    { path: "./fonts/lato-300-latin.woff2", weight: "300", style: "normal" },
    { path: "./fonts/lato-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-700-latin.woff2", weight: "700", style: "normal" },
    { path: "./fonts/lato-900-latin.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.syba.agency.fr"),
  title: {
    default: "SYBA Agency",
    template: "%s — SYBA Agency",
  },
  description:
    "Syba Agency conçoit des stratégies de communication sur-mesure et des identités visuelles fortes pour marquer les esprits et engager votre audience.",
  openGraph: {
    title: "SYBA Agency",
    description:
      "Syba Agency conçoit des stratégies de communication sur-mesure et des identités visuelles fortes pour marquer les esprits et engager votre audience.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYBA Agency",
    description:
      "Syba Agency conçoit des stratégies de communication sur-mesure et des identités visuelles fortes pour marquer les esprits et engager votre audience.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href={sitePath("/favicon.png")} type="image/png" />
        <link rel="shortcut icon" href={sitePath("/favicon.png")} type="image/png" />
        <link rel="apple-touch-icon" href={sitePath("/favicon.png")} />
      </head>
      <body className={`${montserrat.variable} ${lato.variable}`}>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
        <CookieBanner />
      </body>
    </html>
  );
}
