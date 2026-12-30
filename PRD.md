# 📄 Product Requirements Document (PRD)
## Project: Reven Leather Headless E-Commerce Flagship
**Domain**: `revenleather.com`  
**Platform**: Shopify Hydrogen (React Router + Oxygen Edge Runtime)  
**Shopify Core Store**: `euzdfv-ur.myshopify.com`  
**Target Market**: Indonesia & Southeast Asia (Domestic & Cross-Border Retail)  
**Document Status**: Approved Specification (Production Live)  
**Version**: 2.1.0  
**Last Updated**: 2026-09-22  

---

## 1. Executive Summary & Problem Space

### 1.1 Context & Background
Reven Leather is an authentic Indonesian leathercraft maison specializing in 100% genuine cowhide bags, wallets, belts, and luxury accessories. The legacy storefront (`reven.id`) faced severe architectural limitations:
- Monolithic web builder architecture with restricted custom layout capabilities and high interaction latency.
- Sub-optimal mobile conversion rates due to slow Time to First Byte (TTFB > 1.2s) and high First Input Delay (FID > 250ms).
- Unstandardized catalog taxonomy, lack of real-time multi-angle variant mapping, and clunky personalization flows.
- Absence of high-fashion editorial craftsmanship storytelling necessary to justify premium pricing and reinforce consumer trust.

### 1.2 Vision Statement
Re-architect **Reven Leather** into Indonesia's flagship digital-native luxury leather brand at `revenleather.com`. By coupling Shopify's battle-tested commerce engine with a custom **Shopify Hydrogen** edge-rendered storefront running on Shopify Oxygen, the platform delivers:
1. **Blazing Fast Performance**: Sub-250ms TTFB and <1.8s LCP on mobile 4G networks globally.
2. **Quiet Luxury Aesthetic**: High-contrast editorial imagery, tactile grain storytelling (Full Grain, Crazy Horse, Nappa), and minimalist Swiss typographic rhythm.
3. **High-Conversion Experience**: Real-time laser name engraving preview, localized courier calculation, and frictionless 1-click checkout handoff.

---

## 2. Product, Audience & Market Context

### 2.1 User Personas & Behavioral Profiles

| Persona | Demographics & Profile | Core Motivations | Friction & Anxiety Points |
| :--- | :--- | :--- | :--- |
| **The Corporate Professional ("Dimas", 32)** | Male, Jakarta/Surabaya, Tech Lead / Corporate Manager | Needs a refined, durable leather clutch or laptop bag that commands respect in executive boardrooms without obnoxious branding. | Flimsy synthetic leather that peels within months; demands verifiable 100% genuine cowhide and heavy-duty metal hardware. |
| **The Weekend Explorer ("Rian", 27)** | Male, Bandung/Yogyakarta, Creative / Entrepreneur | Seeks rugged sling bags or backpacks with natural patina potential (Crazy Horse leather) for daily cafe work and motorcycle commutes. | Needs splash-resistant leather, comfortable ergonomic straps, and organized tablet/gadget compartments. |
| **The Thoughtful Gifter ("Nadia", 29)** | Female, Urban Indonesia, Working Professional | Purchasing premium anniversary, birthday, or festive gifts for partner, father, or corporate clients. | Anxiety regarding leather authenticity, delivery delays, unboxing elegance, and precision of custom laser name engraving. |

### 2.2 Market & Geographic Scope
- **Primary Market**: Indonesia (Jabodetabek, Surabaya, Bandung, Medan, Makassar, Semarang, Yogyakarta).
- **Secondary Expansion**: Singapore & Malaysia cross-border retail.
- **Currency & Locale**: Indonesian Rupiah (`IDR`), formatted via `Intl.NumberFormat('id-ID')`. All store pricing displayed in clean integer values (e.g., `Rp 510.100`).
- **Language**: Indonesian for buyer UX, navigation, reassurance cues, and customer service; English for administrative APIs, code, and technical specs.

---

## 3. Goals & Non-Goals

