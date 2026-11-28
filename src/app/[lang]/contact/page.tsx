import type { Metadata } from "next";
import { FaqList } from "@/components/Faq";
import { Icon, type IconName } from "@/components/Icons";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/Shared";
import { WaterCaustics } from "@/components/WaterCaustics";
import { contact, home, pages, ui } from "@/lib/copy";
import { isLang, locales, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: pages.contact.metaTitle[lang], alternates: { canonical: `/${lang}/contact`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/contact`])) } };
}

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  const channels: { icon: IconName; label: string; value: string; href: string; ext?: boolean }[] = [
    { icon: "phone", label: ui.call[lang], value: site.phone, href: site.phoneHref },
    { icon: "whatsapp", label: "WhatsApp", value: site.phone, href: site.whatsapp, ext: true },
    { icon: "telegram", label: "Telegram", value: site.telegramHandle, href: site.telegram, ext: true },
    { icon: "instagram", label: "Instagram", value: site.instagramHandle, href: site.instagram, ext: true },
    { icon: "facebook", label: "Facebook", value: "Siarhei Hydraulik", href: site.facebook, ext: true },
  ];

  return (
    <>
      <PageHero eyebrow={contact.area[lang]} title={pages.contact.title[lang]} accent={pages.contact.accent[lang]} sub={contact.sub[lang]} />

      <section className="contact-page">
        <WaterCaustics />
        <div className="contact-veil" aria-hidden="true" />
        <div className="container contact-grid">
          <ul className="channels">
            {channels.map((c, i) => (
              <li key={c.icon} data-reveal style={{ transitionDelay: `${i * 60}ms` }}>
                <a href={c.href} className="channel spot" {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="channel-icon">
                    <Icon name={c.icon} size={24} />
                  </span>
                  <span className="channel-text">
                    <span className="mono">{c.label}</span>
                    <strong>{c.value}</strong>
                  </span>
                  <Icon name="arrowUpRight" size={20} />
                </a>
              </li>
            ))}
            <li className="channel-note" data-reveal>
              <i className="pulse" aria-hidden="true" /> {ui.urgent[lang]}
            </li>
          </ul>
          <div className="contact-card" data-reveal>
            <h2 className="contact-card-title">{contact.formTitle[lang]}</h2>
            <LeadForm lang={lang} source="contact-page" />
          </div>
        </div>
      </section>

      <section className="section faq-home">
        <div className="container faq-grid">
          <div data-reveal>
            <p className="eyebrow">{home.faqEyebrow[lang]}</p>
            <h2 className="h2">{home.faqTitle[lang]}</h2>
          </div>
          <FaqList lang={lang} />
        </div>
      </section>
    </>
  );
}
