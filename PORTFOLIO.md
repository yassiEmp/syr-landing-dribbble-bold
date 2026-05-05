# Dribbble · Bold

## Inspiration
Vocabulary borrowed (not copied) from Dribbble shots in the "Bold SaaS Landing — Linear inspired", "Editorial brutalist landing", "Marketing site dark mode, electric green accent", and "Pricing card with anchor tier" lineages. The shared visual language: weight-900 type, hairline grid dividers, numbered sections (01/02/03), no rounded corners, divider lists, alternating inverted hero blocks for emphasis, and a single electric accent used as a visual anchor. The bet: couples are anxious — sometimes the right answer isn't soft but *certain*. A bold, declarative page can read as competence and clarity.

## Design choices
- Tokens: `--foreground` / `--background` for the black/white core; rose primary kept untouched. Accent is a locally scoped electric lime (`oklch(0.85 0.22 135)`) — used sparingly on kicker tags, anchor borders, and the Pro CTA.
- Typography: black uppercase tracking-tight at 5xl–[10rem]. One italic serif lowercase word ("faster.") to break the slab — the page's only typographic surprise.
- Geometry: `rounded-none` everywhere. Hairline `border-foreground/10` grids. Alternating inverted (foreground bg) sections for rhythm — Sections 3, 7, 11.
- Pro tier is the visual anchor: scaled, ringed in electric lime, "MOST CHOSEN" tag.
- Auth-aware CTA via `useAuthState`.
- Dark mode inherits from existing `.dark` tokens — surfaces flip cleanly because all colors derive from `--foreground` / `--background`.

## What works
- THE MIRROR section has the strongest single execution in the bake-off — the brutalist editorial frame makes the uncomfortable copy land harder.
- FAQ is dense, divider-driven, and has more personality than any other variant's FAQ.
- The "faster." italic break is the page's signature moment.
- Inverted Sections 3 / 7 / 11 create real scroll cadence — a rhythm dribbble's reference shots use well.
- Electric lime as a single anchor color is restraint disguised as boldness.

## What doesn't
- Bold and declarative is a tonal mismatch for some of the audience — grieving / scared couples may bounce off the certainty.
- All-caps weight-900 type at 10rem is striking but tiring across 11 sections.
- Privacy and Social Proof sections feel less at home in the brutalist frame.

## Verdict in the bake-off
Round 5 winner. In the section-by-section head-to-head, this variant won THE MIRROR and FAQ — both port directly into the shipped page. The page as a whole is too tonally hot to ship, but those two sections are the strongest in their categories anywhere in the bake-off.
