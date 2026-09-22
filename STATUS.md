# 📌 Operational Status & Release Truth (STATUS.md)
## Project: Reven Leather Headless E-Commerce Flagship (`revenleather.com`)

**Status**: 🟡 **Post-Launch Hardening — Pending Oxygen Re-deploy**  
**Production URL**: [https://revenleather.com](https://revenleather.com)  
**Shopify Core Store**: `euzdfv-ur.myshopify.com`  
**Hosting / Runtime**: Shopify Oxygen Edge Runtime (Global V8 Isolates)  
**Last Updated**: 2026-09-22  
**Latest Commit**: `e0f69d3` (pushed to `origin/main`)  
**Canonical Spec Authority**: [PRD.md](PRD.md) • [DESIGN.md](DESIGN.md) • [TASKS.md](TASKS.md)

---

## 1. System Health & Verification Truth

| Verification Vector | Target Standard | Executed Check | Current Status |
| :--- | :--- | :--- | :--- |
| **TypeScript Typecheck** | 0 compilation errors across routes & components | `npm run typecheck` | 🟢 **PASS (0 errors)** |
| **Production Build** | Rolldown/Vite client + Oxygen worker SSR bundle | `npm run build` | 🟢 **PASS (Clean Bundle)** |
| **Edge Deployment** | Continuous delivery on push to `main` | `shopify hydrogen deploy` | 🟡 **PENDING (CLI auth expired, needs re-login)** |
| **Dev Server** | HMR active on `localhost:3002` | `shopify hydrogen dev` | 🟢 **RUNNING** |
| **Live Route Health** | HTTP 200 OK across Home, Collections, PDP, Blog, Pages | `curl -I https://revenleather.com/*` | 🟢 **PASS (HTTP 200)** |
| **Structured Data** | Schema.org JSON-LD (Product, Article, Collection, Org) | Google Rich Results / Schema Validator | 🟢 **PASS (Valid)** |
| **Title Conventions** | Pure hyphen `-` separator (`[Title] - Reven Leather`) | Automated route inspection | 🟢 **PASS (Zero pipes)** |
| **Content Integrity** | Pure Markdown with zero raw HTML tags | Automated regex scan in `content/` | 🟢 **PASS (0 HTML tags)** |
| **Git Remote Sync** | `main` branch pushed to `origin` | `git push origin main` | 🟢 **SYNCED (`e0f69d3`)** |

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
- [x] **Dynamic XML Sitemap**: `/sitemap.xml` dynamically querying all 80 products and 20 articles with accurate `<lastmod>`.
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

## 4. Catalog Inventory Summary

- **Total Active Products**: 80 (Published to Headless channel)
- **Total SKUs / Variants**: 209 (Synchronized with inventory)
- **Total Curated Collections**: 10
- **Total Educational Articles**: 20 (Published to "Jurnal" blog)
- **Total Institutional Pages**: 9
- **Total Optimized WebP Images**: 979+
- **Inventory Policy**: ALL variants set to `CONTINUE` (continue selling when out of stock)
- **Inventory Tracking**: ALL variants `tracked: true` with unique SKUs

---

## 5. Pending Actions

| Priority | Action | Blocker |
| :--- | :--- | :--- |
| 🔴 High | Deploy `e0f69d3` to Oxygen | Shopify CLI session expired — needs interactive `shopify hydrogen deploy` with browser re-auth to `euzdfv-ur.myshopify.com` |
| 🟡 Medium | Browser-test add-to-cart fix on production | Blocked by deploy |
| 🟢 Low | Decide on untracked `scripts/`, `content/articles/`, `images/articles/` — `.gitignore` or commit | User decision needed |
| 🟢 Low | Lighthouse CI automated audit on production | Post-deploy |
| 🟢 Low | Resolve `envFile` deprecation warnings in Hydrogen CLI | Upstream Shopify issue |

---

## 6. Git State

- **Branch**: `main`
- **Latest commit**: `e0f69d3` — fix: cart add-to-cart routing, scroll reset, sticky mobile buy bar, quick-add recovery
- **Remote sync**: ✅ `origin/main` matches local
- **Untracked** (utility artifacts, NOT app code):
  - `content/articles/` — 20 blog article markdown sources
  - `images/articles/` — 20 article images
  - `scripts/` — 24 Python/JS utility scripts for bulk Shopify Admin API operations

---

## 7. Key Architectural Invariants & Rules

1. **Title Standard**: Must strictly use hyphen `-` separator (e.g. `[Title] - Reven Leather`). Never use pipe `|`.
2. **Git Commit Trailers**: Absolutely zero `Co-Authored-By` or AI attribution trailers.
3. **Markdown Discipline**: All documentation and content files in `content/` must remain 100% free of raw HTML tags.
4. **Checkout Integrity**: Never tamper with or attempt custom checkout DOM; authoritative Shopify checkout handles all payment and tax operations.
5. **Disk as Truth**: Repository code and disk artifacts supersede external memory.
6. **Port Discipline**: Dev server uses port 3002 (avoid 3000 which is occupied by other projects).
