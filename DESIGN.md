# DESIGN.md — Reven Leather

## Direction
Picked-by: owner 2026-11-13 (Warm Alabaster Atelier refinement, recommendations 1–4)
Surface: public storefront (`revenleather.id`, `revenleather.com`, `revenleather.com/ar`)
Feel: tactile, quiet, grounded.
Photo style: unretouched `1:1` studio leather photography on warm alabaster/sand frames plus dark espresso workshop hide close-ups.
Motion profile: subtle (`150ms–500ms` explicit property transitions; respects `prefers-reduced-motion`).
Won't do:
1. No desktop auto-scrolling marquees or unrequested scroll-hijacking outside the pinned 3-chapter leather chronicle.
2. No split dark/light modal or cart themes across routes, and no `backdrop-blur` glassmorphism.
3. No fake review stars, "worth Rp ..." claims for the free engraving (the price includes it), `Sparkles` icons, or `< 12px` micro-labels.

Sections on `/` (6 sections, each with one job):
1. `HeroBanner` — full-viewport flagship workshop film/poster (`100svh` minus `36px` announcement rail) with one primary catalog CTA and localized spotlight piece.
2. `CollectionsGrid` — 6 leather categories (`3×2` editorial grid on `md+`, horizontal snap strip on mobile).
3. `BestsellerTabs` — 4 best-selling creations from live Storefront API.
4. `ScrollingHeroImages` — pinned `330vh` scroll-driven 3-chapter Atelier Leather Chronicle (*Crazy Horse*, *Full Grain*, *Nappa*) with chapter stepper, hairline progress bar, and filtered catalog handoff.
5. `TrustBento` — 4 workshop guarantees (full-grain hide, 1-year warranty, free-shipping threshold, complimentary monogramming).
6. `PatinaShowcase` — Day-1 vs Year-3 natural patina comparison.

### Composition contract
- C1: Hero (`HeroBanner`) fills the exact initial viewport (`calc(100svh - 2.25rem)` beneath the borderless `36px` `AnnouncementBar`) with a borderless transparent top `Header` transitioning to Warm Alabaster `#F8F5F0` (soft ambient shadow only when scrolled) on scroll or MegaMenu open; inter-section transitions use `bg-canvas` / `bg-surface-warm` / dark espresso surface shifts rather than `<hr>` or `w-12 h-px` underlines.
- C2: Global overlays (`MegaMenu`, `MobileDrawer`, `SearchModal`, `CartDrawer`, `FilterDrawer`) use one opaque Warm Alabaster `#F8F5F0` surface across every route (`/` and subpages) with logical RTL alignment on `/ar`.
- C3: Product cards and PDP gallery tiles preserve `1:1` square framing matching Shopify studio assets, with trilingual (`EN`/`ID`/`AR`) leather swatch resolution and `?variant=` URL handoff. Category tiles (`CategoryCard`: home, `/collections`, search panel) keep the photo clear, with the name and one whole sentence below it. A chosen colour without a photo of its own never passes off another colour's photo as its own: the photo carries a square leather chip with the colour name and a short note (`ColorNotPictured`; name only on cards). Chips (`LeatherSwatch`) show the tone plus a CSS grain for woven, croco and crazy horse, and repeat next to the colour name in the cart.
- C4: PDP buy box offers name engraving, free on the 33 approved models (price includes it), validated inline before submit. Below the buy box, `EngravingShowcase` lets the visitor type a name and see it on leather, next to our own photos of a finished piece and of the laser; the landing pages show the same section below the hero. The name is shared with the order form. `StickyMobileBuyBar` appears only after `#main-buy-box` scrolls above the viewport.

## Tokens

### Colour
- `--color-canvas`: `#F8F5F0` (Warm Alabaster primary page & drawer surface)
- `--color-surface`: `#FFFFFF` (Clean elevated white surface)
- `--color-surface-warm`: `#F2EDE4` (Warm Sand alternating section & banner surface)
- `--color-surface-elevated`: `#EFEAE1` (Aged parchment pill & hover state)
- `--color-surface-dark`: `#120F0D` (Deep Espresso hero & material-ledger frame)
- `--color-text-primary`: `#1C1917` (`15.1:1` on warm sand; `15.9:1` on canvas)
- `--color-text-secondary`: `#57534E` (`6.5:1` on warm sand; `7.0:1` on canvas)
- `--color-text-muted`: `#686159` (`5.2:1` AA on warm sand; `5.60:1` AA on canvas)
- `--color-accent-cognac`: `#8F4820` (`5.86:1` AA primary brand & interactive accent; hover `#733918`)
- `--color-accent-gold-dark`: `#E5BA82` (warm brass accent strictly on dark `#120F0D` / `#8F4820` surfaces)
- `--color-border-subtle`: `#E8E2D8` / `--color-border-strong`: `#CEC5B6`
- Semantic: `--color-status-success: #285437`, `--color-status-warning: #9A4608`, `--color-status-error: #A81B34`

### Type
- Display / Editorial Headings: `Cormorant Garamond` (`--font-serif`), weight `400–600`, tracking `-0.015em` (`>= 24px`).
- UI Controls, Body Copy & Tabular Prices: `Inter` (`--font-sans`, with OpenType `tabular-nums` on currency prices), `16px` (`1rem`) body paragraphs, `12px` (`0.75rem`) strict minimum floor for badges, kickers, and metadata.
- Workshop Codes Only: `JetBrains Mono` (`--font-mono` + `tabular-nums`), strictly reserved for SKU codes, character counters (`0/24`), phone digits, and metric hide thickness (`1.6 — 1.8 mm`).

### Radius
- `0px` (`rounded-none`) crisp atelier cut across cards, buttons, drawers, inputs, and swatches.

### Spacing
- `8px` spatial cadence (`4px` half-step for compact badges/swatches); sticky header `--header-sticky-h` = `64px` mobile / `72px` desktop (`md+`); interactive touch targets `>= 44×44px` on primary chrome (`>= 28px` secondary links).

### Motion
- Fast UI color/border/opacity transitions: `150ms–200ms ease-out` (`transition-colors`, `transition-opacity`).
- Editorial image hover scale & drawer slides: `300ms–500ms cubic-bezier(0.16, 1, 0.3, 1)` (`transition-transform`).
- Scrollbars are hidden everywhere (owner, 2026-12-30), so opening a panel never moves the page sideways.
- Info and policy pages (`cms.css`): title at the start with the lead beside it, open columns and lists under hairlines instead of boxes, one warm or espresso block per action, body text 16px and at most 68 characters wide, contents list on legal pages.
- Never use `transition-all` or `backdrop-blur`. Under `prefers-reduced-motion: reduce`, animations and smooth scroll disable cleanly and hero video pauses.

## Allow
allow: hero-height — owner requested full-viewport 100svh flagship workshop film hero on homepage.
allow: nav-label — localized Indonesian and Arabic leather and collection titles naturally exceed 16 characters on a single line without wrapping.
allow: primary-actions — Hero pairs one primary catalog CTA with video pause and spotlight link; PDP buy box exposes color variant buttons alongside Add to Bag and Buy Now.
allow: first-viewport-words — Storefront PLP, PDP, and Atelier pages expose genuine catalog counts, specification tables, and concierge details above the fold.
