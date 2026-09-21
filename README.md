# Reven Leather Headless Commerce Storefront (`revenleather.com`)

Flagship headless e-commerce repository for **Reven Leather**, built with **Shopify Hydrogen** (powered by React Router) and deployed on **Shopify Oxygen** edge runtime.

---

## 🏛️ Project Architecture & Status

- **Production Domain**: `revenleather.com`
- **Shopify Store**: `euzdfv-ur.myshopify.com`
- **Headless Publication ID**: `gid://shopify/Publication/208303259702` (All 80 products & 10 collections published)
- **Framework**: Shopify Hydrogen v2025+ (React Router + Oxygen Edge Runtime)
- **Styling Architecture**: Tailwind CSS v4 with bespoke Quiet Luxury Leather design tokens
- **UI & Iconography**: Radix UI accessible primitives + Lucide Icons
- **Data Layer**: Shopify Storefront API GraphQL (v2025-01+) with edge caching

---

## 📊 Catalog & Asset Status (100% Live & Synchronized)

- **Total Active Products**: 80 Products (`status: ACTIVE`, Google Taxonomy mapped)
- **Total Variants / SKUs**: 209 Variasi Warna & Ukuran
- **Total Collections**: 10 Curated Collections + Home Showcase
- **Total WebP Assets**: 979 optimized WebP images (Quality 85, max width 1200px)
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

## 📚 Documentation & Specifications Suite

| Document | Description & Scope | Status |
| :--- | :--- | :--- |
| [**PRD.md**](PRD.md) | Product Requirements Document v2.0.0 (EARS requirements, non-goals, GraphQL contracts, edge recovery matrix) | Approved |
| [**DESIGN.md**](DESIGN.md) | Design System & UI/UX Architecture v2.0.0 (Tailwind tokens, wireframes, 7-state matrix, 8pt grid, objection map) | Approved |
| [**TASKS.md**](TASKS.md) | Implementation Roadmap & Granular 37-Task Checklist across 9 phases | Execution Ready |
| [**content/CATALOG.md**](content/CATALOG.md) | Master Catalog Index connecting all 80 products and 10 categories | Complete |
| [**content/categories/**](content/categories/) | 10 Category frontmatter specifications with curated hero descriptions and SEO metadata | Complete |
| [**content/products/**](content/products/) | 80 Individual product markdown files (100% pure markdown, 0 HTML tags) | Complete |

---

## 📁 Repository Directory Structure

```
revenleather.com/
├── PRD.md                         # Master Product Requirements Document
├── DESIGN.md                      # UI/UX Design System & Token Specifications
├── TASKS.md                       # 37-Task Granular Implementation Roadmap
├── README.md                      # Repository Documentation & Overview
├── content/
│   ├── CATALOG.md                 # Master catalog index
│   ├── categories/                # 10 Category frontmatter specs & hero descriptions
│   └── products/                  # 80 Product knowledge markdown files (0 HTML tags)
├── data/
│   ├── shopify_products.csv       # Standardized Shopify CSV export
│   ├── products.json              # Clean structured JSON catalog
│   ├── catalog_summary.json       # Analytic distribution summary
│   └── scraped_products.json      # Raw source dump
├── images/                        # 979 Local WebP assets organized by product handle
│   ├── adam-clutch-bag/
│   │   ├── gallery-01.webp ...
│   │   └── variant-black.webp
│   └── ... (80 product directories)
└── scripts/                       # Automation scripts
    ├── upload_catalog.py          # Shopify Admin API catalog synchronization
    ├── publish_and_categorize.py  # Google taxonomy & publication channel script
    ├── convert_to_webp.mjs        # WebP image transformation pipeline
    └── update_collection_hero_descriptions.py # Collection hero & SEO synchronizer
```

---

## 🛠️ Development & Execution Guidelines

1. **Environment**: Developed using Shopify CLI and Hydrogen v2025+.
2. **Channel Publishing**: All active products are published to Online Store, Point of Sale, and Headless sales channels.
3. **SEO Titles Standard**: All SEO titles strictly adhere to the `Title - Reven Leather` convention (hyphen `-` exclusively, no pipe `|`).
4. **Content Discipline**: Zero raw HTML tags in `content/` markdown files. Descriptions avoid third-party CTAs and hype language.
