import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { ui } from "@/lib/copy";
import { href, isLang, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Served by the middleware (status 404) for any unknown path inside a language. */
export default async function NotFound({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = (isLang(raw) ? raw : "pl") as Lang;
  return (
    <section className="nf">
      <div className="container nf-inner">
        <p className="nf-code" aria-hidden="true">404</p>
        <h1 className="h2">{ui.notFound[lang]}</h1>
        <p className="section-sub">{ui.notFoundSub[lang]}</p>
        <div className="hero-actions">
          <Link href={href(lang)} className="btn btn-primary btn-lg">
            {ui.backHome[lang]} <Icon name="arrow" size={18} />
          </Link>
          <a href={site.phoneHref} className="btn btn-outline btn-lg">
            <Icon name="phone" size={18} /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
