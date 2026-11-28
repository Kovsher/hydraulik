"use client";

import { useEffect, useRef } from "react";
import { home, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { reducedMotion, useScrollProgress } from "@/lib/motion";
import { site } from "@/lib/site";
import { Icon } from "../Icons";
import { LeadButton } from "../LeadModal";
import { Words } from "../Shared";

/** Full-screen water, words rising, and a "phone" playing the latest reel. Shrinks into a card on scroll. */
export function Hero({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const water = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLAnchorElement>(null);

  useScrollProgress(root, (p) => root.current?.style.setProperty("--p", p.toFixed(4)));

  useEffect(() => {
    const v = water.current;
    if (!v) return;
    if (reducedMotion()) {
      v.removeAttribute("autoplay");
      v.pause();
      return;
    }
    const ready = () => v.classList.add("is-ready");
    if (v.readyState >= 3) ready();
    v.addEventListener("canplay", ready);
    v.play().catch(() => {});
    return () => v.removeEventListener("canplay", ready);
  }, []);

  // Phone card tilts toward the cursor.
  useEffect(() => {
    const el = phone.current;
    if (!el || reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section className="hero" ref={root}>
      <div className="hero-sticky">
        <div className="hero-media">
          <video ref={water} className="hero-video" src="/media/water.mp4" poster="/media/water-poster.webp" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
        </div>

        <div className="container hero-content">
          <p className="hero-badge fade-up">
            <i className="pulse" aria-hidden="true" /> {ui.urgent[lang]}
          </p>
          <h1 className="hero-title">
            <span className="hero-line">
              <Words text={home.heroTitle[0][lang]} />
            </span>
            <span className="hero-line accent-line">
              <Words text={home.heroTitle[1][lang]} delay={0.18} />
            </span>
          </h1>
          <div className="hero-bottom">
            <p className="hero-lead fade-up" style={{ "--fd": "0.5s" } as React.CSSProperties}>
              {home.heroLead[lang]}
            </p>
            <div className="hero-actions fade-up" style={{ "--fd": "0.65s" } as React.CSSProperties}>
              <LeadButton className="btn btn-primary btn-lg">
                {ui.order[lang]} <Icon name="arrow" size={18} />
              </LeadButton>
              <a href={site.phoneHref} className="btn btn-glass btn-lg">
                <Icon name="phone" size={18} /> {site.phone}
              </a>
            </div>
          </div>
        </div>

        <a ref={phone} href={site.instagram} target="_blank" rel="noopener noreferrer" className="hero-phone fade-up" style={{ "--fd": "0.8s" } as React.CSSProperties} aria-label={`${home.heroReel[lang]} — Instagram ${site.instagramHandle}`}>
          <span className="hero-phone-frame">
            <video src="/media/hero-reel.mp4" poster="/media/hero-reel-poster.webp" autoPlay muted loop playsInline aria-hidden="true" />
            <span className="hero-phone-top" aria-hidden="true">
              <i /> {site.instagramHandle}
            </span>
            <span className="hero-phone-cap">
              <span className="mono">{home.heroReel[lang]}</span>
              <Icon name="instagram" size={18} />
            </span>
          </span>
        </a>

        <span className="hero-scroll" aria-hidden="true">
          <span />
        </span>
      </div>
    </section>
  );
}
