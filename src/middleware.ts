import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang, LANG_COOKIE as COOKIE, type Lang } from "@/lib/i18n";

/** Picks the visitor's language: saved choice → browser languages → Polish. */
function pick(req: NextRequest): Lang {
  const saved = req.cookies.get(COOKIE)?.value;
  if (isLang(saved)) return saved;
  const header = req.headers.get("accept-language") ?? "";
  const wanted = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of wanted) {
    const base = tag.split("-")[0];
    if (base === "be") return "ru"; // Belarusian speakers read Russian more often than the rest
    if (isLang(base)) return base;
  }
  return defaultLang;
}

/** Pages that exist inside every language. Anything else gets the 404 page with a real 404 status. */
const PAGES = new Set(["", "/services", "/works", "/about", "/contact"]);

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const first = pathname.split("/")[1];
  if (isLang(first)) {
    const rest = pathname.slice(first.length + 1).replace(/\/$/, "");
    if (PAGES.has(rest)) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = `/${first}/e404`;
    return NextResponse.rewrite(url, { status: 404 });
  }
  const url = req.nextUrl.clone();
  url.pathname = `/${pick(req)}${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals, the API, static media and files with an extension.
  matcher: ["/((?!_next|api|media|.*\\..*).*)"],
};
