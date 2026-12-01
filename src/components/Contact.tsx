import { contact, ui } from "@/lib/copy";
import type { Lang, Tx } from "@/lib/i18n";
import reviews from "@/content/reviews.json";
import { site, whatsappText } from "@/lib/site";
import { Icon } from "./Icons";

/** WhatsApp (with a ready message) + Telegram — the client's preferred channels (2026-12-01). */
export function Messengers({ lang, msg, size = "lg", phone = false }: { lang: Lang; msg?: Tx; size?: "lg" | "md"; phone?: boolean }) {
  const cls = size === "lg" ? " btn-lg" : "";
  return (
    <div className="messengers">
      <a href={whatsappText((msg ?? contact.waGreeting)[lang])} target="_blank" rel="noopener noreferrer" className={`btn btn-wa${cls}`}>
        <Icon name="whatsapp" size={19} /> WhatsApp
      </a>
      <a href={site.telegram} target="_blank" rel="noopener noreferrer" className={`btn btn-tg${cls}`}>
        <Icon name="telegram" size={19} /> Telegram
      </a>
      {phone && (
        <a href={site.phoneHref} className={`btn btn-glass${cls}`} aria-label={`${ui.call[lang]} ${site.phone}`}>
          <Icon name="phone" size={18} /> {site.phone}
        </a>
      )}
    </div>
  );
}

export function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24">
          <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8Z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

/** "★★★★★ 5,0 · 235 Google reviews" — links to the client's Google profile. */
export function RatingChip({ lang, className = "" }: { lang: Lang; className?: string }) {
  const rating = reviews.rating.toLocaleString(lang === "en" ? "en" : lang, { minimumFractionDigits: 1 });
  return (
    <a href={site.google} target="_blank" rel="noopener noreferrer" className={`rating-chip ${className}`}>
      <Stars size={14} />
      <strong>{rating}</strong>
      <span>
        · {reviews.count} {ui.rating[lang]}
      </span>
    </a>
  );
}
