import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icons";
import { LeadButton } from "@/components/LeadModal";
import { ContactBand, Marquee, Words } from "@/components/Shared";
import { stills } from "@/lib/content";
import { home, pages, ui } from "@/lib/copy";
import { isLang, locales, type Lang } from "@/lib/i18n";
import { brands, site } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: pages.about.metaTitle[lang], alternates: { canonical: `/${lang}/about`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/about`])) } };
}

const gallery = ["siarhei-showroom", "process-roughin", "siarhei-tools", "process-tece", "siarhei-selfie", "process-pipes"];
const helpers = ["helper-cat-1", "helper-dog-1", "helper-cat-2", "helper-dog-2", "helper-cat-3", "helper-cat-4"];

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const p = pages.about;

  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div className="about-hero-text">
            <p className="eyebrow fade-up">{p.eyebrow[lang]}</p>
            <h1 className="page-title">
              <span className="hero-line">
                <Words text={p.title[lang]} />
              </span>
              <span className="hero-line accent-line">
                <Words text={p.accent[lang]} delay={0.2} />
              </span>
            </h1>
            <p className="about-lead fade-up" style={{ "--fd": "0.45s" } as React.CSSProperties}>
              {p.lead[lang]}
            </p>
            <ul className="about-badges fade-up" style={{ "--fd": "0.6s" } as React.CSSProperties}>
              <li>
                <strong>10+</strong> {home.facts[0].label[lang]}
              </li>
              <li>
                <Icon name="shield" size={22} /> {home.factWarranty[lang]}
              </li>
              <li>
                <Icon name="bolt" size={22} /> {home.factUrgent[lang]}
              </li>
            </ul>
            <div className="hero-actions fade-up" style={{ "--fd": "0.7s" } as React.CSSProperties}>
              <LeadButton className="btn btn-primary btn-lg">
                {ui.order[lang]} <Icon name="arrow" size={18} />
              </LeadButton>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-lg">
                <Icon name="instagram" size={18} /> {site.instagramHandle}
              </a>
            </div>
          </div>
          <div className="about-hero-photo fade-up" style={{ "--fd": "0.3s" } as React.CSSProperties}>
            <Image src={stills["siarhei-shower"].src} alt={`${p.title[lang]} ${p.accent[lang]}`} fill priority sizes="(max-width: 900px) 100vw, 42vw" />
            <span className="about-hero-tag mono">
              <i className="pulse" aria-hidden="true" /> {ui.urgent[lang]}
            </span>
          </div>
        </div>
      </section>

      <section className="section principles">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{p.principlesTitle[lang]}</p>
          </div>
          <ol className="principles-grid">
            {p.principles.map((x, i) => (
              <li key={i} className="spot" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="mono">0{i + 1}</span>
                <h3>{x.t[lang]}</h3>
                <p>{x.b[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-strip" aria-hidden="true">
        <div className="about-strip-row" data-parallax="0.06">
          {gallery.map((k) => (
            <div key={k} className="about-strip-item">
              <Image src={stills[k].src} alt="" fill sizes="(max-width: 700px) 45vw, 22vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="section objects">
        <div className="container objects-grid">
          <div data-reveal>
            <p className="eyebrow">{p.objectsTitle[lang]}</p>
            <h2 className="h2">{home.aboutTitle[lang]}</h2>
          </div>
          <ul className="objects-list">
            {p.objects.map((o, i) => (
              <li key={i} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {o[lang]}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="brands">
        <p className="container eyebrow">{home.brandsEyebrow[lang]}</p>
        <Marquee items={brands} />
      </section>

      <section className="section helpers-page">
        <div className="container">
          <div className="section-head" data-reveal>
            <p className="eyebrow">{home.helpers[lang]}</p>
            <h2 className="h2">{home.helpersNote[lang]}</h2>
          </div>
          <ul className="helpers-grid">
            {helpers.map((k, i) => (
              <li key={k} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                <Image src={stills[k].src} alt="" fill sizes="(max-width: 700px) 50vw, 16vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand lang={lang} />
    </>
  );
}
