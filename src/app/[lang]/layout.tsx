import type { Metadata, Viewport } from "next";
import { Geologica, JetBrains_Mono, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { CursorLabel } from "@/components/CursorLabel";
import { Effects } from "@/components/Effects";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { MobileBar } from "@/components/MobileBar";
import { meta, ui } from "@/lib/copy";
import { isLang, locales, ogLocale, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import reviews from "@/content/reviews.json";
import "../globals.css";

const display = Geologica({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-mono", display: "swap" });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.title[lang], template: `%s — ${lang === "pl" ? "Hydraulik Warszawa" : lang === "en" ? "Plumber Warsaw" : lang === "ru" ? "Сантехник Варшава" : "Сантехнік Варшава"}` },
    description: meta.description[lang],
    alternates: { canonical: `/${lang}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
    openGraph: { type: "website", locale: ogLocale[lang], siteName: "Hydraulik Warszawa", images: ["/media/hero-site-poster.webp"] },
    // Stays out of search until the client approves the launch.
    robots: process.env.NEXT_PUBLIC_SITE_LIVE === "1" ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#02040a" };

/** Shows the intro once per session, only on a home page, never with reduced motion. */
const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('hw-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches||location.pathname.split('/').filter(Boolean).length>1){d.classList.add('no-intro')}sessionStorage.setItem('hw-intro','1')}catch(e){d.classList.add('no-intro')}`;

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;

  const business = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "Hydraulik Warszawa — Siarhei",
    url: site.url,
    telephone: "+48576405380",
    areaServed: ["Warszawa", "Warsaw metropolitan area"],
    aggregateRating: { "@type": "AggregateRating", ratingValue: reviews.rating, reviewCount: reviews.count },
    address: { "@type": "PostalAddress", addressLocality: "Warszawa", addressCountry: "PL" },
    sameAs: [site.instagram, site.facebook],
  };

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {ui.skip[lang]}
        </a>
        <Intro />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <MobileBar lang={lang} />
        <CursorLabel />
        <Effects />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </body>
    </html>
  );
}
