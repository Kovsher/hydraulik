import { faq } from "@/lib/copy";
import type { Lang } from "@/lib/i18n";
import { Icon } from "./Icons";

/** Native <details> accordion: works without JavaScript and with the keyboard. */
export function FaqList({ lang }: { lang: Lang }) {
  return (
    <div className="faq-list">
      {faq.map((f, i) => (
        <details key={i} className="faq-item" data-reveal style={{ transitionDelay: `${i * 50}ms` }} name="faq">
          <summary>
            <span className="mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="faq-q">{f.q[lang]}</span>
            <Icon name="plus" size={22} />
          </summary>
          <p>{f.a[lang]}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
  };
}
