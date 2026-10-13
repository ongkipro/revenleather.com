# 📌 Operational Status & Release Truth (STATUS.md)
## Project: Reven Leather Headless E-Commerce Flagship (`revenleather.com`)

**Status**: 🟢 **Production Live — Oxygen Deployed**  
**Production URL**: [https://revenleather.com](https://revenleather.com) • [https://revenleather.id](https://revenleather.id) • [https://revenleather.com/ar](https://revenleather.com/ar)  
**Shopify Core Store**: `euzdfv-ur.myshopify.com`  
**Hosting / Runtime**: Shopify Oxygen Edge Runtime (Global V8 Isolates)  
**Last Updated**: 2026-10-13  
**Canonical Spec Authority**: [PRD.md](PRD.md) • [DESIGN.md](DESIGN.md) • [TASKS.md](TASKS.md)

---

## 1. System Health & Verification Truth

| Verification Vector | Target Standard | Executed Check | Current Status |
| :--- | :--- | :--- | :--- |
| **TypeScript Typecheck** | 0 compilation errors across routes & components | `pnpm typecheck` | 🟢 **PASS (0 errors)** |
| **Production Build** | Rolldown/Vite client + Oxygen worker SSR bundle | `pnpm build` | 🟢 **PASS (Clean Bundle)** |
| **Edge Deployment** | Continuous delivery on push to `main` | `GitHub Actions (Oxygen Deploy)` | 🟢 **PASS (Oxygen Live)** |
| **Dev Server** | HMR active on local Hydrogen runtime | `shopify hydrogen dev` | 🟢 **RUNNING** |
| **Live Route Health** | HTTP 200 OK across Home, Collections, PDP, Blog, Pages (`EN`, `ID`, `AR`) | `node scripts/global-screening.mjs` | 🟢 **PASS (100% Pass)** |
| **Structured Data** | Schema.org JSON-LD (Product, Article, Collection, Org, Breadcrumb) | Live SSR + `scripts/global-screening.mjs` | 🟢 **PASS (Valid)** |
| **Title Conventions** | Pure hyphen `-` separator (`[Title] - Reven Leather`, zero `|`) | Automated `<title>` check across all routes | 🟢 **PASS (Zero pipes)** |
| **Multi-Market i18n & Currency** | Local IDR (`INDONESIA_LOCAL_PRICES`) on `ID`, Global `(IDR * 2 + 300.000) / 18.000` synced to Shopify Admin & Storefront API | Live Storefront API + `scripts/global-screening.mjs` (`ID`, `US`, `AE`, `SA`) | 🟢 **PASS (IDR, USD, AED, SAR Verified)** |
| **Dual Domain + Subfolder SEO** | Indonesia: `revenleather.id` (`id` / `id-ID`) • Global: `revenleather.com` (`en` / `x-default`) • Arabic: `revenleather.com/ar` (`ar`, `dir="rtl"`) | Live production SSR canonical + hreflang cluster audit | 🟢 **PASS (Live Verified)** |
| **Checkout Handoff** | All markets hand off via `checkout.revenleather.com` with synced `buyerIdentity.countryCode` | `formatCheckoutUrl` + `cart.updateBuyerIdentity` on `root.tsx`, `cart.tsx`, `products.$handle.tsx` | 🟢 **PASS (Live Verified)** |
| **Locale Session & Banner** | Session stores explicit switcher choice only; `MarketSuggestionBanner` offers non-redirecting market suggestion | Live header & cookie verification | 🟢 **PASS (Live Verified)** |
| **Country Selector UI** | Minimal frameless Quiet Luxury trigger (`{flag} {currency}`) in Header, Footer & MobileDrawer | Rendered & verified across desktop/mobile | 🟢 **PASS (Verified)** |
| **Homepage & Full-Store i18n** | Homepage, Collections, PDP, Cart, Search, Pages, Policies localized for `EN`, `ID`, and `AR` (including RTL & dark hero header on `/ar`) | `app/lib/translations.ts` + live `scripts/global-screening.mjs` | 🟢 **PASS (EN, ID, AR Complete)** |
| **404 Catch-All & Robots Header** | Unknown routes return HTTP 404 with `X-Robots-Tag: noindex, nofollow` | `app/routes/$.tsx` + `app/entry.server.tsx` | 🟢 **PASS (Verified)** |

---

## 2. Core Feature Matrix

### A. Editorial Journal & Reading Suite (`/blogs/jurnal/*`)
- [x] **Medium-Grade Typography**: `max-w-[700px]` reading measure providing 65–75 characters per line.
- [x] **Reading Progress Bar**: Fixed 2.5px cognac accent indicator (`h-[2.5px] bg-[#8F4820]`) responding smoothly to scroll.
- [x] **Dynamic Reading Duration**: Automatically calculated from actual word count (`words / 200 wpm`).
- [x] **Story Reactions (Applause / Heart)**: Interactive claps counter with local state persistence (`localStorage`).
- [x] **Full Social Sharing Suite**: WhatsApp direct chat, X (Twitter) intent, Salin Tautan with badge "Tersalin!", and Native Share sheet.
- [x] **Dual Action Toolbar**: Positioned at both author header and post-reading footer for frictionless user action.
- [x] **Authentic Artisan Branding**: Portrait of local craftsmen from workshop Bululawang, Malang.

### B. Technical SEO & Performance Engine
- [x] **Google Search Console Ownership**: Global `<meta name="google-site-verification" content="goxiTorTMqkyDYNupzpBKq-3x5kLOV4m4DCHO9rTH2A" />` in root SSR `<head>` with enriched `googlebot` indexing directives.
- [x] **Dynamic XML Sitemap**: `/sitemap.xml` dynamically querying all 80 products and 20 articles with accurate `<lastmod>` and clean XML formatting.
- [x] **Search Directives**: `/robots.txt` configured with strict crawler permissions.
- [x] **JSON-LD Structured Data**: High-fidelity schemas for `Product`, `CollectionPage`, `Article`, `Organization`, `WebSite`, and `BreadcrumbList`.
- [x] **Canonical URLs**: Dynamic `<link rel="canonical">` rendered across all pages.
- [x] **OpenGraph & Twitter Cards**: Dynamic social previews with high-resolution imagery.

### C. PDP & Mobile Purchasing Ergonomics (`/products/*`)
- [x] **Edge-to-Edge Mobile Gallery**: Full viewport width high-res media display with frameless thumbnail strip.
- [x] **Live Laser Engraving Customizer**: Real-time debossed leather patch preview passing `_grafir_nama` to checkout.
- [x] **Floating Mobile Buy Bar**: Sticky bottom CTA with IntersectionObserver, activating when buy box exits viewport.
- [x] **Variant & Image Synchronization**: Dynamic switching of galleries upon variant selection.
- [x] **Navigation State Resilience**: `useEffect([product.id])` resets all state (variant, quantity, gallery, engraving) + `window.scrollTo(0, 0)` on client-side navigation between products.

### D. Cart, Navigation & Discovery
- [x] **Drawer Cart with Spend Milestones**: Real-time progress bar unlocking Free Gift and Free Shipping.
- [x] **Order Notes**: Expandable gift message and fulfillment notes synced to Shopify order.
- [x] **Empty Cart Recovery**: 3 curated accessories (Saka Card Holder, Batara ID Card, Leather Balm) with **real Shopify variant IDs** for instant 1-click Add-to-Cart.
- [x] **Predictive Search (`⌘K`)**: Debounced multi-entity autocomplete search with zero-result recovery suggestions.
- [x] **Authoritative Checkout**: 1-click handoff directly to Shopify-hosted checkout preserving line attributes.
- [x] **Universal Precision Breadcrumbs**: Unified `Breadcrumb.tsx` component ensuring strict single-line constraint across all 9 site routes (`/products/*`, `/collections/*`, `/blogs/*`, `/pages/*`, `/policies/*`, `/search`, `/cart`), with pseudo-element touch targets (30x30px), uniform `px-4 sm:px-6 lg:px-8` grid alignment, WCAG AA contrast, and 1:1 parity with Google Schema JSON-LD.

### E. Header Navigation & Pages
- [x] **Our Story**: Header link → `/pages/kisah-kami`
- [x] **Craftsmanship**: Header link → `/pages/keahlian-dan-material`
- [x] **9 Institutional Pages**: Garansi Resmi, Kebijakan Pengembalian, Perawatan Kulit, Kisah Kami, Keahlian & Material, Pengiriman & Estimasi, Panduan Ukuran, FAQ, Kontak Kami

---

## 3. Post-Launch Hardening (Phase 10) — Commit `e0f69d3`

| # | Fix / Feature | Root Cause | Files Changed |
| :--- | :--- | :--- | :--- |
| TASK-42 | **Add-to-cart stale variant ID** | React Router reuses `products.$handle` component on client-side nav; `useState` initializers don't re-run, causing wrong `merchandiseId` | `products.$handle.tsx` |
| TASK-43 | **Scroll-to-top on product navigation** | `ScrollRestoration` doesn't reset scroll when route pattern stays the same | `products.$handle.tsx` |
| TASK-44 | **StickyMobileBuyBar activation** | Component existed but was never rendered in product page | `products.$handle.tsx` |
| TASK-45 | **EmptyCartRecovery real variant IDs** | Quick-add items had fake/placeholder variant GIDs and wrong prices | `EmptyCartRecovery.tsx` |
| TASK-46 | **CartDrawer handleQuickAdd** | Used `lines[0]?.merchandise?.id` (stale) or hardcoded fake ID instead of item's actual variant | `CartDrawer.tsx` |

---

## 3.1. Core Web Vitals & Google PageSpeed Insights Engine (Phase 11)

| Vector | Issue Identified | Optimization Applied | Verified Impact |
| :--- | :--- | :--- | :--- |
| **Render-Blocking CSS** | Google Fonts CSS (`fonts.googleapis.com`) blocked initial paint by 750–1,470 ms with 18 font variants | Trimmed to 7 core weights; switched to preconnect + async `<link rel="preload" as="style">` + inline script injection with `<noscript>` fallback | 🟢 **0 ms Render-Blocking from Fonts** (Eliminated 1,470 ms delay) |
| **LCP Preload Discovery** | Hero banner video poster discovered late after HTML/CSS parse | Added `<link rel="preload" as="image" href="/videos/reven-hero-bg-poster.webp" type="image/webp" fetchpriority="high">` in `<head>` | 🟢 **Instant LCP Resource Discovery** in first network burst |
| **Heavy Video Background** | `PatinaShowcase` requested 1.86 MB video unconditionally on page load | Added `IntersectionObserver` with 300px `rootMargin` + `preload="none"`; only loads `<source>` when user approaches section | 🟢 **1.86 MB Saved on Initial Page Load** |
| **Shopify CDN Images** | Product cards & blog articles downloaded raw unresized 1200x1200px JPEGs (270 KB each) | Created `app/lib/images.ts` with `getOptimizedShopifyImage`; injected `&width=500&format=webp` into `ProductCard`, `JournalSection`, and `HeroBanner` | 🟢 **68% Size Reduction per Image** (270 KB → 87 KB) |
| **PDP Gallery Thumbnails** | Product gallery thumbnails downloaded raw 1200x1200px JPEGs (~123 KB each) for 98x98px display | Converted all thumbnail strips in `ProductGallery.tsx` to `getOptimizedShopifyImage(url, 160)`; desktop gallery to 700px with `loading="lazy"` on `idx >= 2` | 🟢 **95.3% Reduction per Thumbnail** (123 KB → 5 KB; saving ~800 KB per PDP) |
| **Forced Reflow (126 ms)** | JS queried `leftColRef.offsetHeight` & `rightColRef.offsetHeight` on mount/resize to toggle sticky | Removed JS measurement effect and state; converted right column to native pure CSS `lg:sticky lg:top-24 lg:self-start` | 🟢 **0 ms Forced Reflow** (Eliminated 126 ms main-thread delay) |
| **PDP LCP Image Preload** | Product hero image discovered late during HTML parsing | Injected dynamic `<link rel="preload" as="image" href="...&width=700&format=webp" type="image/webp">` in `products.$handle.tsx` `meta` | 🟢 **Instant PDP LCP Resource Discovery** |
| **Search & Cart Thumbnails** | Cart items, Sticky Buy Bar, and Search Modal loaded unresized Shopify images | Added `getOptimizedShopifyImage` to `CartLineItem` (160px), `StickyMobileBuyBar` (120px), and `SearchModal` (120px/320px) | 🟢 **Eliminated thumbnail data bloat** across navigation modals |
| **Blog Index & Article Images**| Article hero & thumbnails in `blogs.*` loaded unoptimized JPEGs | Injected `getOptimizedShopifyImage` into `blogs.$blogHandle._index.tsx` (360px) and `blogs.$blogHandle.$articleHandle.tsx` (800px hero, 400px related) | 🟢 **~1.4 MB saved on blog archives** |
| **Below-Fold Eager Images** | `ScrollingHeroImages` and `BestsellerTabs` had `loading="eager"` on images below the fold | Converted all off-screen images to `loading="lazy"` with explicit `width`/`height` attributes | 🟢 **Eliminated network contention** during critical FCP/LCP |
| **Local Hero Leather Assets** | `full-grain.webp`, `crazy-horse.webp`, `nappa.webp` were ~320 KB each | Re-compressed via Sharp to 1440px WebP (quality 75) down to 51–84 KB each | 🟢 **~650 KB Payload Reduction** |
| **Header & Footer Logos** | Oversized 895x1161 PNG logos (64 KB) scaled down via CSS | Re-encoded to 240x312 WebP (8 KB each) with explicit `width={240}` and `height={312}` | 🟢 **87% Reduction & 0 CLS** |
| **Secrets Protection** | Audit of `.env` files in git tracking | Hardened `.gitignore` with `*.env` and `.env.*`; verified `.env` has never been committed in git history | 🟢 **100% Secure & Untracked** |

---

## 4. Catalog Inventory Summary

- **Total Active Products**: 80 (Published to Headless channel)
- **Total SKUs / Variants**: 209 (Synchronized with inventory)
- **Total Curated Collections**: 10
- **Total Institutional Pages**: 9
- **Inventory Policy**: ALL variants set to `CONTINUE` (continue selling when out of stock)
- **Inventory Tracking**: ALL variants `tracked: true` with unique SKUs
- **Original Price / Base Data Locations**:
  - `data/reven_id_live_prices.json`: Live authoritative data scraped from `reven.id` (83 products, updated 2026-10-13, includes 3 new products & updated prices).
  - `data/products.json` & `data/shopify_products.csv`: Clean normalized IDR catalog (80 products, 209 variants).
  - `content/products/*.md` & `content/CATALOG.md`: Individual product markdown dossiers with frontmatter specs.
  - `backup_shopify_live/data/products.json`: Snapshot of Shopify live store before USD quiet luxury migration.
  - `data/transformed_catalog_preview.json`: Live USD quiet luxury catalog transformed via `scripts/transform_catalog_english_usd.py`.

---

## 5. Pending Actions

| Priority | Action | Blocker |
| :--- | :--- | :--- |
| 🟢 Low | Lighthouse CI automated audit on production | None |
| 🟢 Low | Resolve `envFile` deprecation warnings in Hydrogen CLI | Upstream Shopify issue |

---

## 6. Git State

- **Branch**: `main`
- **Latest commit**: `5db0e5c` — feat: pagespeed core web vitals optimization and single-line breadcrumb redesign
- **Remote sync**: ✅ `origin/main` matches local
- **Oxygen Edge Deployment**: ✅ Live deployed & verified via GitHub Actions (Run ID `35771602917`)
- **Local Articles Status**: ✅ All 20 articles validated live on Shopify GraphQL API with images; local `content/articles/` and `images/articles/` deleted from disk.
- **Environment Security**: ✅ `.env`, `.env.*`, `*.env` strictly ignored by `.gitignore`; confirmed 0 `.env` files tracked or committed in git history.

---

## 7. Key Architectural Invariants & Rules

1. **Title Standard**: Must strictly use hyphen `-` separator (e.g. `[Title] - Reven Leather`). Never use pipe `|`.
2. **Git Commit Trailers**: Absolutely zero `Co-Authored-By` or AI attribution trailers.
3. **Markdown Discipline**: All documentation and content files in `content/` must remain 100% free of raw HTML tags.
4. **Checkout Integrity**: Never tamper with or attempt custom checkout DOM; authoritative Shopify checkout handles all payment and tax operations.
5. **Disk as Truth**: Repository code and disk artifacts supersede external memory.
6. **Port Discipline**: Dev server uses port 3002 (avoid 3000 which is occupied by other projects).
