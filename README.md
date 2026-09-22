# Reven Leather Headless Commerce Storefront (`revenleather.com`)

Flagship headless e-commerce repository for **Reven Leather**, built with **Shopify Hydrogen** (powered by React Router) and deployed on **Shopify Oxygen** edge runtime.

---

## 🏛️ Project Architecture & Status

- **Live Production URL**: [https://revenleather.com](https://revenleather.com)
- **Shopify Store Core**: `euzdfv-ur.myshopify.com`
- **Headless Publication ID**: `gid://shopify/Publication/208303259702` (All 80 products & 10 collections published)
- **Hosting / Edge Runtime**: Shopify Oxygen Edge Workers (Global V8 isolates)
- **Continuous Deployment**: Automated via GitHub Actions (`.github/workflows/oxygen-deployment-1000180487.yml`)
- **Framework**: Shopify Hydrogen v2025+ (React Router v7 + Vite)
- **Styling Architecture**: Tailwind CSS v4 with bespoke Quiet Luxury Leather design tokens
- **UI & Iconography**: Radix UI accessible primitives + Lucide Icons
- **Data Layer**: Shopify Storefront API GraphQL (v2025-01+) with edge caching

---

## 📊 Catalog & Asset Status (100% Live & Synchronized)

- **Total Active Products**: 80 Products (`status: ACTIVE`, Google Taxonomy mapped)
- **Total Variants / SKUs**: 209 Variasi Warna & Ukuran
- **Total Collections**: 10 Curated Collections + Home Showcase
- **Total Journal Articles**: 20 Editorial Long-Form Articles in `/blogs/jurnal`
- **Total Institutional Pages**: 9 Atelier Narrative Pages in `/pages/*`
- **Total WebP Assets**: 979+ optimized WebP images + Authentic Indonesian Artisan Portraits
- **Price Range**: Rp 15.000 (Layanan Grafir Nama) s/d Rp 2.370.100 (Backpack & Multibag)
- **Categories Breakdown**:
  1. **Handbag & Clutch** (24 Produk) - [Dokumen Kategori](content/categories/handbag-clutch.md)
  2. **Sling Bag** (19 Produk) - [Dokumen Kategori](content/categories/sling-bag.md)
  3. **Dompet & Wallet** (15 Produk) - [Dokumen Kategori](content/categories/dompet-wallet.md)
  4. **Aksesoris Kulit** (5 Produk) - [Dokumen Kategori](content/categories/aksesoris-kulit.md)
  5. **Ikat Pinggang / Belt** (5 Produk) - [Dokumen Kategori](content/categories/ikat-pinggang-belt.md)
  6. **Waist Bag** (4 Produk) - [Dokumen Kategori](content/categories/waist-bag.md)
  7. **Laptop Sleeve** (3 Produk) - [Dokumen Kategori](content/categories/laptop-sleeve.md)
  8. **Backpack / Tas Ransel** (3 Produk) - [Dokumen Kategori](content/categories/backpack-tas-ransel.md)
  9. **Totebag** (1 Produk) - [Dokumen Kategori](content/categories/totebag.md)
  10. **Layanan Kustom / Custom Service** (1 Produk) - [Dokumen Kategori](content/categories/layanan-kustom.md)

---

## 🌟 Key Engineered Features

### 1. Medium-Grade Editorial Reading Experience (`/blogs/jurnal/*`)
- **Ergonomic Reading Measure**: `max-w-[700px]` column ensuring 65–75 characters per line for optimal eye tracking.
- **Top Reading Progress Bar**: Fixed 2.5px cognac accent progress indicator (`h-[2.5px] bg-[#8F4820]`) responding smoothly to scroll depth.
- **Dynamic Reading Time**: Real-time reading duration calculation derived dynamically from article word count (`Math.ceil(words / 200)`).
- **Interactive Story Reactions**: Claps/Love appreciation counter with local persistence (`localStorage`) mimicking Medium's applause interaction.
- **Dual Action & Share Bars**: Top and bottom social sharing suites supporting WhatsApp direct chat, X (Twitter) intent, Copy Link with visual toast feedback, and Native Web Share.
- **Authentic Artisan Identity**: Editorial author metadata featuring authentic photography of village leather craftsmen from Bululawang, Malang.

### 2. Comprehensive Technical SEO & Meta Engine
- **Dynamic XML Sitemap (`/sitemap.xml`)**: Edge-rendered XML sitemap dynamically querying all live products and articles with accurate `<lastmod>`.
- **Crawler Directives (`/robots.txt`)**: Search-engine-compliant crawler instructions prioritizing Googlebot and Bingbot.
- **Structured Data (Schema.org JSON-LD)**: Complete schemas across all routes:
  - `Product`: Rich snippets with IDR offers, SKU, inventory availability, and image arrays.
  - `CollectionPage` & `Article`: Editorial author, publisher, and publication dates.
  - `BreadcrumbList`: Multi-level navigational hierarchy.
  - `Organization` & `WebSite`: Sitelinks searchbox and brand entity data.
- **Canonical & OpenGraph Engine**: Automatic self-referential canonical tags (`rel="canonical"`) and full OpenGraph / Twitter Cards.

### 3. Luxury Vintage Atelier PDP & Mobile Ergonomics
- **Edge-to-Edge Mobile Gallery**: Full-width high-resolution media viewport with frameless horizontal mini-thumbnail slider and active indicator lines.
- **Live Laser Engraving Customizer**: Real-time debossed leather patch simulation injecting `_grafir_nama` line attributes into checkout.
- **Sticky Floating Mobile Buy Bar**: Unobtrusive bottom purchase bar appearing on scroll past the primary buy box.
- **Frictionless Drawer Cart**: Spend-based milestone progress bar (unlocking Free Gift & Free Shipping), order gift notes, and empty-cart accessory recovery quick-adds.

---

## 📚 Documentation & Specifications Suite

| Document | Description & Scope | Status |
| :--- | :--- | :--- |
| [**SYSTEM-MAP.md**](SYSTEM-MAP.md) | Page-by-page & route-by-route architectural map, components, data loaders, and UX states | Complete |
| [**STATUS.md**](STATUS.md) | Single Source of Truth for live deployment, component health, and changelog | Active |
| [**PRD.md**](PRD.md) | Product Requirements Document v2.1.0 (EARS specs, non-goals, GraphQL contracts, recovery matrix) | Approved |
| [**DESIGN.md**](DESIGN.md) | Design System & UI/UX Architecture v2.0.0 (Tailwind tokens, 7-state matrix, 8pt grid, objection map) | Approved |
| [**TASKS.md**](TASKS.md) | Implementation Roadmap & Execution Checklist across all 12 phases | 100% Completed |
| [**content/CATALOG.md**](content/CATALOG.md) | Master Catalog Index connecting all 80 products and 10 categories | Complete |
| [**content/categories/**](content/categories/) | 10 Category frontmatter specifications with curated hero descriptions and SEO metadata | Complete |
| [**content/products/**](content/products/) | 80 Individual product markdown files (100% pure markdown, 0 HTML tags) | Complete |
| [**content/articles/**](content/articles/) | 20 Editorial craftsmanship journal markdown files (0 HTML tags) | Complete |
| [**content/pages/**](content/pages/) | 9 Institutional atelier markdown pages (0 HTML tags) | Complete |

---

## 📁 Repository Directory Structure

```
revenleather.com/
├── SYSTEM-MAP.md                  # Comprehensive Page-by-Page & Route Architecture Map
├── PRD.md                         # Master Product Requirements Document
├── DESIGN.md                      # UI/UX Design System & Token Specifications
├── TASKS.md                       # Implementation Roadmap & Verification Checklist
├── STATUS.md                      # Canonical Live Operational Status & Release Truth
├── README.md                      # Repository Documentation & Overview
├── app/                           # Storefront Source Code (Hydrogen + React Router)
│   ├── components/                # Modular UI & Layout Components
│   │   ├── account/               # Customer account dashboard & order history
│   │   ├── cart/                  # Drawer cart, milestone bar, line items, checkout handoff
│   │   ├── collection/            # Product grid, filter drawer, sort toolbar, empty states
│   │   ├── home/                  # Hero carousel, scrolling leather hero, patina video, bento
│   │   ├── layout/                # Header, mega menu, announcement bar, mobile drawer, footer
│   │   ├── product/               # Media gallery, laser customizer, swatches, accordions
│   │   ├── search/                # Predictive search modal (⌘K) & zero-result recovery
│   │   ├── seo/                   # JSON-LD StructuredData script injector
│   │   └── ui/                    # Radix UI primitives (Button, Dialog, Accordion, Drawer, Badge)
│   ├── lib/                       # Utility libraries, fragments, analytics & currency helpers
│   ├── routes/                    # File-based routes (Home, PDP, Collection, Journal, Pages, SEO)
│   └── styles/                    # Tailwind CSS v4 design tokens and base styles
├── content/                       # Markdown Source Content (100% Zero Raw HTML)
│   ├── CATALOG.md                 # Master catalog index
│   ├── articles/                  # 20 Long-form educational journal articles
│   ├── categories/                # 10 Category frontmatter specs & hero descriptions
│   ├── pages/                     # 9 Institutional narrative atelier pages
│   └── products/                  # 80 Product knowledge markdown files
├── data/                          # Catalog data extracts & scraped inventories
├── images/                        # Local WebP assets organized by product handle
└── public/                        # Static assets (artisan portraits, icons, manifests)
```

---

## 🛠️ Development & Execution Guidelines

1. **Local Development**:
   ```bash
   pnpm run dev
   ```
2. **Type Checking & Codegen**:
   ```bash
   pnpm run typecheck
   ```
3. **Production Build**:
   ```bash
   pnpm run build
   ```
4. **Channel Publishing**: All active products are published to Online Store, Point of Sale, and Headless sales channels.
5. **SEO Titles Standard**: All SEO titles strictly adhere to the `Title - Reven Leather` convention (hyphen `-` exclusively, never pipe `|`).
6. **Content Discipline**: Zero raw HTML tags in `content/` markdown files. Descriptions avoid third-party CTAs and hype language.
