import Image from "next/image";
import Link from "next/link";
import { home, name, ui } from "@/lib/copy";
import { href, type Lang } from "@/lib/i18n";
import type { Img } from "@/lib/content";
import { site } from "@/lib/site";
import { Icon } from "../Icons";

const helperKeys = ["helper-cat-1", "helper-dog-1", "helper-cat-2", "helper-dog-2", "helper-cat-3", "helper-cat-4"];

export function AboutTeaser({ lang, stills }: { lang: Lang; stills: Record<string, Img> }) {
  const portrait = stills["siarhei-work"];
  const second = stills["siarhei-basement"];
  return (
    <section className="section about-home">
      <div className="container about-grid">
        <div className="about-photos" data-reveal>
          <div className="about-photo is-main">
            <Image src={portrait.src} alt={`${name[lang]} — ${ui.nav.about[lang]}`} fill sizes="(max-width: 900px) 70vw, 30vw" />
          </div>
          <div className="about-photo is-small" data-parallax="-0.08">
            <Image src={second.src} alt="" fill sizes="(max-width: 900px) 40vw, 16vw" />
          </div>
        </div>
        <div className="about-text" data-reveal>
          <p className="eyebrow">{home.aboutEyebrow[lang]}</p>
          <h2 className="h2">{home.aboutTitle[lang]}</h2>
          <p className="section-sub">{home.aboutBody[lang]}</p>
          <div className="about-actions">
            <Link href={href(lang, "/about")} className="btn btn-outline">
              {ui.nav.about[lang]} <Icon name="arrow" size={18} />
            </Link>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-link">
              <Icon name="instagram" size={18} /> {site.instagramHandle}
            </a>
          </div>
          <div className="helpers">
            <p className="mono">
              {home.helpers[lang]} — {home.helpersNote[lang]}
            </p>
            <ul>
              {helperKeys.map((k, i) => (
                <li key={k} style={{ "--i": i } as React.CSSProperties}>
                  <Image src={stills[k].src} alt="" fill sizes="96px" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
