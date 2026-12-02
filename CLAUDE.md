# Hydraulik Warszawa — Siarhei (client site)

Premium site for **Siarhei** (Сергей), a plumber in **Warsaw and suburbs** with 12+ years of experience — Instagram @siarheihydraulik, old site hydraulik-warszawa.pro (a one-screen card made by krachkouski.by). The repo owner is the developer (studio Superio) building it for the client.

Brief (2026-11-28): expensive, premium, lots of animation, **black + blue**, layout/feel like **aluabri.vercel.app** (Geologica + Manrope + JetBrains Mono, WebGL water). Four languages.

**Client edits (2026-12-01) — these win:** only 4 services — blockages, urgent call-out, repair/replacement of fixtures (faucets, traps, toilets, showers), filters. **No turnkey bathrooms**, no heating/pipe runs/kitchen. Lead with "I'll solve your plumbing problem, blockages, urgent call-outs". 12+ years, Warsaw + suburbs. Google reviews on the site. Contact = **WhatsApp + Telegram** (no form). Keep the site small: one home page + /works.

**Talk to the user in Russian.** Site copy: **PL (default) · RU · UA · EN** — routes `/pl /ru /uk /en`; `/` redirects by cookie `hw_lang` → Accept-Language → PL (Belarusian → RU). All strings live in `src/lib/copy.ts` as `L(pl, ru, uk, en)`; every new visible string needs all four. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                       # build + (re)start production preview on :3039
npm run dev -- -p 3040                     # dev
npm run lint && npx tsc --noEmit           # must stay clean
open -a "Google Chrome" http://localhost:3039
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py   # works.py → src/content/works.json + public/media
```
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight. ffmpeg comes from `imageio-ffmpeg` in that venv. No animation libraries: CSS + `src/lib/motion.ts` + `src/components/Effects.tsx`.

## Content rules
- **Never invent facts.** Known: 12+ years, Warsaw + suburbs, parts on hand / buys materials, warranty on work (no term), urgent call-outs, issues invoices (faktura — client, 2026-12-02), Google 5.0 from 235 reviews (2026-12-01). Unknown: prices, hours, warranty length, company name/NIP.
- `scripts/works.py` = portfolio source (22 jobs in clogs / mixers / toilets / showers / water). Titles are translations of his own IG captions. `feature=True` jobs lead, in file order (home shows 8).
- `src/content/reviews.json` = 19 hand-picked Google reviews, **original text, never edited**, with `lang` (pl/ru/en); rating + count snapshot. Full export in `research/google-reviews.json` (235, originals). Re-scrape: open the maps link in the logged-in Playwright Chrome, Reviews tab, scroll `div.m6QErb`, click "Посмотреть оригинал" + "Ещё", read `.jftiEf`.
- `research/ig.json` = scraped IG (refreshed 2026-12-01). To add jobs: re-capture IG (graphql interception), download covers to `research/stage/covers`, edit `works.py`, run `build.py`, delete `research/stage`.
- Hero footage is stock (Pexels, free licence) — the user asked for "plumbers at work" there; `scripts/build_hero.sh`.
- Brand names as text only, never logos.

## Structure
```
src/middleware.ts          language redirect; PAGES = "" + /works; old /services /about /contact → 308 to home anchors; else 404 page
src/app/[lang]/            layout (root <html>, JSON-LD with aggregateRating), page (home), works, e404
src/components/home        Hero (Pexels montage + REC HUD + rating chip + messengers + phone with latest reel), Sections (Problems → WhatsApp with ready text, ServicesGrid, Steps), Manifest (word scrub + facts), Reviews (Google rail)
src/components             Contact (Messengers, Stars, RatingChip), Header (anchors + lang switch + WA/TG), Footer, Intro, MobileBar (call/TG/WA), Works (grid + hover video + lightbox), Shared (Marquee, Words, PageHero, ContactBand), WaterCaustics, Faq
src/lib                    i18n, copy, site (contacts + Google link), content (works.json), motion
```
Don't name an import `process` (it broke the build once: Next replaces `process.*`).

## Rules
- GitHub: plvn-code/hydraulik (public, main) — commit and push after each finished task.
- Vercel: account **vladgogal** (`vercel --global-config ~/.vercel-crm deploy --prod --yes` from this folder), project hydraulik-warszawa → https://hydraulik-warszawa.vercel.app (hydraulik.vercel.app belongs to someone else). CLI deploys only, no git link — deploy when the user asks. Indexing off (noindex) until NEXT_PUBLIC_SITE_LIVE=1.
- Check 390 px and 1440 px after visible changes.
- Search indexing off until `NEXT_PUBLIC_SITE_LIVE=1`.
