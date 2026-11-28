"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, ui } from "@/lib/copy";
import { href, LANG_COOKIE, langLabel, langName, locales, switchPath, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Icon } from "./Icons";
import { LeadButton } from "./LeadModal";
import { Logo } from "./Logo";

const links = ["services", "works", "about", "contact"] as const;

const remember = (l: Lang) => {
  document.cookie = `${LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
};

export function LangSwitch({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  if (compact) {
    return (
      <div className="lang-row" role="group" aria-label={ui.lang[lang]}>
        {locales.map((l) => (
          <Link key={l} href={switchPath(pathname, l)} hrefLang={l} lang={l} onClick={() => remember(l)} className={l === lang ? "is-on" : undefined} aria-current={l === lang ? "true" : undefined}>
            {langLabel[l]}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className={`lang${open ? " is-open" : ""}`} ref={box}>
      <button type="button" className="lang-btn" aria-expanded={open} aria-haspopup="true" aria-label={`${ui.lang[lang]}: ${langName[lang]}`} onClick={() => setOpen((v) => !v)}>
        <Icon name="globe" size={16} />
        {langLabel[lang]}
        <Icon name="chevron" size={14} />
      </button>
      <div className="lang-menu">
        {locales.map((l) => (
          <Link key={l} href={switchPath(pathname, l)} hrefLang={l} lang={l} onClick={() => { remember(l); setOpen(false); }} className={l === lang ? "is-on" : undefined} aria-current={l === lang ? "true" : undefined}>
            <span className="mono">{langLabel[l]}</span>
            {langName[l]}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname() || "";
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", menu);
    if (!menu) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [menu]);

  return (
    <>
      <span className="scroll-line" aria-hidden="true" />
      <header className={`header${solid || menu ? " is-solid" : ""}`}>
        <div className="container header-row">
          <Link href={href(lang)} className="header-logo" aria-label="Siarhei — Hydraulik Warszawa">
            <Logo sub={lang === "pl" ? "Hydraulik · Warszawa" : lang === "en" ? "Plumber · Warsaw" : lang === "ru" ? "Сантехник · Варшава" : "Сантехнік · Варшава"} />
          </Link>
          <nav className="header-nav" aria-label="Menu">
            {links.map((k) => {
              const to = href(lang, `/${k}`);
              return (
                <Link key={k} href={to} className={pathname.startsWith(to) ? "is-active" : undefined}>
                  {ui.nav[k][lang]}
                </Link>
              );
            })}
          </nav>
          <div className="header-actions">
            <a href={site.phoneHref} className="header-phone">
              <span>
                <i className="pulse" aria-hidden="true" /> {ui.urgent[lang]}
              </span>
              {site.phone}
            </a>
            <LangSwitch lang={lang} />
            <LeadButton lang={lang} className="btn btn-primary btn-sm header-cta">
              {ui.order[lang]}
            </LeadButton>
            <button type="button" className="header-burger" aria-label={ui.menu[lang]} aria-expanded={menu} aria-controls="mobileMenu" onClick={() => setMenu((v) => !v)}>
              <span className={`burger${menu ? " is-x" : ""}`} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobileMenu" className={`mobile-menu${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <nav>
          {[...links].map((k, i) => (
            <Link key={k} href={href(lang, `/${k}`)} style={{ transitionDelay: menu ? `${120 + i * 60}ms` : "0ms" }}>
              <span className="mono">0{i + 1}</span> {ui.nav[k][lang]}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <LangSwitch lang={lang} compact />
          <a href={site.phoneHref} className="mobile-menu-phone">
            {site.phone}
          </a>
          <p>{contact.phoneSmall[lang]} · {ui.urgent[lang]}</p>
          <div className="chip-row">
            <a className="chip" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={16} /> WhatsApp
            </a>
            <a className="chip" href={site.telegram} target="_blank" rel="noopener noreferrer">
              <Icon name="telegram" size={16} /> Telegram
            </a>
            <a className="chip" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={16} /> Instagram
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
