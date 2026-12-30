# Reven Leather Headless Commerce Storefront (`revenleather.com`)

Flagship headless e-commerce repository for **Reven Leather**, built with **Shopify Hydrogen** (powered by React Router v7) and deployed on **Shopify Oxygen** edge runtime.

---

## 🏛️ Project Architecture & Status

- **Live Production URLs**:
  - Global (English, default): [https://revenleather.com](https://revenleather.com)
  - Arabic (RTL): [https://revenleather.com/ar](https://revenleather.com/ar)
  - Indonesia (IDR): [https://revenleather.id](https://revenleather.id)
- **Shopify Store Core**: `euzdfv-ur.myshopify.com`
- **Hydrogen Storefront ID**: `gid://shopify/HydrogenStorefront/1000180487` (`ongki.pro ENGINE`)
- **Hosting / Edge Runtime**: Shopify Oxygen Edge Workers (Global V8 isolates)
- **Continuous Deployment**: Automated via GitHub Actions (`.github/workflows/oxygen-deployment-1000180487.yml`)
- **Framework**: Shopify Hydrogen 2026.4.9 (Legacy Hydrogen, React Router 7.18 + Vite)
- **Styling Architecture**: Tailwind CSS v4 with bespoke Quiet Luxury Leather design tokens
- **Data Layer**: 100% Live Shopify Storefront API GraphQL (`@inContext(country, language)`) with edge caching
- **Markets**: Country-locked from Oxygen geolocation (`app/lib/i18n.ts` `SHOPIFY_MARKETS`): Indonesia → `revenleather.id`; International and Arabic markets → `revenleather.com` (`/ar` for Arabic). No manual country switcher.
- **Check another country**: open `https://revenleather.com/?country=MY` (any country in `SHOPIFY_MARKETS`, any page). The choice is remembered, a small bar switches country or leaves (`?country=off`), and storefront ad events are not sent while it is active. For Indonesia use `revenleather.id`.
- **Ad signals**: Storefront PageView/ViewContent/Search/AddToCart via `app/components/AdSignals.tsx` (consent-gated); checkout + purchase via the Shopify Facebook & Instagram and Google & YouTube apps.

---

## 📊 Direct Shopify Storefront API Synchronization

All catalog, collection, editorial, institutional, and policy content is queried directly from Shopify Storefront API with localized `@inContext(country: $country, language: $language)` directives — zero local markdown dumps or hardcoded content fallbacks:

- **Products & Variants**: 80 Active Products (209 SKUs) with localized titles, descriptions, SEO metadata, and multi-currency pricing.
- **Collections & Navigation**: 10 Curated Collections (`handbag-clutch`, `sling-bag`, `dompet-wallet`, `aksesoris-kulit`, `ikat-pinggang-belt`, `waist-bag`, `laptop-sleeve`, `backpack-tas-ransel`, `totebag`, `layanan-kustom`) + `main-menu` navigation queried in `root.tsx` and `/collections/*`.
- **Journal**: retired; `/blogs/*` redirects (301) to the home page.
- **Institutional Pages**: 10 Atelier Pages (`about-us`, `our-heritage`, `materials-craftsmanship`, `warranty`, `contact-us`, `leather-care`, `faq`, `bespoke-corporate`, `shipping`, `data-sharing-opt-out`) rendered directly from Shopify Pages API (`page.body` & `page.seo`).
- **Store Policies**: Privacy Policy, Terms of Service, Refund Policy, and Shipping Policy rendered directly from Shopify Shop Policies API (`/policies/*`).
- **Dynamic XML Sitemap (`/sitemap.xml`)**: Queries live `products`, `collections` and `pages` directly from Shopify Storefront API with `<lastmod>` timestamps.

---

## 📁 Repository Directory Structure

```text
Reven Leather/
├── PRD.md                         # Master Product Requirements Document
├── DESIGN.md                      # UI/UX Design System & Token Specifications
├── TASKS.md                       # Implementation Roadmap & Verification Checklist
├── STATUS.md                      # Canonical Live Operational Status & Release Truth
├── README.md                      # Repository Documentation & Overview
├── app/                           # Storefront Source Code (Hydrogen + React Router)
│   ├── components/                # Modular UI & Layout Components
│   │   ├── cart/                  # Drawer cart, milestone bar, line items, checkout handoff
│   │   ├── collection/            # Product grid, filter drawer, sort toolbar, empty states
│   │   ├── home/                  # Hero banner, scrolling leather hero, patina video, collections
│   │   ├── layout/                # Header, mega menu, announcement bar, mobile drawer, footer
│   │   ├── product/               # Media gallery, laser customizer, swatches, sticky buy bar
│   │   ├── search/                # Predictive search modal (⌘K) & zero-result recovery
│   │   ├── seo/                   # JSON-LD StructuredData script injector
│   │   └── ui/                    # Radix UI primitives (Button, Dialog, Accordion, Drawer, Badge)
│   ├── lib/                       # Storefront context, i18n, fragments, analytics & pricing helpers
│   ├── routes/                    # File-based routes (Home, PDP, Collection, Pages, SEO)
│   └── styles/                    # Tailwind CSS v4 design tokens and base styles
├── public/                        # Static visual assets (hero posters, leather textures, logos)
└── storefrontapi.generated.d.ts   # Auto-generated GraphQL types from Shopify Storefront API
```

---

## 🛠️ Development & CLI Commands

1. **Pull Shopify Environment Variables**:
   ```bash
   pnpm exec shopify hydrogen env pull -f
   ```
2. **Local Development**:
   ```bash
   pnpm run dev
   ```
3. **GraphQL Codegen & Type Checking**:
   ```bash
   pnpm run codegen
   pnpm run typecheck
   ```
4. **Market lock contract test**:
   ```bash
   pnpm test
   ```
5. **Production Build**:
   ```bash
   pnpm run build
   ```
