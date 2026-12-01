"use client";

import { useRef, useState } from "react";
import data from "@/content/reviews.json";
import { home, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Stars } from "../Contact";
import { Icon } from "../Icons";

type Review = { name: string; lang: string; stars: number; text: string };

const LONG = 240;

function Card({ r, lang }: { r: Review; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > LONG;
  const initials = r.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <li className="review">
      <div className="review-top">
        <Stars size={15} />
        <span className="review-lang mono">{r.lang.toUpperCase()}</span>
      </div>
      <p className={`review-text${long && !open ? " is-clamped" : ""}`} lang={r.lang}>
        {r.text}
      </p>
      {long && (
        <button type="button" className="review-more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? home.less[lang] : home.more[lang]}
        </button>
      )}
      <div className="review-who">
        <span className="review-avatar" aria-hidden="true">
          {initials}
        </span>
        <span>
          <strong>{r.name}</strong>
          <small>Google</small>
        </span>
      </div>
    </li>
  );
}

/** Hand-picked Google reviews (originals) in a swipe rail; the visitor's language comes first. */
export function Reviews({ lang }: { lang: Lang }) {
  const rail = useRef<HTMLUListElement>(null);
  const first = lang === "uk" ? "ru" : lang;
  const list = [...(data.reviews as Review[])].sort((a, b) => Number(b.lang === first) - Number(a.lang === first));
  const rating = data.rating.toLocaleString(lang, { minimumFractionDigits: 1 });

  const move = (d: number) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: d * ((card?.clientWidth ?? 320) + 16), behavior: "smooth" });
  };

  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews-head" data-reveal>
          <div>
            <p className="eyebrow">{home.reviewsEyebrow[lang]}</p>
            <h2 className="h2">{home.reviewsTitle[lang]}</h2>
          </div>
          <a href={site.google} target="_blank" rel="noopener noreferrer" className="reviews-score spot">
            <strong>{rating}</strong>
            <span>
              <Stars size={20} />
              <small>
                {data.count} {ui.rating[lang]}
              </small>
            </span>
            <Icon name="arrowUpRight" size={20} />
          </a>
        </div>
      </div>
      <ul className="reviews-rail" ref={rail} data-reveal>
        {list.map((r) => (
          <Card key={r.name} r={r} lang={lang} />
        ))}
      </ul>
      <div className="container reviews-foot">
        <p className="muted">{home.reviewsNote[lang]}</p>
        <div className="reviews-nav">
          <button type="button" className="round-link" aria-label={ui.prev[lang]} onClick={() => move(-1)}>
            <Icon name="chevronLeft" size={20} />
          </button>
          <button type="button" className="round-link" aria-label={ui.next[lang]} onClick={() => move(1)}>
            <Icon name="chevronRight" size={20} />
          </button>
          <a href={site.google} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            {home.reviewsAll[lang]} <Icon name="arrowUpRight" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
