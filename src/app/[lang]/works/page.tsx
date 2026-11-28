import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import { ContactBand, PageHero } from "@/components/Shared";
import { WorksGrid } from "@/components/Works";
import { categories, works } from "@/lib/content";
import { pages } from "@/lib/copy";
import { isLang, locales, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: pages.works.metaTitle[lang], alternates: { canonical: `/${lang}/works`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/works`])) } };
}

export default async function Works({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const p = pages.works;
  return (
    <>
      <PageHero eyebrow={p.eyebrow[lang]} title={p.title[lang]} accent={p.accent[lang]} sub={p.sub[lang]} />
      <section className="section-tight works-page">
        <div className="container">
          <WorksGrid works={works} lang={lang} categories={categories} />
          <div className="center-row">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
              <Icon name="instagram" size={18} /> {p.more[lang]} · {site.instagramHandle}
            </a>
          </div>
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
