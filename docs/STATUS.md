# Status — 2026-12-01

## Done
- 2026-11-28: first version (4 languages, Instagram works, animations); hero changed to "plumbers at work" stock montage.
- 2026-12-01 client edits: services cut to blockages / urgent call-out / repair & replacement / filters; turnkey bathrooms, heating, pipe runs, kitchen removed (copy + portfolio); 12+ years; Warsaw + suburbs; Google reviews block (5.0, 235); contact only via WhatsApp + Telegram (form, modal and /api/lead removed); site shrunk to home + /works (home ~half the previous length); new "What happened?" buttons open WhatsApp with a ready message; 5 clog/trap reels added.

## Open questions for the client
1. Warranty: how long? (site says only "warranty on the work").
2. Prices: any "from" prices to show? (none now; FAQ says "send a photo, I'll quote").
3. Hours / weekends: reviews mention Sunday and Saturday-evening call-outs — may the site promise that?
4. Which suburbs exactly (for SEO)?
5. Hero video is stock footage — swap for his own clips if he sends some.
6. Domain: point hydraulik-warszawa.pro here at launch.

## Launch checklist
- Env: NEXT_PUBLIC_SITE_LIVE=1, NEXT_PUBLIC_SITE_URL.
- Point the domain, submit sitemap in Google Search Console (old site's verification tag: VS-EMqcdgOmItgqUWsgkDlg3_5fDKcmtFSgmfD1L_sk).
- Refresh `src/content/reviews.json` count/rating before launch.
