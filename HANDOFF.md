# HANDOFF NOTES — Mario's Custom Tailoring

Static site, 4 pages: `index.html`, `alterations.html`, `bridal.html`, `visit.html`.
No build step — open `index.html` or serve the folder as-is. One small script
(`js/main.js`) drives the timeline draw and the "today" row in the hours tables;
the site is fully usable without it.

## Weight

Homepage first load ≈ 130KB local assets (3 WebP textures ~69KB, 2 Switzer woff2
~36KB, HTML/CSS/JS ~25KB) plus Gambetta from Fontshare's CDN (~60KB). Well under
the 1MB budget.

## The eight unknowns from the brief — all need answers from Rita

1. **Bridal timeline week figures (blocker #1).** Every `[N]` on the home and
   bridal pages is a placeholder. Do not ship real numbers until Rita gives her
   own schedule — how far out she wants a gown, how many fittings, how long each
   takes. The section's value is that it is *her* schedule, not generic advice.
2. **Custom garments from scratch?** The name says "Custom Tailoring"; reviews
   describe only alterations. The site currently claims alterations only.
   If she does made-to-measure work, the services lists should say so.
3. **Who is Mario?** Not mentioned anywhere on the site, deliberately. No origin
   story was written. Ask whether the name should be explained at all.
4. **Pricing.** Omitted entirely, per brief. No "affordable" anywhere.
5. **Turnaround times.** No promises published. The one same-day-hem review is a
   single data point, not a policy.
6. **Appointments for bridal.** Unknown. The bridal page says "call first,"
   which is safe under either policy — confirm the actual policy and adjust.
7. **Menswear and tuxedos.** "Suits & tuxedos" follows the brief's wireframe;
   reviews confirm suits (several mention suit work) but tuxedos are an
   assumption. Confirm before launch.
8. **Photos.** Six dashed placeholder slots on the home page, one each on the
   inner pages, all labeled with subject/orientation/aspect. Any photo showing a
   client's garment (especially a gown) needs that client's written permission.
   No stock photography, no generated garments or people — the three generated
   images are macro material textures only (thread spool, muslin + chalk line,
   steel pins).

## Copy status

No client copy was supplied. All on-page text is short, neutral, and factual
(drawn from the verified listing data: address, phone, hours, and Rita's name).
Treat every sentence as placeholder for the client to approve or replace —
particularly the H1, the hero line naming Rita, and the milestone descriptions
on the bridal page.

## Fonts

Switzer (body) is self-hosted in `assets/fonts/`. Gambetta (display) loads from
Fontshare's CDN (`api.fontshare.com`) with Georgia as the metric-close fallback;
if the client prefers zero external requests, download Gambetta woff2 from
Fontshare and self-host the same way.

## Design system quick reference

- Palette: thread `#7A2E3B`, muslin `#EDE6D9`, pin `#A8A29A`, ink `#1C1A19`,
  chalk `#4C6E8A` (timeline only — nowhere else).
- Radius: 2px on buttons, 0 everywhere else.
- One animation: the timeline chalk rule draws on scroll (1.2s); honors
  `prefers-reduced-motion`. Nothing else animates.
- One grid break: the H1's first line hangs into the left margin (≥960px).
- Timeline reflows vertical below 760px.
