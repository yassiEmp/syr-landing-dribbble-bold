# Landing — Dribbble Variant B

## Direction
Bold, conversion-focused, black-and-electric-lime SaaS marketing. Heavy uppercase display type, strict 12-col grids with visible 1px dividers, oversized CTAs, social-proof bar above fold.

## Dribbble shots referenced (vocabulary, not copies)
- "Bold SaaS Landing — Linear inspired" / huge weight-900 type, hairline grid dividers.
- "Marketing site dark mode, electric green accent" / inverted hero blocks for emphasis.
- "Pricing card with anchor tier" / center plan elevated + colored ring as the visual anchor.
- "Editorial brutalist landing" / numbered sections (01/02/03), no rounded corners, divider lists.

## Design decisions
- Tokens reused: `--foreground` / `--background` for the black/white core; rose primary kept untouched. Accent is local-scoped electric lime `oklch(0.85 0.22 135)` — used sparingly (kicker tags, anchor borders, Pro CTA).
- Typography: black uppercase tracking-tight at 5xl–[10rem], italic serif lowercase for one word ("faster.") to break the slab.
- Geometry: `rounded-none` everywhere, hairline `border-foreground/10` grids, alternating inverted (foreground bg) sections for rhythm — Sections 3, 7, 11.
- Pro tier is the anchor: scaled, ringed in electric lime, "MOST CHOSEN" tag.
- Auth-aware CTA via `useAuthState` (signed-in → /dashboard or /onboarding).

Dark mode inherits from existing `.dark` tokens — surfaces flip cleanly because all colors derive from `--foreground`/`--background`.