### 3.1 Business & Experience Goals
- **G-01**: Deliver 100% catalog coverage across 80 active products, 209 SKUs, and 10 curated collections with zero missing assets or broken variants.
- **G-02**: Achieve sub-250ms edge TTFB and >95 mobile Google Lighthouse score on home, collection, and product detail pages.
- **G-03**: Elevate buyer perceived value via an editorial Quiet Luxury design system (Mori Linen/Warm Chalk palette, high-contrast typography, 8pt spatial grid).
- **G-04**: Eliminate buyer hesitation through an in-place "3-Second Confidence" objection-snapping layout (100% Cowhide guarantee, 1-Year official warranty, instant laser name engraving preview).
- **G-05**: Maximize Average Order Value (AOV) through an interactive Drawer Cart progress meter unlocking Free Leather Care Box and Free Shipping.

### 3.2 Non-Goals (Scope Boundaries)
- **NG-01**: No custom monolithic backend or custom database (Postgres/MySQL) — 100% of product, collection, inventory, customer, and order data lives in Shopify.
- **NG-02**: No arbitrary checkout DOM tampering — checkout remains authoritative Shopify-hosted checkout to guarantee PCI-DSS compliance and payment channel security (QRIS, VA, Credit Card, COD).
- **NG-03**: No heavy third-party client trackers that block main-thread execution. Storefront ad events (Meta Pixel, Google tag) load lazily through Hydrogen's consent-gated analytics bus; checkout and purchase signals stay with the Shopify sales-channel apps (Web Pixels + server-side CAPI / enhanced conversions).
- **NG-04**: No promotional pop-up spam or disruptive countdown timers that degrade the luxury brand perception.

---

## 4. Testable Requirements (EARS-Style)

### 4.1 Global Navigation & Header
- **REQ-01** (Ubiquitous): The system shall render a responsive sticky glassmorphic header (`backdrop-blur-md bg-canvas/85`) with brand logo, collection mega-menu, predictive search trigger, customer account link, and live cart counter badge.
- **REQ-02** (State-driven): While the buyer scrolls down beyond `20px`, the system shall apply a subtle bottom border (`border-subtle/50`) and elevate the header shadow.
- **REQ-03** (Event-driven): When the buyer taps the mobile hamburger icon, the system shall open an accessible slide-over navigation drawer displaying categorized collection accordions and quick brand story links.
- **REQ-04** (Ubiquitous): The system shall render a rotating announcement ticker displaying the 3 primary reassurance pillars: *Garansi Resmi 1 Tahun*, *100% Kulit Sapi Asli*, and *Gratis Ongkir Seluruh Indonesia*.

### 4.2 Home Page Flagship Experience
- **REQ-05** (Ubiquitous): The home page shall render an editorial hero with responsive high-resolution WebP images. *(Planned, not built: source the hero from Shopify `hero_slide` Metaobjects; today the hero is code-owned.)*
- **REQ-06** (Ubiquitous): The home page shall render a 10-collection visual grid displaying high-res photography, collection titles, punchy hero descriptions, and product counts.
- **REQ-07** (Ubiquitous): The home page shall render an interactive Craftsmanship educational section contrasting Full Grain, Crazy Horse, and Nappa leathers with high-resolution texture inspection.
- **REQ-08** (Ubiquitous): The home page shall render a Bestseller tabbed showcase (Handbag, Sling Bag, Wallet, Belt) supporting live color swatches and instant cart modal.
- **REQ-09** (Ubiquitous): The home page shall render a 4-tile Bento Grid detailing: *100% Genuine Cowhide Guarantee*, *1-Year Manufacturer Warranty*, *Laser Name Engraving*, and *Free Leather Care Gift Box*.
- **REQ-10** (Ubiquitous): The home page shall render a Customer Patina Journey gallery displaying verified customer product photographs aged 6–24 months showing natural leather patina.

