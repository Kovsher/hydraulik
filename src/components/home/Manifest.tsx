"use client";

import { useRef } from "react";
import { home } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { useScrollProgress } from "@/lib/motion";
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
    <section className="manifest" id="about-me">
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
          {home.facts.map((f, i) => (
            <li key={i} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <strong data-count={f.value} data-suffix={f.suffix}>
                {f.value}
                {f.suffix}
              </strong>
              <span>{f.label[lang]}</span>
            </li>
          ))}
          <li data-reveal style={{ transitionDelay: "210ms" }} className="fact-icon">
            <Icon name="shield" size={44} />
            <span>{home.factWarranty[lang]}</span>
          </li>
          <li data-reveal style={{ transitionDelay: "280ms" }} className="fact-icon">
            <Icon name="bolt" size={44} />
            <span>{home.factUrgent[lang]}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
