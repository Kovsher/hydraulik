import Image from "next/image";
import Link from "next/link";
import { home, services, steps, ui } from "@/lib/copy";
import { href, type Lang } from "@/lib/i18n";
import { whatsappText } from "@/lib/site";
import { Messengers } from "../Contact";
import { Icon, type IconName } from "../Icons";

/** "What happened?" — one tap opens WhatsApp with the problem already written. */
export function Problems({ lang }: { lang: Lang }) {
  return (
    <section className="problems" aria-labelledby="problemsTitle">
      <div className="container problems-grid">
        <div data-reveal>
          <h2 className="problems-title" id="problemsTitle">
            {home.problemsTitle[lang]}
          </h2>
          <p className="problems-sub">{home.problemsSub[lang]}</p>
        </div>
        <ul className="problems-list">
          {home.problems.map((p, i) => (
            <li key={i} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
              <a href={whatsappText(p.msg[lang])} target="_blank" rel="noopener noreferrer" className="problem spot">
                <span className="problem-icon">
                  <Icon name={p.icon as IconName} size={24} />
                </span>
                <span className="problem-label">{p.label[lang]}</span>
                <Icon name="whatsapp" size={18} className="problem-wa" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Four services: the two the client wants to lead with (blockages, urgent) are larger. */
export function ServicesGrid({ lang }: { lang: Lang }) {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">{home.servicesEyebrow[lang]}</p>
          <h2 className="h2">
            {home.servicesTitle[lang]} <span className="accent">{home.servicesAccent[lang]}</span>
          </h2>
        </div>
        <div className="svc-grid">
          {services.map((s, i) => (
            <article key={s.id} id={s.id} className={`svc${s.accent ? " is-accent" : ""}`} data-reveal style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
              <div className="svc-media">
                <Image src={s.image} alt={s.title[lang]} fill sizes="(max-width: 900px) 100vw, 40vw" />
              </div>
              <div className="svc-body">
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title[lang]}</h3>
                <p>{s.lead[lang]}</p>
                <ul className="svc-points">
                  {s.points.map((pt, j) => (
                    <li key={j}>
                      <Icon name="check" size={16} /> {pt[lang]}
                    </li>
                  ))}
                </ul>
                <div className="svc-actions">
                  <Messengers lang={lang} msg={s.msg} size="md" />
                  {s.cat && (
                    <Link href={href(lang, `/works?k=${s.cat}`)} className="text-link">
                      {ui.nav.works[lang]} <Icon name="arrow" size={16} />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Steps({ lang }: { lang: Lang }) {
  return (
    <section className="section steps">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">{home.stepsEyebrow[lang]}</p>
          <h2 className="h2">{home.stepsTitle[lang]}</h2>
        </div>
        <ol className="steps-grid">
          {steps.map((s, i) => (
            <li key={i} className="spot" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="steps-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title[lang]}</h3>
              <p>{s.body[lang]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