### 4.3 Collection Listing & Smart Filtering (`/collections/:handle`)
- **REQ-11** (Event-driven): When the collection route `/collections/:handle` loads, the system shall fetch collection metadata, curated `hero_description`, products, and facet filters from Storefront API via edge server loader.
- **REQ-12** (State-driven): While filter options (Leather Type, Color, Price Range, Sort Order) are selected, the system shall update URL search parameters without triggering a full page reload and display filtered products within 150ms.
- **REQ-13** (Unwanted): If the combined filter criteria match zero products, then the system shall display the Empty Filter State with a single-tap *"Reset Semua Filter"* button and 3 trending category chips.
- **REQ-14** (Ubiquitous): The collection grid shall render 4 columns on desktop, 3 on tablet, and 2 on mobile with aspect ratio 3:4 product cards.

### 4.4 Product Detail Page (PDP) & Custom Engraving (`/products/:handle`)
- **REQ-15** (Ubiquitous): The PDP shall render a dual-pane layout on desktop (sticky multi-angle thumbnail rail + high-res zoomable viewport) and a touch swipeable carousel with position indicators on mobile.
- **REQ-16** (Event-driven): When the buyer clicks a color swatch, the media gallery shall automatically switch to the image set corresponding to that selected variant.
- **REQ-17** (State-driven): While a variant is in-stock, the buy box shall show real-time stock indicator (`Tersedia`), dual pricing (`Variant Price` + `Compare At Price` with discount badge), and an enabled Add-to-Cart button.
- **REQ-18** (Unwanted): If a selected variant is sold out (`availableForSale: false`), then the system shall disable the CTA button, display *"Stok Habis"*, hide the laser engraving add-on, and reveal an *"Ingatkan Saat Tersedia"* notification trigger.
- **REQ-19** (Event-driven): When the buyer checks the name engraving option, the system shall show that it is free, or its fee on models without the `engraving-included` tag (see [PRICING.md](PRICING.md)), display an input field (max 24 characters, alphanumeric only) and render a live debossed text preview on a virtual leather patch.
- **REQ-20** (Event-driven): When the buyer submits the PDP buy form with laser engraving enabled, the system shall inject the custom text into the cart line-item properties under the key `_grafir_nama` and add the engraving fee as a nested cart line under that piece, in the same quantity.
- **REQ-21** (State-driven): While the buyer on mobile scrolls past the main buy box, the system shall render a sticky bottom floating CTA bar displaying product thumbnail, selected variant, price, and instant Add-to-Cart button.

### 4.5 Slide-Over Drawer Cart & Checkout Handoff
- **REQ-22** (Event-driven): When a product is added to the cart, the system shall open the slide-over Drawer Cart using optimistic UI state (`useOptimisticCart`) without page reload.
- **REQ-23** (Ubiquitous): The drawer cart shall render a dynamic milestone progress bar showing remaining spend required to unlock Free Leather Card Holder (Rp 500.000 threshold) and Free Shipping (Rp 750.000 threshold).
- **REQ-24** (Event-driven): When the buyer clicks *"Lanjut ke Checkout"*, the system shall redirect the browser to the authoritative Shopify-hosted checkout URL while preserving UTM marketing tags, customer email, and custom line item attributes.
- **REQ-25** (Unwanted): If the cart is empty, then the system shall display the Empty Cart Recovery view featuring a leather icon, message *"Keranjang Anda masih kosong"*, and 3 quick-add bestselling accessories.

### 4.5b Country-Locked Markets & Ad Signals
- **REQ-33** (Ubiquitous): The storefront shall resolve the Shopify market from the buyer's Oxygen geolocation (`oxygen-buyer-country`); buyers cannot switch country or currency. Countries outside Shopify Markets browse the International market (USD), matching Shopify's own resolution.
- **REQ-34** (Event-driven): When a human document request from Indonesia reaches `revenleather.com`, the system shall 302-redirect to the same path on `revenleather.id`, and vice versa for non-Indonesian buyers on `revenleather.id`. Crawlers are never redirected and receive each domain's default market.
- **REQ-35** (Ubiquitous): On `revenleather.com` the buyer may switch only the language (English ↔ Arabic `/ar`); the market stays locked.
- **REQ-36** (Event-driven): When marketing consent is granted, the storefront shall send PageView, ViewContent, Search and AddToCart to Meta and Google using catalog-matching item IDs (Meta: variant ID; Google: `shopify_{COUNTRY}_{productId}_{variantId}`). InitiateCheckout, AddPaymentInfo and Purchase are sent only by the Shopify sales-channel apps on checkout.
- **REQ-37** (Event-driven): When a buyer lands with `fbclid`, `gclid`, `gbraid`, `wbraid`, `ttclid` or `utm_*`, the system shall persist them (90 days, marketing consent only) and write them with `_fbp`, `_fbc`, `_gcl_aw`, `landing_page` as hidden cart attributes on every cart mutation.

