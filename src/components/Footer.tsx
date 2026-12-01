import Link from "next/link";
import { contact, role, services, ui } from "@/lib/copy";
import { href, type Lang } from "@/lib/i18n";
import { site, whatsappText } from "@/lib/site";
import { RatingChip } from "./Contact";
import { Icon } from "./Icons";
import { LogoMark } from "./Logo";
import { MadeBy } from "./MadeBy";

export function Footer({ lang }: { lang: Lang }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Link href={href(lang)} className="footer-logo" aria-label="Siarhei — Hydraulik Warszawa">
            <LogoMark size={46} id="fm" />
            <span>
              <strong>SIARHEI</strong>
              <span>{role[lang]}</span>
            </span>
          </Link>
          <p>{ui.urgent[lang]}</p>
          <RatingChip lang={lang} className="footer-rating" />
          <div className="footer-socials">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={15} /> Instagram
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer">
              <Icon name="facebook" size={15} /> Facebook
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h3>{ui.nav.services[lang]}</h3>
          {services.map((s) => (
            <Link key={s.id} href={`/${lang}#${s.id}`}>
              {s.title[lang]}
            </Link>
          ))}
          <Link href={href(lang, "/works")}>{ui.nav.works[lang]}</Link>
        </div>
        <div className="footer-col footer-contact">
          <h3>{ui.nav.contact[lang]}</h3>
          <a href={site.phoneHref} className="footer-phone">
            {site.phone}
          </a>
          <a href={whatsappText(contact.waGreeting[lang])} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={16} /> WhatsApp
          </a>
          <a href={site.telegram} target="_blank" rel="noopener noreferrer">
            <Icon name="telegram" size={16} /> Telegram {site.telegramHandle}
          </a>
          <p>
            <Icon name="pin" size={16} /> {contact.area[lang]}
          </p>
        </div>
      </div>
      <div className="footer-giant" aria-hidden="true">
        <span>HYDRAULIK</span>
      </div>
      <div className="container footer-bottom">
        <p className="footer-copy">
          © {year} {ui.rights[lang]}
        </p>
        <MadeBy label={ui.madeBy[lang]} />
      </div>
    </footer>
  );
}
