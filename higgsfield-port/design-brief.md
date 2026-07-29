# Design brief — Mario's Custom Tailoring

This build implements a client-supplied written design brief (a spec build for a
real alterations shop in Huntington Village, NY). The client brief is the
controlling document; this file records the locked decisions in the pipeline's
format.

- **Design read** — for a bride (or anyone with one expensive garment and a
  deadline) researching who to trust; register: skilled, calm, hand-trade
  honest — not a boutique, not a tech product.

- **Concept spine** — *the tailor's bench*: every structural device on the page
  is an object from the workbench. The chalk line draws the timeline, pin-grey
  hairlines rule the lists, muslin is the page, thread is the action color.
  Nothing decorative that isn't a real tool of the trade.

- **Delivery tier** — `editorial`. Chosen by the client's brief, not taste: it
  mandates "one orchestrated moment per site" (the timeline draw), bans
  scroll-triggered fade-ups, and caps first load under 1MB.

- **Locked palette** — thread `#7A2E3B` (primary/CTA), muslin `#EDE6D9` (page),
  pin `#A8A29A` (rules/borders), ink `#1C1A19` (text, footer), chalk `#4C6E8A`
  (timeline only — used nowhere else). These are the client's explicit brand
  colors, supplied as exact hexes in their brief — the explicit-brand-colors
  exception to the cream+oxblood family ban applies. Contrast computed: ink on
  muslin 13.9:1; thread on muslin 7.4:1; chalk reserved for display-scale text
  (4.3:1 > 3:1 large-text floor).

- **Locked type** — Gambetta (Fontshare) 400/500 + italic for display and
  garment names; Switzer (Fontshare) 400/500 for body/UI, self-hosted woff2.
  Serif justification: both faces are named in the client's written brief.

- **Animation mode: non-animated** — user's brief, verbatim: "One orchestrated
  moment per site. … The timeline's chalk rule draws left to right on scroll
  into view, 1.2s, with each milestone dot appearing as the line passes it.
  Nothing else animates." That single draw is implemented; everything else is
  static, and `prefers-reduced-motion` collapses it to the drawn state.

- **Section plan** (home) — hero, 7/5 split, H1 first line hanging into the
  left margin (the one grid break) → two-column what-she-handles list (7/5,
  offset right column; no cards) → bridal timeline band (the signature) →
  visit/hours (dense, today's row emphasized) → six-slot work grid (irregular
  spans) → ink footer. No two consecutive sections share a layout family;
  zero eyebrows. Inner pages: alterations, bridal (timeline repeated in full),
  visit.

- **Asset plan** — three generated macro textures only: thread on a wooden
  spool (footer), muslin weave with a chalk line (hero, 12%), steel pins in
  raking light (timeline band, tiled 5%). Plus the 3:2 launch cover and a
  spool-mark favicon. Client constraint: no generated people, garments, or
  brides, ever; six dashed placeholder slots await the shop's real photos.

- **CTA inventory** — one primary garment: "Call the shop" (thread fill, muslin
  text, 2px radius — soft but not round, a hand trade). Secondary actions are
  plain thread-colored `tel:` text links (nav, timeline note, footer). The
  conversion is a phone call; the client brief forbids forms, booking, and
  payment.
