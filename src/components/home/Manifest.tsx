"use client";

import { useRef } from "react";
import data from "@/content/reviews.json";
import { home, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { useScrollProgress } from "@/lib/motion";
import { site } from "@/lib/site";
import { Stars } from "../Contact";
import { Icon } from "../Icons";

/** Statement whose words light up one by one as it scrolls past, then the key facts. */
export function Manifest({ lang }: { lang: Lang }) {
  const root = useRef<HTMLDivElement>(null);
  const words = home.manifest[lang].split(" ");

  useScrollProgress(
    root,
    (p) => {
      const spans = root.current?.querySelectorAll<HTMLElement>(".mw");
      if (!spans) return;
      const pos = ((p - 0.12) / 0.5) * spans.length;
      spans.forEach((s, i) => {
        s.style.opacity = String(Math.min(1, Math.max(0.16, pos - i + 0.16)));
      });
    },
    "through",
  );

  return (
    <section className="manifest" id="about">
      <div className="container">
        <p className="eyebrow" data-reveal>
          {home.manifestEyebrow[lang]}
        </p>
        <div ref={root}>
          <p className="manifest-text">
            {words.map((word, i) => (
              <span className="mw" key={i}>
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
        <ul className="facts">
          <li data-reveal>
            <strong data-count={12} data-suffix="+">
              12+
            </strong>
            <span>{home.facts.years[lang]}</span>
          </li>
          <li data-reveal style={{ transitionDelay: "70ms" }}>
            <a href={site.google} target="_blank" rel="noopener noreferrer" className="fact-link">
              <strong>{data.rating.toLocaleString(lang, { minimumFractionDigits: 1 })}</strong>
              <Stars size={15} />
              <span>
                {data.count} {ui.rating[lang]}
              </span>
            </a>
          </li>
          <li data-reveal style={{ transitionDelay: "140ms" }}>
            <strong data-count={150} data-suffix="+">
              150+
            </strong>
            <span>{home.facts.jobs[lang]}</span>
          </li>
          <li data-reveal style={{ transitionDelay: "210ms" }} className="fact-icon">
            <Icon name="shield" size={44} />
            <span>{home.facts.warranty[lang]}</span>
          </li>
          <li data-reveal style={{ transitionDelay: "280ms" }} className="fact-icon">
            <Icon name="pin" size={44} />
            <span>{home.facts.area[lang]}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
