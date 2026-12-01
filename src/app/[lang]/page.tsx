import Link from "next/link";
import { FaqList, faqJsonLd } from "@/components/Faq";
import { Hero } from "@/components/home/Hero";
import { Manifest } from "@/components/home/Manifest";
import { Reviews } from "@/components/home/Reviews";
import { Problems, ServicesGrid, Steps } from "@/components/home/Sections";
import { Icon } from "@/components/Icons";
import { ContactBand, Marquee } from "@/components/Shared";
import { WorksGrid } from "@/components/Works";
import { categories, works } from "@/lib/content";
import { home, services, ui } from "@/lib/copy";
import { href, isLang, type Lang } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const ticker = [...services.map((s) => s.title[lang]), home.facts.area[lang]];

  return (
    <>
      <Hero lang={lang} />
      <Marquee items={ticker} outline />
      <Problems lang={lang} />
      <ServicesGrid lang={lang} />
      <Manifest lang={lang} />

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
              {ui.allWorks[lang]} · {works.length} <Icon name="arrow" size={18} />
            </Link>
          </div>
          <WorksGrid works={works} lang={lang} categories={categories} filter={false} limit={8} />
        </div>
      </section>

      <Reviews lang={lang} />
      <Steps lang={lang} />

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