### 4.6 Predictive Autocomplete Search Modal
- **REQ-26** (Event-driven): When the buyer presses `⌘K` or clicks the search icon, the system shall open an accessible modal dialog executing predictive queries against products and collections with sub-100ms debounced results.

### 4.7 Editorial Craftsmanship Journal & Reading Suite (`/blogs/jurnal/*`)
> Not in the current storefront: `/blogs/*` redirects to home. REQ-27 to REQ-29 apply only if the journal returns.
- **REQ-27** (Ubiquitous): The system shall render educational craftsmanship journal articles at `/blogs/:blogHandle/:articleHandle` using Medium-standard reading ergonomics (`max-w-[700px]`, 65–75 CPL) with fixed top reading progress indicator (`h-[2.5px] bg-[#8F4820]`).
- **REQ-28** (Event-driven): The journal page shall calculate dynamic reading duration derived from word count (`Math.ceil(words / 200)`), provide interactive story claps/appreciation with local persistence (`localStorage`), and provide top/bottom social sharing bars (WhatsApp, X, Copy Link, Web Share).
- **REQ-29** (Ubiquitous): The journal author attribution shall showcase authentic Indonesian leather artisan photography from Bululawang, Malang, reinforcing maison credibility.

### 4.8 Institutional Atelier Pages & Technical SEO Engine
- **REQ-30** (Ubiquitous): The system shall render 9 institutional atelier pages (`/pages/:handle`) for brand heritage, workshop provenance, materials science, and official 1-year warranty policies.
- **REQ-31** (Ubiquitous): The system shall generate dynamic XML sitemaps at `/sitemap.xml` indexing all active products, collections, and articles with accurate `<lastmod>` timestamps, alongside compliant `/robots.txt` crawler directives.
- **REQ-32** (Ubiquitous): The system shall render complete JSON-LD Structured Data (`Product`, `CollectionPage`, `Article`, `Organization`, `WebSite`, `BreadcrumbList`) across all routes.

---

## 5. Non-Functional Requirements (NFR) & Quality Constraints

| ID | Category | Target Metric / Constraint | Verification Method |
| :--- | :--- | :--- | :--- |
| **NFR-01** | **Edge Latency** | Time to First Byte (TTFB) < 250ms globally on Cloudflare/Oxygen edge cache | WebPageTest / Cloudflare Analytics |
| **NFR-02** | **Mobile Performance** | Largest Contentful Paint (LCP) < 1.8s, Cumulative Layout Shift (CLS) < 0.05 on mobile 4G | Google Lighthouse Mobile |
| **NFR-03** | **Accessibility (a11y)**| WCAG 2.1 AA Compliant; color contrast ratio >= 4.5:1 (normal) and >= 7:1 (large headings) | axe-core automated audit + Lighthouse a11y 100 |
| **NFR-04** | **SEO Standards** | 100/100 Lighthouse SEO; pure hyphen `-` separators in title (`[Name] - Reven Leather`); valid JSON-LD schemas | Rich Results Test + Lighthouse SEO |
| **NFR-05** | **Zero Secret Leakage**| No private admin tokens or `.env` secrets bundled in client JS bundles | Bundle inspection + AST scan |
| **NFR-06** | **Cache Strategy** | Edge caching with `CacheLong` for static catalog and `CacheNone` for dynamic cart/inventory | HTTP Response Header `Cache-Control` audit |
| **NFR-07** | **Zero Content HTML** | Markdown documents in `content/` contain 0 raw HTML tags | Automated AST regex test |
| **NFR-08** | **No Third-Party CTAs**| Zero promotional "Buy Now", "Shop Now", or unapproved external brand names in meta descriptions | Textual grep verification |

