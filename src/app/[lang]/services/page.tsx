import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { LeadButton } from "@/components/LeadModal";
import { ContactBand, PageHero } from "@/components/Shared";
import { worksIn } from "@/lib/content";
import { pages, services, ui } from "@/lib/copy";
import { href, isLang, locales, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: pages.services.metaTitle[lang], alternates: { canonical: `/${lang}/services`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/services`])) } };
}

export default async function Services({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const p = pages.services;

  return (
    <>
      <PageHero eyebrow={p.eyebrow[lang]} title={p.title[lang]} accent={p.accent[lang]} sub={p.sub[lang]}>
        <nav className="chip-row page-hero-chips fade-up" style={{ "--fd": "0.6s" } as React.CSSProperties} aria-label={ui.nav.services[lang]}>
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip">
              {s.title[lang]}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section-tight service-list">
        <div className="container">
          {services.map((s, i) => {
            const related = worksIn(s.id).slice(0, 4);
            return (
              <article key={s.id} id={s.id} className={`service-row${i % 2 ? " is-flip" : ""}`}>
                <div className="service-media" data-reveal>
                  <Image src={s.image} alt={s.title[lang]} fill sizes="(max-width: 900px) 100vw, 45vw" />
                  <span className="service-num mono">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="service-body" data-reveal style={{ transitionDelay: "100ms" }}>
                  <h2>{s.title[lang]}</h2>
                  <p className="service-lead">{s.lead[lang]}</p>
                  <ul className="stack-points">
                    {s.points.map((pt, j) => (
                      <li key={j}>
                        <Icon name="check" size={16} /> {pt[lang]}
                      </li>
                    ))}
                  </ul>
                  {related.length > 0 && (
                    <ul className="service-thumbs">
                      {related.map((w) => (
                        <li key={w.slug}>
                          <Link href={href(lang, `/works?k=${s.id}`)} title={w.title[lang]}>
                            <Image src={w.images[0].src} alt={w.title[lang]} fill sizes="120px" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="stack-actions">
                    <LeadButton topic={s.title[lang]} className="btn btn-primary">
                      {ui.order[lang]} <Icon name="arrow" size={18} />
                    </LeadButton>
                    {related.length > 0 && (
                      <Link href={href(lang, `/works?k=${s.id}`)} className="btn btn-outline">
                        {ui.seeWorks[lang]}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ContactBand lang={lang} />
    </>
  );
}
