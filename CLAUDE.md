# Hydraulik Warszawa — Siarhei (client site)

Premium site for **Siarhei** (Сергей), a plumber in **Warsaw** with 10+ years of experience — Instagram @siarheihydraulik, old site hydraulik-warszawa.pro (a one-screen card made by krachkouski.by). The repo owner is the developer (studio Superio) building it for the client.

Brief (2026-11-28): expensive, premium, lots of animation, **black + blue**, layout/feel like **aluabri.vercel.app** (our earlier project: Geologica + Manrope + JetBrains Mono, sticky scroll scenes, stacking cards, WebGL water). Four languages.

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
- **Never invent facts.** Known: 10+ years, Warsaw, consultation, buying + delivering materials, warranty on work (no term given), urgent call-outs, the services from the old site + what his IG posts show, brands from his posts. Unknown: prices, hours, warranty length, reviews, districts, company name/NIP.
- `scripts/works.py` is the source of truth for the portfolio (29 jobs: 7 photo sets + 22 reels). Titles/notes are translations of his own captions. `feature=True` jobs lead, in file order (home shows the first 8).
- `research/ig.json` + `research/captions.txt` = scraped IG (157 own posts, 2026-11-28). Raw media was deleted after building; to add jobs, re-capture IG (Playwright graphql interception), run `scripts/fetch_covers.py`, edit `works.py`, `build.py`, delete `research/stage`.
- Brand names appear as text only, never logos.
- Hero footage is stock (Pexels, free licence), not the client: the user asked for "a team of plumbers at work" there (2026-11-28) instead of the abstract water video.

## Structure
```
src/middleware.ts          language redirect + 404 rewrite (known pages list: PAGES)
src/app/[lang]/            layout (root <html>), page (home), services, works, about, contact, e404
src/app/api/lead           → Telegram (TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID) or { fallback: "whatsapp" }
src/components/home        Hero (Pexels montage of plumbers at work — `scripts/build_hero.sh`, REC/viewfinder HUD with scene captions synced to `CUTS` — + phone with latest reel), Manifest (word scrub + facts), Flow (sticky SVG plumbing blueprint, water fills per step), ServicesStack (stacking cards), Process (sticky photos), AboutTeaser
src/components             Header (lang switch), Footer, Intro (S-pipe curtain), LeadForm/LeadModal (LeadButton opens it), MobileBar, Works (grid + hover video + lightbox), Shared (Marquee, Words, PageHero, ContactBand), WaterCaustics (WebGL), Faq
src/lib                    i18n, copy, site (contacts), content (works.json), motion
```
Don't name an import `process` (it broke the build once: Next replaces `process.*`).

## Rules
- GitHub: plvn-code/hydraulik (public, main) — commit and push after each finished task. No Vercel yet.
- Check 390 px and 1440 px after visible changes.
- Search indexing off until `NEXT_PUBLIC_SITE_LIVE=1`.
