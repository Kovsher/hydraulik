"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ui } from "@/lib/copy";
import type { Lang, Tx } from "@/lib/i18n";
import type { Work } from "@/lib/content";
import { Icon } from "./Icons";

/** "5 zdjęć" / "3 фото" / "3 photos": only Polish and English change the word with the number. */
const photosLabel = (n: number, lang: Lang) => {
  if (lang === "pl") return `${n} ${n === 1 ? "zdjęcie" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "zdjęcia" : "zdjęć"}`;
  if (lang === "en") return `${n} ${n === 1 ? "photo" : "photos"}`;
  return `${n} фото`;
};

const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function WorkCard({ work, lang, cat, onOpen, index }: { work: Work; lang: Lang; cat: string; onOpen: () => void; index: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const cover = work.images[0];

  const start = () => {
    const v = video.current;
    if (!v || !work.video || !canHover()) return;
    if (!v.src) v.src = work.video;
    v.currentTime = 0;
    v.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    video.current?.pause();
    setPlaying(false);
  };

  return (
    <li className="work" data-reveal style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
      <button type="button" className="work-card spot" onClick={onOpen} onMouseEnter={start} onMouseLeave={stop} onFocus={start} onBlur={stop} data-cursor={work.kind === "reel" ? ui.play[lang] : ui.view[lang]}>
        <span className="work-media">
          <Image src={cover.src} alt={work.title[lang]} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" className="work-img" />
          {work.video && <video ref={video} className={`work-video${playing ? " is-on" : ""}`} muted loop playsInline preload="none" aria-hidden="true" />}
          <span className="work-shade" aria-hidden="true" />
          <span className="work-badge">
            <Icon name={work.kind === "reel" ? "play" : "plus"} size={14} />
            {work.kind === "reel" ? ui.reel[lang] : photosLabel(work.images.length, lang)}
          </span>
        </span>
        <span className="work-meta">
          <span className="mono">{cat}</span>
          <span className="work-title">{work.title[lang]}</span>
        </span>
      </button>
    </li>
  );
}

function Lightbox({ works, index, lang, categories, onClose, onMove }: { works: Work[]; index: number; lang: Lang; categories: Record<string, Tx>; onClose: () => void; onMove: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);
  const work = works[index];
  const touch = useRef(0);

  useEffect(() => {
    ref.current?.showModal();
  }, []);
  useEffect(() => setSlide(0), [index]);

  const go = useCallback((d: number) => {
    if (work.kind === "photos" && work.images.length > 1) {
      const n = slide + d;
      if (n >= 0 && n < work.images.length) return setSlide(n);
    }
    onMove((index + d + works.length) % works.length);
  }, [work, slide, index, works.length, onMove]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go]);

  const img = work.images[slide];
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={work.title[lang]}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div
        className="lightbox-inner"
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
      >
        <div className="lightbox-stage" key={`${work.slug}-${slide}`}>
          {work.kind === "reel" && work.video ? (
            <video src={work.video} poster={img.src} controls autoPlay playsInline className="lightbox-video" />
          ) : (
            <Image src={img.src} alt={work.title[lang]} width={img.w} height={img.h} sizes="(max-width: 900px) 100vw, 60vw" className="lightbox-img" quality={85} priority />
          )}
          {work.kind === "photos" && work.images.length > 1 && (
            <div className="lightbox-dots" aria-hidden="true">
              {work.images.map((_, i) => (
                <i key={i} className={i === slide ? "is-on" : undefined} />
              ))}
            </div>
          )}
        </div>
        <div className="lightbox-info">
          <span className="mono">
            {String(index + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")} · {categories[work.cat]?.[lang]}
          </span>
          <h2>{work.title[lang]}</h2>
          <p>{work.note[lang]}</p>
          <a href={work.ig} target="_blank" rel="noopener noreferrer" className="text-link">
            <Icon name="instagram" size={16} /> {ui.onInstagram[lang]}
          </a>
          <div className="lightbox-nav">
            <button type="button" className="round-link" aria-label={ui.prev[lang]} onClick={() => go(-1)}>
              <Icon name="chevronLeft" size={20} />
            </button>
            <button type="button" className="round-link" aria-label={ui.next[lang]} onClick={() => go(1)}>
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </div>
        <button type="button" className="lightbox-close" aria-label={ui.close[lang]} onClick={() => ref.current?.close()}>
          <Icon name="close" size={24} />
        </button>
      </div>
    </dialog>
  );
}

/** Filterable grid of jobs with a lightbox. `filter` shows category chips; `limit` caps the count (home page). */
export function WorksGrid({ works, lang, categories, filter = true, initial = "all", limit }: { works: Work[]; lang: Lang; categories: Record<string, Tx>; filter?: boolean; initial?: string; limit?: number }) {
  const [cat, setCat] = useState(initial);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (!filter) return;
    const q = new URLSearchParams(window.location.search).get("k");
    if (q && categories[q]) setCat(q);
  }, [filter, categories]);

  const list = useMemo(() => {
    const l = cat === "all" ? works : works.filter((w) => w.cat === cat);
    return limit ? l.slice(0, limit) : l;
  }, [works, cat, limit]);

  const choose = (c: string) => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === "all") url.searchParams.delete("k");
    else url.searchParams.set("k", c);
    window.history.replaceState(null, "", url);
  };

  const present = Object.keys(categories).filter((c) => works.some((w) => w.cat === c));

  return (
    <>
      {filter && (
        <div className="chip-row works-filter" role="group">
          <button type="button" className={`chip${cat === "all" ? " is-on" : ""}`} aria-pressed={cat === "all"} onClick={() => choose("all")}>
            {ui.all[lang]} <small>{works.length}</small>
          </button>
          {present.map((c) => (
            <button type="button" key={c} className={`chip${cat === c ? " is-on" : ""}`} aria-pressed={cat === c} onClick={() => choose(c)}>
              {categories[c][lang]} <small>{works.filter((w) => w.cat === c).length}</small>
            </button>
          ))}
        </div>
      )}
      <ul className="works-grid" key={cat}>
        {list.map((w, i) => (
          <WorkCard key={w.slug} work={w} lang={lang} cat={categories[w.cat]?.[lang] ?? ""} index={i} onOpen={() => setOpen(i)} />
        ))}
      </ul>
      {open !== null && <Lightbox works={list} index={open} lang={lang} categories={categories} onClose={() => setOpen(null)} onMove={setOpen} />}
    </>
  );
}
