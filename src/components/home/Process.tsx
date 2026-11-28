"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { home, steps } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";

const images = [
  "/media/stills/siarhei-selfie.webp",
  "/media/stills/siarhei-showroom.webp",
  "/media/stills/siarhei-tools.webp",
  "/media/stills/siarhei-shower.webp",
  "/media/works/zlote-kabiny/03.webp",
];

/** Sticky photo on one side, steps scrolling on the other; the active step drives the photo. */
export function Process({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>(".why-item");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section why" id="process">
      <div className="container why-grid" ref={root}>
        <div className="why-visual">
          <div className="why-sticky">
            {images.map((src, i) => (
              <Image key={src} src={src} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" className={i === active ? "is-on" : undefined} />
            ))}
            <div className="why-num" aria-hidden="true">
              {String(active + 1).padStart(2, "0")}
            </div>
            <div className="why-bar" aria-hidden="true">
              {images.map((src, i) => (
                <i key={src} className={i <= active ? "is-on" : undefined} />
              ))}
            </div>
          </div>
        </div>
        <div className="why-list">
          <p className="eyebrow">{home.processEyebrow[lang]}</p>
          <h2 className="h2 why-h">{home.processTitle[lang]}</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={i} className={`why-item${i === active ? " is-on" : ""}`} data-i={i}>
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title[lang]}</h3>
                <p>{s.body[lang]}</p>
                <span className="why-inline">
                  <Image src={images[i]} alt="" fill sizes="100vw" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