---

## 6. Technical Decisions (ADR-Lite)

### Decision 1: Shopify Hydrogen v2025+ with Oxygen Edge Runtime
- **Why**: Native integration with Shopify Storefront API 2025-01+, built-in edge caching (`CacheLong`, `CacheShort`), sub-millisecond edge routing on global V8 workers, and unified deployment with zero server maintenance.
- **Alternative Rejected**: Next.js on Vercel (adds external vendor hop, requires custom Shopify cart sync, extra subscription costs).
- **Consequence**: Codebase strictly targets React Router / Oxygen runtime APIs; Node.js specific libraries (`fs`, native modules) cannot be used in server loaders.

### Decision 2: Tailwind CSS v4 with Bespoke Leather Design Tokens
- **Why**: Zero-runtime CSS, ultra-small CSS bundle footprint (<15kB gzipped), effortless dark/light contrast management, and full adherence to the Quiet Luxury aesthetic tokens.
- **Alternative Rejected**: Styled-components / Emotion (runtime CSS-in-JS increases TBT and degrades INP scores).
- **Consequence**: All design system tokens (Obsidian, Deep Espresso, Warm Chalk, Cognac Heritage, Antique Brass) defined as CSS custom properties in `app/styles/app.css`.

### Decision 3: Radix UI Accessible Primitives + Lucide Icons
- **Why**: Unstyled, accessible, fully keyboard-navigable primitives (Dialog, DropdownMenu, Accordion, Slider) allowing 100% custom luxury styling without accessibility regressions.
- **Alternative Rejected**: Bloated monolithic UI component libraries (Chakra, MUI) that introduce heavy CSS overhead.
- **Consequence**: Primitives wrapped in lightweight local components in `app/components/ui/`.

### Decision 4: Shopify-Native Primitives for Merchandising
- **Why**: Merchandisers manage hero carousels, craftsmanship stories, and warranty badges directly in Shopify Admin via Metaobjects and Metafields, without developer code deployments.
- **Alternative Rejected**: External headless CMS (Sanity, Contentful, Strapi) which introduces multi-dashboard friction and additional API failure points.
- **Consequence**: Storefront queries `metafields` directly via Storefront API GraphQL. Metaobject-driven sections (`hero_slide`, `leather_craft`) are planned, not yet built.

---

## 7. Edge-State Matrix & Failure Recovery

Every customer-facing surface implements graceful degradation and zero dead-end pathways:

| Surface | State / Trigger | Observable User Experience & Recovery Path |
| :--- | :--- | :--- |
| **Drawer Cart** | **Empty State** | Displays warm leather icon, *"Keranjang Anda masih kosong"*, and 3 curated bestseller quick-adds (Card Holder, Bifold Wallet) to re-engage browsing. |
| **Drawer Cart** | **Stock Mutation Error** | Displays non-blocking inline toast: *"Jumlah melebihi stok yang tersedia"*, auto-reverting line quantity to maximum available units without reloading. |
| **Search Modal** | **Zero Results** | Displays *"Tidak ditemukan produk untuk '{query}'"*, followed by trending category chips (Handbag, Sling Bag, Dompet) and direct WhatsApp CS link. |
| **Product Grid** | **Filtered Out** | When combined filters yield 0 products: displays *"Tidak ada produk dengan kriteria filter ini"*, with a prominent single-click *"Reset Semua Filter"* button. |
| **PDP Buy Box** | **Sold Out Variant** | CTA button disabled with label *"Stok Habis"*, hides the Grafir Nama add-on, and reveals an in-place *"Ingatkan Saat Tersedia"* email/WhatsApp trigger. |
| **Global Network**| **Offline / Intermittent** | Floating non-intrusive bottom banner *"Koneksi terputus. Menampilkan data tersimpan..."* with background exponential backoff polling. |

