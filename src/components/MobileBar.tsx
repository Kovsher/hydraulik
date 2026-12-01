"use client";

import { useEffect, useState } from "react";
import { contact, ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { site, whatsappText } from "@/lib/site";
import { Icon } from "./Icons";

/** Phone-only action bar: call, Telegram, WhatsApp — hidden over the contact band and footer. */
export function MobileBar({ lang }: { lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setHidden(seen.size > 0);
    });
    const watch = () => document.querySelectorAll(".contact-band, .footer").forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className={`mobile-bar${scrolled && !hidden ? " is-on" : ""}`}>
      <a href={site.phoneHref} className="btn btn-glass mobile-bar-icon" aria-label={ui.call[lang]}>
        <Icon name="phone" size={20} />
      </a>
      <a href={site.telegram} target="_blank" rel="noopener noreferrer" className="btn btn-tg mobile-bar-icon" aria-label="Telegram">
        <Icon name="telegram" size={20} />
      </a>
      <a href={whatsappText(contact.waGreeting[lang])} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
        <Icon name="whatsapp" size={19} /> {ui.whatsapp[lang]}
      </a>
    </div>
  );
}
