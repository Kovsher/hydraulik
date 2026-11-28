import { contact, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Icon } from "./Icons";
import { LeadForm } from "./LeadForm";
import { WaterCaustics } from "./WaterCaustics";

export function Marquee({ items, outline = false, reverse = false, label }: { items: string[]; outline?: boolean; reverse?: boolean; label?: string }) {
  const row = (hidden: boolean) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className={outline && i % 2 ? "is-outline" : undefined}>
          {t}
          <i />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee${reverse ? " is-reverse" : ""}`} role="region" aria-label={label ?? items.join(", ")}>
      {row(false)}
      {row(true)}
    </div>
  );
}

/** Words that rise one by one (hero titles). */
export function Words({ text, delay = 0, step = 0.08 }: { text: string; delay?: number; step?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className="word" key={i}>
          <span style={{ "--d": `${(delay + i * step).toFixed(2)}s` } as React.CSSProperties}>{w}</span>
        </span>
      ))}
    </>
  );
}

export function PageHero({ eyebrow, title, accent, sub, children }: { eyebrow: string; title: string; accent?: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="container page-hero-inner">
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="page-title">
          <span className="hero-line">
            <Words text={title} />
          </span>
          {accent && (
            <span className="hero-line accent-line">
              <Words text={accent} delay={0.25} />
            </span>
          )}
        </h1>
        {sub && (
          <p className="page-sub fade-up" style={{ "--fd": "0.45s" } as React.CSSProperties}>
            {sub}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/** Closing band of every page: animated water, a big phone and the short form. */
export function ContactBand({ lang, id }: { lang: Lang; id?: string }) {
  return (
    <section className="contact-band" id={id}>
      <WaterCaustics />
      <div className="contact-veil" aria-hidden="true" />
      <div className="container contact-grid">
        <div data-reveal>
          <p className="eyebrow">{contact.eyebrow[lang]}</p>
          <h2 className="h2">
            {contact.title[lang]}
            <br />
            <span className="accent">{contact.accent[lang]}</span>
          </h2>
          <p className="section-sub">{contact.sub[lang]}</p>
          <a href={site.phoneHref} className="contact-phone">
            <small>
              <i className="pulse" aria-hidden="true" /> {ui.urgent[lang]}
            </small>
            <Icon name="phone" size={30} /> {site.phone}
          </a>
          <div className="contact-messengers">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="messenger">
              <Icon name="whatsapp" size={22} />
              <span>
                WhatsApp
                <small>{site.phone}</small>
              </span>
            </a>
            <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="messenger">
              <Icon name="telegram" size={22} />
              <span>
                Telegram
                <small>{site.telegramHandle}</small>
              </span>
            </a>
          </div>
        </div>
        <div className="contact-card" data-reveal style={{ transitionDelay: "120ms" }}>
          <h3 className="contact-card-title">{contact.formTitle[lang]}</h3>
          <LeadForm lang={lang} source="contact-band" />
        </div>
      </div>
    </section>
  );
}
