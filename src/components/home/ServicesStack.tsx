"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { home, services, ui } from "@/lib/copy";
import { href, type Lang } from "@/lib/i18n";
import { reducedMotion } from "@/lib/motion";
import { Icon } from "../Icons";
import { LeadButton } from "../LeadModal";

/** Service cards pin one after another and stack up while scrolling. */
export function ServicesStack({ lang, counts }: { lang: Lang; counts: Record<string, number> }) {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = list.current;
    if (!root || reducedMotion()) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".stack-card"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        card.style.setProperty("--p", Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height)).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="section services-home" id="services">
      <div className="container">
        <div className="section-head split-head" data-reveal>
          <div>
            <p className="eyebrow">{home.servicesEyebrow[lang]}</p>
            <h2 className="h2">
              {home.servicesTitle[lang]}
              <br />
              <span className="accent">{home.servicesAccent[lang]}</span>
            </h2>
          </div>
          <Link href={href(lang, "/services")} className="btn btn-outline">
            {ui.allServices[lang]} <Icon name="arrow" size={18} />
          </Link>
        </div>
        <div className="stack" ref={list}>
          {services.map((s, i) => {
            const n = counts[s.id] ?? 0;
            return (
              <article className="stack-card" key={s.id} style={{ top: `calc(var(--header-h) + 16px + ${i * 12}px)` }}>
                <div className="stack-inner">
                  <div className="stack-media">
                    <Image src={s.image} alt={s.title[lang]} fill sizes="(max-width: 700px) 100vw, 480px" className="stack-img" />
                  </div>
                  <span className="stack-ghost" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="stack-body">
                    <div className="stack-top">
                      <span className="mono">
                        {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                      </span>
                      {n > 0 && (
                        <Link href={href(lang, `/works?k=${s.id}`)} className="mono stack-count">
                          {ui.seeWorks[lang]} · {n} <Icon name="arrowUpRight" size={14} />
                        </Link>
                      )}
                    </div>
                    <div className="stack-text">
                      <h3 className="stack-title">{s.title[lang]}</h3>
                      <p className="stack-lead">{s.lead[lang]}</p>
                      <ul className="stack-points">
                        {s.points.map((p, j) => (
                          <li key={j}>
                            <Icon name="check" size={16} /> {p[lang]}
                          </li>
                        ))}
                      </ul>
                      <div className="stack-actions">
                        <LeadButton topic={s.title[lang]} className="btn btn-primary">
                          {ui.order[lang]} <Icon name="arrow" size={18} />
                        </LeadButton>
                        <Link href={href(lang, `/services#${s.id}`)} className="btn btn-glass">
                          {ui.view[lang]}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
