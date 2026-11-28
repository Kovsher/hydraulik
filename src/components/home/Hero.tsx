"use client";

import { useEffect, useRef, useState } from "react";
import { home, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { reducedMotion, useScrollProgress } from "@/lib/motion";
import { site } from "@/lib/site";
import { Icon } from "../Icons";
import { LeadButton } from "../LeadModal";
import { Words } from "../Shared";

/**
 * Seconds where each scene of /media/hero-site.mp4 takes over (middle of each crossfade).
 * The montage is built in scripts/build_hero.sh: 5 clips × 4.5 s, 0.8 s crossfades, 19.3 s total.
 */
const CUTS = [0, 4.1, 7.8, 11.5, 15.2];
const LENGTH = 19.3;

const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

/** Documentary-style opening: plumbers at work on site, viewfinder frame, scene captions synced to the footage. */
export function Hero({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const phone = useRef<HTMLAnchorElement>(null);
  const bars = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState(0);

  useScrollProgress(root, (p) => root.current?.style.setProperty("--p", p.toFixed(4)));

  // Pick the file for the screen, start playback, and drive captions + progress bars from currentTime.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reducedMotion()) return;
    v.src = window.matchMedia("(max-width: 700px)").matches ? "/media/hero-site-sm.mp4" : "/media/hero-site.mp4";
    const ready = () => v.classList.add("is-ready");
    v.addEventListener("playing", ready);
    v.play().catch(() => {});

    let raf = 0;
    let last = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = v.currentTime;
      let i = CUTS.length - 1;
      while (i > 0 && t < CUTS[i]) i--;
      if (i !== last) {
        last = i;
        setScene(i);
      }
      const end = CUTS[i + 1] ?? LENGTH;
      bars.current?.style.setProperty("--k", Math.min(1, (t - CUTS[i]) / (end - CUTS[i])).toFixed(3));
      if (clock.current) clock.current.textContent = `00:${pad(t)}:${pad((t % 1) * 25)}`;
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) {
        v.play().catch(() => {});
        raf = requestAnimationFrame(tick);
      } else v.pause();
    });
    io.observe(v);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      v.removeEventListener("playing", ready);
    };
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
          <video ref={video} className="hero-video" poster="/media/hero-site-poster.webp" muted loop playsInline preload="none" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-scan" aria-hidden="true" />
        </div>

        <div className="hero-frame" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="hero-hud fade-up" style={{ "--fd": "0.9s" } as React.CSSProperties} aria-hidden="true">
          <div className="hero-hud-top">
            <span className="hero-rec">
              <i /> REC
            </span>
            <span className="mono">{home.onSite[lang]}</span>
            <span className="mono hero-clock" ref={clock}>
              00:00:00
            </span>
          </div>
          <div className="hero-scenes" ref={bars}>
            <div className="hero-scene-text">
              <span className="mono">
                {pad(scene + 1)} / {pad(CUTS.length)}
              </span>
              <strong key={scene}>{home.heroScenes[scene][lang]}</strong>
            </div>
            <div className="hero-bars">
              {CUTS.map((c, i) => (
                <i key={c} className={i < scene ? "is-done" : i === scene ? "is-now" : undefined} />
              ))}
            </div>
          </div>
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
      </div>
    </section>
  );
}
