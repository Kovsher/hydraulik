import Link from "next/link";
import { contact, role, services, ui } from "@/lib/copy";
import { href, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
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
          <p>{ui.urgent[lang]}. {contact.sub[lang]}</p>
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
          {services.slice(0, 9).map((s) => (
            <Link key={s.id} href={href(lang, `/services#${s.id}`)}>
              {s.title[lang]}
            </Link>
          ))}
        </div>
        <div className="footer-col">
          <h3>{ui.menu[lang]}</h3>
          <Link href={href(lang)}>{ui.nav.home[lang]}</Link>
          <Link href={href(lang, "/services")}>{ui.nav.services[lang]}</Link>
          <Link href={href(lang, "/works")}>{ui.nav.works[lang]}</Link>
          <Link href={href(lang, "/about")}>{ui.nav.about[lang]}</Link>
          <Link href={href(lang, "/contact")}>{ui.nav.contact[lang]}</Link>
        </div>
        <div className="footer-col footer-contact">
          <h3>{ui.nav.contact[lang]}</h3>
          <a href={site.phoneHref} className="footer-phone">
            {site.phone}
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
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
