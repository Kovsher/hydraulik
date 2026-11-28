"use client";

import { useEffect, useState } from "react";
import { ui } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Icon } from "./Icons";
import { LeadButton } from "./LeadModal";

/** Phone-only action bar: call, WhatsApp or request — hidden where a form is already on screen. */
export function MobileBar({ lang }: { lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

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
      setFormVisible(seen.size > 0);
    });
    const watch = () => document.querySelectorAll(".contact-band, .contact-page, .footer").forEach((el) => io.observe(el));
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
    <div className={`mobile-bar${scrolled && !formVisible ? " is-on" : ""}`}>
      <a href={site.phoneHref} className="btn btn-glass mobile-bar-icon" aria-label={ui.call[lang]}>
        <Icon name="phone" size={20} />
      </a>
      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-glass mobile-bar-icon" aria-label="WhatsApp">
        <Icon name="whatsapp" size={20} />
      </a>
      <LeadButton className="btn btn-primary">
        {ui.order[lang]} <Icon name="arrow" size={18} />
      </LeadButton>
    </div>
  );
}
