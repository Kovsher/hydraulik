import Link from "next/link";
import { FaqList, faqJsonLd } from "@/components/Faq";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { Flow } from "@/components/home/Flow";
import { Hero } from "@/components/home/Hero";
import { Manifest } from "@/components/home/Manifest";
import { Process } from "@/components/home/Process";
import { ServicesStack } from "@/components/home/ServicesStack";
import { Icon } from "@/components/Icons";
import { ContactBand, Marquee } from "@/components/Shared";
import { WorksGrid } from "@/components/Works";
import { categories, stills, works } from "@/lib/content";
import { home, services, ui } from "@/lib/copy";
import { href, isLang, type Lang } from "@/lib/i18n";
import { brands } from "@/lib/site";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const counts = Object.fromEntries(services.map((s) => [s.id, works.filter((w) => w.cat === s.id).length]));
  const ticker = services.map((s) => s.title[lang]);

  return (
    <>
      <Hero lang={lang} />
      <Marquee items={ticker} outline />
      <Manifest lang={lang} />
      <Flow lang={lang} />
      <ServicesStack lang={lang} counts={counts} />

      <section className="section works-home" id="works">
        <div className="container">
          <div className="section-head split-head" data-reveal>
            <div>
              <p className="eyebrow">{home.worksEyebrow[lang]}</p>
              <h2 className="h2">
                {home.worksTitle[lang]}
                <br />
                <span className="accent">{home.worksAccent[lang]}</span>
              </h2>
              <p className="section-sub">{home.worksSub[lang]}</p>
            </div>
            <Link href={href(lang, "/works")} className="btn btn-outline">
              {ui.allWorks[lang]} <Icon name="arrow" size={18} />
            </Link>
          </div>
          <WorksGrid works={works} lang={lang} categories={categories} limit={8} />
          <div className="center-row">
            <Link href={href(lang, "/works")} className="btn btn-primary btn-lg">
              {ui.allWorks[lang]} · {works.length} <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Process lang={lang} />

      <section className="brands" aria-label={home.brandsEyebrow[lang]}>
        <p className="container eyebrow">{home.brandsEyebrow[lang]}</p>
        <Marquee items={brands} reverse />
      </section>

      <AboutTeaser lang={lang} stills={stills} />

      <section className="section faq-home">
        <div className="container faq-grid">
          <div data-reveal>
            <p className="eyebrow">{home.faqEyebrow[lang]}</p>
            <h2 className="h2">{home.faqTitle[lang]}</h2>
          </div>
          <FaqList lang={lang} />
        </div>
      </section>

      <ContactBand lang={lang} id="contact" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(lang)) }} />
    </>
  );
}
