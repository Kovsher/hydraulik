# Status — 2026-11-28

## Done
- Site on Next.js 15, 4 languages (PL default, RU, UA, EN), pages: home, services, works, about, contact, 404.
- Content gathered from the old site (texts RU + PL, contacts) and Instagram (157 posts → 29 jobs, 18 stills, 22 reels re-encoded to ≤30 s 540p).
- Request form → Telegram when the bot is configured, otherwise opens WhatsApp with the message ready.

## Open questions for the client
1. Telegram bot for requests: create a bot, get `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` (his chat with the bot). Until then requests go via WhatsApp.
2. Warranty: how long? (site only says "warranty on the work").
3. Prices: any "from" prices to show? (none shown now; FAQ says "send a photo, I'll quote").
4. Working hours / is urgent call-out 24/7? (site says only "urgent call-outs across Warsaw").
5. Districts / suburbs served.
6. Which languages does he speak with clients? (EN/UA versions exist; check he's fine with calls in them.)
7. Google reviews / Google Business profile link — would be good social proof.
8. Better portrait photo (current ones are phone stills from reels).
9. Domain: keep hydraulik-warszawa.pro and point it here at launch.

## Launch checklist
- Env vars on hosting: TELEGRAM_*, NEXT_PUBLIC_SITE_LIVE=1, NEXT_PUBLIC_SITE_URL.
- Point the domain, then submit sitemap to Google Search Console (old site had a google-site-verification tag: VS-EMqcdgOmItgqUWsgkDlg3_5fDKcmtFSgmfD1L_sk).