---

## 8. Storefront API GraphQL Contracts

### 8.1 Core Product Card Fragment
```graphql
fragment ProductCardFragment on Product {
  id
  title
  handle
  vendor
  availableForSale
  priceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  compareAtPriceRange {
    minVariantPrice {
      amount
      currencyCode
    }
  }
  featuredImage {
    id
    url(transform: { maxWidth: 800, format: WEBP })
    altText
    width
    height
  }
  images(first: 2) {
    nodes {
      id
      url(transform: { maxWidth: 800, format: WEBP })
      altText
    }
  }
  variants(first: 10) {
    nodes {
      id
      title
      availableForSale
      price {
        amount
        currencyCode
      }
      compareAtPrice {
        amount
        currencyCode
      }
      selectedOptions {
        name
        value
      }
      image {
        url(transform: { maxWidth: 800, format: WEBP })
        altText
      }
    }
  }
  metafield(namespace: "custom", key: "leather_spec") {
    value
  }
}
```

### 8.2 Line Item Laser Engraving Mutation Payload
```graphql
mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
  cartLinesAdd(cartId: $cartId, lines: $lines) {
    cart {
      id
      totalQuantity
      cost {
        subtotalAmount {
          amount
          currencyCode
        }
        totalAmount {
          amount
          currencyCode
        }
      }
      lines(first: 50) {
        nodes {
          id
          quantity
          merchandise {
            ... on ProductVariant {
              id
              title
              product {
                title
                handle
              }
              image {
                url
              }
            }
          }
          attributes {
            key
            value
          }
        }
      }
    }
    userErrors {
      field
      message
    }
  }
}
```

---

## 9. Merchandising Primitives Mapping

| Merchandising Feature | Shopify Authority | Admin Location | GraphQL Query Mapping |
| :--- | :--- | :--- | :--- |
| **Hero Carousel** *(planned)* | Metaobject `hero_slide` | Content ➔ Metaobjects | `metaobjects(type: "hero_slide") { nodes { fields { key value } } }` |
| **Craftsmanship Details** *(planned)*| Metaobject `leather_craft`| Content ➔ Metaobjects | `metaobjects(type: "leather_craft") { nodes { fields { key value } } }` |
| **Leather Grade & Specs** | Product Metafield | Products ➔ Custom Fields | `metafield(namespace: "custom", key: "leather_spec") { value }` |
| **Laser Engraving Name** | Line Item Property | Cart / Line Item Attributes | `attributes: [{ key: "_grafir_nama", value: "DIMAS P" }]` |
| **Gift Packaging Note** | Cart Note Attribute | Cart ➔ Notes | `cartNoteUpdate(cartId: $id, note: $note)` |
| **Free Gift Milestone** | Automatic Cart Discount | Discounts ➔ Automatic | Subtotal threshold >= Rp 500.000 triggers free line item |

---

## 10. Execution Milestones

- **Milestone 1 (Foundation)**: Project scaffolding, Oxygen edge configuration, Tailwind v4 design tokens, Radix UI primitives.
- **Milestone 2 (Layout & Navigation)**: Announcement bar, sticky glassmorphic header, mobile navigation drawer, and luxury footer.
- **Milestone 3 (Flagship Home)**: Hero banner, 10-collection showcase, craftsmanship leather comparator, bestsellers grid, trust bento.
- **Milestone 4 (Collection Engine)**: Collection route loader, multi-attribute filter toolbar, responsive 3:4 product grid, empty filter recovery.
- **Milestone 5 (Product Detail Page)**: Multi-angle sticky gallery, tactile variant swatches, live laser engraving customizer, accordion tabs.
- **Milestone 6 (Drawer Cart & Checkout)**: Optimistic slide-over cart, dynamic free gift progress meter, authoritative checkout handoff.
- **Milestone 7 (Search & Account)**: Autocomplete modal (`⌘K`), customer account login via magic-link.
- **Milestone 8 (Launch Readiness)**: Schema.org structured data, Lighthouse CI verification (95+), edge caching verification, production launch.
