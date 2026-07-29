# DESIGN PLAN — Mario's Custom Tailoring
Written before any code, per the brief's working order.

## 1. Palette (5 values, usage rules)

| Token | Hex | Usage rule |
|---|---|---|
| `--thread` | `#7A2E3B` | Primary. Button fill, links, wordmark, focus outlines, small tick marks. Never as a full-bleed section background. |
| `--muslin` | `#EDE6D9` | The page. Every section sits on it; no white sections anywhere. |
| `--pin` | `#A8A29A` | 1px rules, table borders, the 2px dashed borders on photo slots. Never for text. |
| `--ink` | `#1C1A19` | All body text. Also the footer background (the page's one dark surface — bottom weight instead of an accent CTA band). |
| `--chalk` | `#4C6E8A` | The bridal timeline only: its rule, its dots, its week figures. Appears nowhere else on the site. Week figures are display-scale, so its 4.3:1 contrast on muslin clears the 3:1 large-text floor; any small timeline text stays ink. |

Contrast, computed: ink on muslin 13.9:1; thread on muslin (and muslin on thread, for buttons) 7.4:1; chalk on muslin 4.3:1 (large text only).

## 2. Type

- **Display: Gambetta** (Fontshare) 400, 500, + italic. Headlines, week figures, and every garment name (italic).
- **Body/UI: Switzer** (Fontshare) 400, 500. Everything else.
- Self-hosted woff2 so the layout doesn't shift on load; fallback stacks are metric-adjacent (Georgia for Gambetta, system sans for Switzer) with `font-display: swap`.

Scale (from the brief, held exactly):
```
H1     clamp(2.5rem, 5.5vw, 4.5rem)   lh 1.05   tracking -0.01em   Gambetta 500
H2     clamp(1.75rem, 3vw, 2.5rem)               Gambetta 500
H3     1.25rem                                    Gambetta italic 400
body   1.0625rem (17px)               lh 1.7     Switzer 400
small  0.875rem                                   Switzer 400/500
weeks  clamp(3rem, 7vw, 5.5rem)                  Gambetta 400, chalk
```

## 3. Spacing scale

`4, 8, 16, 24, 40, 68, 104, 160` (px). Deliberately irregular; used as-is.

Section rhythm is varied on purpose: hero spacious (160/104), services tighter (104/68),
timeline spacious again (160/160 — it's the signature and gets room), visit tight and
dense (68/68), work grid quiet (104/160). Not one uniform padding value repeated.

## 4. Radius logic

2px on buttons and interactive controls. 0 on everything else. Nothing rounder anywhere.

## 5. Wireframe (home)

```
+----------------------------------------------------------+
| Mario's Custom Tailoring     Alterations  Bridal  Visit   |
|                                        (631) 673-4608 --> |
+----------------------------------------------------------+
|  muslin, weave texture at 12%                              |
|<-H1 first line hangs into left margin (THE grid break)    |
|  "Alterations by Rita, ..."          +------------------+ |
|  one line naming Rita                | CLIENT PHOTO     | |
|  [ Call the shop ]  <- one button    | dashed slot 4:5  | |
|      7 cols                          |     5 cols       | |
+----------------------------------------------------------+
|  WHAT SHE HANDLES        (two lists, not cards)           |
|  Every day (7 cols)          | For the occasion (5 cols,  |
|  hems / taking in / zippers  |   offset down 40px)        |
|  office wardrobes ...        | wedding gowns / bridesmaid |
|  garment names in Gambetta italic on both sides           |
+----------------------------------------------------------+
|  THE BRIDAL TIMELINE (signature)                          |
|  01——————02——————03——————04   chalk rule draws on scroll  |
|  [N]wks  [N]wks  [N]wks   pickup    figures in Gambetta   |
|  vertical below 760px                                     |
+----------------------------------------------------------+
|  VISIT — hours table, today's row emphasized.             |
|  "Weekdays end at 4pm." stated plainly. Address, Village. |
+----------------------------------------------------------+
|  WORK — 6 dashed photo slots, irregular quiet grid        |
+----------------------------------------------------------+
|  ink footer, spool texture low-opacity, hours + phone     |
+----------------------------------------------------------+
```

Pages (4 max): `index.html`, `alterations.html`, `bridal.html`, `visit.html`.
Nav is 4 items: wordmark + Alterations + Bridal & Formal + Visit, phone right.

## 6. Signature element

The bridal timeline: first fitting → second fitting → final fitting → pickup, in
weeks before the wedding date. Numbered 01–04 (a genuine sequence — order is the
information). Week figures set `[N]` in Gambetta at display scale in chalk; labels
in ink Switzer. The chalk rule draws left-to-right over 1.2s when scrolled into
view, each dot appearing as the line passes it. That is the site's entire motion
budget. Below 760px it reflows vertical, rule drawing top-to-bottom, figures at
full legible size. Placeholder `[N]` until Rita supplies her real schedule.

## 7. Motion

One idea: the timeline draw (above). `prefers-reduced-motion` collapses it to a
drawn state. Nothing else animates — no scroll fade-ups, no card hovers.

## 8. Textures (Higgsfield)

Three macro generations only: thread on a wooden spool (footer, low opacity over
ink), muslin weave with a chalk line (hero background at 12%), steel pins in raking
light (timeline band, very low opacity). No garments, no people, no brides, ever.

## 9. Self-critique (required step 3)

*"If I were handed a generic brief for any business in this category, would I have
produced roughly this?"* — Mostly no, because the palette, faces, and the timeline
are specified here and none of them are category defaults. But two of my first
choices were exactly what I'd have sketched for any tailor: a 6/6 hero split (the
wireframe in the brief even says 6/12–6/12) and a uniform 3×2 gallery grid, and a
services list set as two equal columns. I changed all three: the hero is now 7/5
with the photo slot pushed to the top edge of its column; the two service lists
are 7/5 with the formal column dropped 40px so the two lists read as a pair of
hanging tickets rather than a symmetric table; and the six photo slots sit on a
12-column grid at three different sizes (5/4/3 spans) so the "work" section reads
as pinned-up photographs, not a template gallery. The 7/5 hero deviates from the
brief's own 6/12 note in favor of its stronger rule that asymmetry beats symmetry
(§1.4).
