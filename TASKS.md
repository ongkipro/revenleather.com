# 📋 Implementation Tasks & Roadmap (TASKS.md)
## Project: Reven Leather Hydrogen Headless Flagship (`revenleather.com`)
**Spec Authority**: [PRD.md](file:///Users/ongki/Projects/revenleather.com/PRD.md) • [DESIGN.md](file:///Users/ongki/Projects/revenleather.com/DESIGN.md)  
**Shopify Store**: `euzdfv-ur.myshopify.com`  
**Status**: All 52 Tasks Complete — Pending Oxygen Re-deploy  
**Execution Standard**: Dotfiles `prd-taskbreaker` & `headless-shopify`  

---

## 📜 Execution Rules for Developers & Agents
1. **One Task at a Time**: Execute tasks sequentially. Verify each task's `Done when` and `TEST Procedure` before checking off `[x]`.
2. **Strict Scope Discipline**: Implement only the files, components, and contracts specified in the task. Do NOT add unrequested abstractions or third-party packages without authorization.
3. **Pure Markdown Content**: All documentation and content files in `content/` must remain 100% free of raw HTML tags.
4. **No Arbitrary Checkout Modification**: Checkout handoff must route authoritatively to Shopify-hosted checkout preserving cart line properties.
5. **No AI Attribution**: Never commit with `Co-Authored-By` or AI attribution trailers.

---

## Phase 1: Project Scaffolding & Hydrogen Edge Foundation

### TASK-01: Hydrogen Storefront Initialization & Oxygen Edge Config
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `NFR-01`, `NFR-05`
- **Dependencies**: None
- **Target Files**:
  - `package.json`
  - `remix.config.js` / `vite.config.ts`
  - `server.ts`
  - `app/entry.server.tsx`
  - `app/root.tsx`
  - `.env.example`
- **Implementation Blueprint**:
  - Scaffold official `@shopify/hydrogen` application targeting the Oxygen edge worker runtime.
  - Configure Storefront API client credentials in `server.ts` using `createStorefrontClient` bound to `euzdfv-ur.myshopify.com`.
  - Establish environment variable contracts: `PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_API_TOKEN`, `PUBLIC_STOREFRONT_API_VERSION="2025-01"`.
  - Ensure zero private credentials leak to browser bundles.
- **Done when**: `npm run dev` starts the local Oxygen edge simulator on `http://localhost:3000` with sub-second HMR and 0 TypeScript compilation errors.
- **TEST Procedure**: Run `npm run typecheck && curl -I http://localhost:3000` and assert HTTP status 200 with Oxygen edge headers.

---

### TASK-02: Tailwind CSS v4 Architecture & Design System Tokens
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `DESIGN.md Section 2`, `NFR-02`
- **Dependencies**: `TASK-01`
- **Target Files**:
  - `app/styles/app.css`
  - `app/root.tsx`
- **Implementation Blueprint**:
  - Configure Tailwind CSS v4 with `@theme` block matching [DESIGN.md](file:///Users/ongki/Projects/revenleather.com/DESIGN.md):
    - Backgrounds: `--color-canvas: #FAF8F5`, `--color-surface: #FFFFFF`, `--color-surface-elevated: #F3EFEA`, `--color-surface-dark: #0C0D10`.
    - Accents: `--color-accent-cognac: #A35D2E`, `--color-accent-saddle: #C27E47`, `--color-accent-brass: #C5A059`.
    - Fonts: Cormorant Garamond (`serif`), Plus Jakarta Sans (`sans`), JetBrains Mono (`mono`).
  - Preload Google Fonts with `font-display: swap` in `app/root.tsx` `<head>`.
  - Set baseline body styles: `bg-canvas text-text-primary antialiased selection:bg-accent-cognac selection:text-white`.
- **Done when**: Page renders with Warm Chalk background, custom typography fonts active, and zero unstyled flash (FOUC).
- **TEST Procedure**: Inspect rendered DOM in browser; verify `getComputedStyle(document.body).backgroundColor` equals `rgb(250, 248, 245)`.

---

### TASK-03: GraphQL Codegen & Storefront API Schema Setup
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-11`
- **Constraints**: `PRD.md Section 8`, `NFR-06`
- **Dependencies**: `TASK-01`
- **Target Files**:
  - `codegen.ts`
  - `app/lib/fragments.ts`
  - `app/lib/type.ts`
- **Implementation Blueprint**:
  - Setup `@shopify/hydrogen-codegen` to generate TypeScript types directly from Shopify Storefront API schema.
  - Define reusable GraphQL fragments in `app/lib/fragments.ts`:
    - `PRODUCT_CARD_FRAGMENT`: id, title, handle, vendor, availableForSale, priceRange, compareAtPriceRange, featuredImage, images(first: 2), variants(first: 10), metafield(leather_spec).
    - `COLLECTION_ITEM_FRAGMENT`: id, title, handle, description, image.
    - `CART_FRAGMENT`: id, checkoutUrl, totalQuantity, cost, lines, attributes.
- **Done when**: Running `npm run codegen` generates `storefrontapi.generated.d.ts` without errors.
- **TEST Procedure**: Run `npm run codegen && npm run typecheck` and assert exit code 0.

---

## Phase 2: UI Primitives & Design System Layer

### TASK-04: Radix UI Accessible Primitives Implementation
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `NFR-03`, `DESIGN.md Section 7`
- **Dependencies**: `TASK-02`
- **Target Files**:
  - `app/components/ui/Button.tsx`
  - `app/components/ui/Dialog.tsx`
  - `app/components/ui/Drawer.tsx`
  - `app/components/ui/Accordion.tsx`
  - `app/components/ui/Slider.tsx`
  - `app/components/ui/Badge.tsx`
- **Implementation Blueprint**:
  - Wrap unstyled `@radix-ui/react-*` primitives into lightweight, fully accessible React components.
  - Enforce luxury styling tokens: 1px hairline borders (`border-border-subtle`), spring transitions, and focus rings (`focus-visible:ring-2 focus-visible:ring-accent-cognac`).
  - Implement full 7-state interaction matrix for all buttons and form inputs (Default, Hover, Active, Focus, Disabled, Loading, Error).
- **Done when**: All UI primitives export type-safe props and pass keyboard navigation tests (Tab traversal, Escape dismissal).
- **TEST Procedure**: Render test suite in Vitest asserting ARIA attribute existence (`aria-expanded`, `aria-controls`, `role="dialog"`).

---

### TASK-05: Typography, Price & Indonesian Currency Formatting
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `PRD.md Section 2.2`
- **Dependencies**: `TASK-02`
- **Target Files**:
  - `app/components/ui/Heading.tsx`
  - `app/components/ui/Text.tsx`
  - `app/components/ui/Price.tsx`
  - `app/lib/currency.ts`
- **Implementation Blueprint**:
  - Build `formatIDR(amount: number | string): string` using `Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })`.
  - Build `<Price />` component supporting dual prices: current price in bold tabular mono, compare-at price in strikethrough, and calculated discount percentage badge (`-23%`).
  - Build `<Heading />` component with semantic levels (`h1`, `h2`, `h3`, `display`) applying editorial serif styling.
- **Done when**: `formatIDR(510100)` renders `"Rp 510.100"` with no trailing zero decimals.
- **TEST Procedure**: Run unit test: assert `formatIDR(510100) === 'Rp 510.100'` and `formatIDR('15000') === 'Rp 15.000'`.

---

### TASK-06: Responsive Media Picture & WebP Image Component
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-15`
- **Constraints**: `NFR-02`, `DESIGN.md Section 5.2`
- **Dependencies**: `TASK-02`
- **Target Files**:
  - `app/components/ui/Image.tsx`
- **Implementation Blueprint**:
  - Wrap `@shopify/hydrogen` `<Image />` component with luxury aspect ratio presets (`3:4` for products, `16:9` for storytelling banners).
  - Enforce dynamic CDN image transformations: auto format `format=webp`, responsive `srcset` (360w, 640w, 800w, 1200w), and low-quality blur placeholder.
  - Implement luxury hover zoom utility (`scale-[1.03]` on group hover with `transition-transform duration-500 var(--ease-spring)`).
- **Done when**: Images render as responsive WebP with `loading="lazy"` (except above-the-fold hero with `loading="eager"`).
- **TEST Procedure**: Inspect rendered HTML tag in browser; verify `<img srcset="..." loading="lazy" />` outputs WebP URLs.

---

## Phase 3: Global Storefront Layout & Navigation

### TASK-07: Rotating Value Proposition Announcement Bar
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-04`
- **Constraints**: `NFR-03`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/layout/AnnouncementBar.tsx`
- **Implementation Blueprint**:
  - Render top bar with 3 rotating USP messages:
    1. *"Garansi Resmi 1 Tahun Kulit Sapi Asli"*
    2. *"100% Full Grain & Crazy Horse Genuine Leather"*
    3. *"Gratis Ongkir Seluruh Indonesia & Layanan Grafir Nama"*
  - Autoplay every 5000ms with smooth vertical slide transition.
  - Include pause on mouse hover and keyboard focus for accessibility compliance.
- **Done when**: Announcement bar automatically cycles through all 3 messages with smooth spring motion.
- **TEST Procedure**: Assert DOM contains `role="region"` and `aria-live="polite"` with all 3 messages alternating.

---

### TASK-08: Sticky Glassmorphic Header & Collection Mega-Menu
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`, `REQ-02`
- **Constraints**: `DESIGN.md Section 5.1`, `NFR-01`
- **Dependencies**: `TASK-04`, `TASK-05`
- **Target Files**:
  - `app/components/layout/Header.tsx`
  - `app/components/layout/MegaMenu.tsx`
- **Implementation Blueprint**:
  - Desktop layout: Centered or split brand logo, primary collection links (Handbag, Sling Bag, Dompet, Belt, Ransel, Aksesoris), search trigger, customer account icon, interactive cart counter badge.
  - Glassmorphic styling: `backdrop-blur-md bg-canvas/85 border-b border-subtle/50 transition-all duration-300`.
  - Mega-Menu dropdown: Activates on hover with 150ms intent delay, showcasing collection categories with featured product thumbnails.
  - Scroll listener: Elevates shadow (`shadow-sm`) when `window.scrollY > 20`.
- **Done when**: Header stays pinned on scroll, blurs background smoothly, and mega-menu displays 10 collections.
- **TEST Procedure**: Scroll page down in browser; verify class list dynamically toggles elevated styling.

---

### TASK-09: Mobile Navigation Drawer & Bottom Thumb Bar
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-03`
- **Constraints**: `DESIGN.md Section 5.1`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/layout/MobileDrawer.tsx`
  - `app/components/layout/BottomNav.tsx`
- **Implementation Blueprint**:
  - Slide-out mobile navigation drawer using Radix Dialog / Sheet from left viewport.
  - Accordion panels grouping the 10 collections with icon indicators.
  - Mobile bottom fixed navigation bar (Menu, Cari, Koleksi, Keranjang) positioned within optimal ergonomic thumb zones.
- **Done when**: Tapping hamburger opens drawer smoothly; tapping bottom bar navigates to respective views.
- **TEST Procedure**: Emulate mobile viewport (375px); verify bottom bar remains fixed and accessible.

---

### TASK-10: Luxury Heritage Footer & Indonesian Trust Badges
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `DESIGN.md Section 2.1`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/layout/Footer.tsx`
- **Implementation Blueprint**:
  - Dark luxury theme: `bg-surface-dark text-text-inverse`.
  - 4-column layout: Brand Story & Leather Philosophy, Navigasi Koleksi, Layanan Pelanggan (Garansi, Cek Resi, FAQ), Newsletter Signup with email validation.
  - Indonesian Courier Badges: JNE, SiCepat, J&T.
  - Indonesian Payment Badges: QRIS, BCA, Mandiri, BRI, BNI, Visa, Mastercard, GoPay, ShopeePay.
  - Copyright: `© 2026 Reven Leather. Hak Cipta Dilindungi.`
- **Done when**: Footer renders responsive 4-column desktop / accordion mobile layout with all badges.
- **TEST Procedure**: Verify footer HTML contains all 8 payment channels and 3 courier badges.

---

## Phase 4: Flagship Home Page (`/`) & Storytelling Engine

### TASK-11: Editorial Hero Banner & Metaobject Carousel
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-05`
- **Constraints**: `NFR-01`, `NFR-02`
- **Dependencies**: `TASK-03`, `TASK-06`
- **Target Files**:
  - `app/routes/_index.tsx`
  - `app/components/home/HeroBanner.tsx`
- **Implementation Blueprint**:
  - Server-side loader querying Shopify `hero_slide` Metaobjects via Storefront API.
  - Fallback to curated static editorial slides if metaobjects are unpopulated:
    - Headline: *"Mahakarya Kulit Sapi Asli Indonesia"*
    - Subtitle: *"Dibuat dengan tangan dari 100% kulit sapi pilihan berkarakter tangguh, bergaransi resmi 1 tahun."*
    - CTA: *"Jelajahi Koleksi"* (routes to `/collections/handbag-clutch`).
  - Smooth carousel transitions, autoplay with pause-on-hover, priority eager loading for slide 1.
- **Done when**: Hero renders with high-res WebP image, zero layout shift (CLS < 0.05), and responsive text.
- **TEST Procedure**: Run Lighthouse performance test on `/`; assert LCP image loads with high priority.

---

### TASK-12: Curated Collections 10-Tile Visual Showcase
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-06`
- **Constraints**: `DESIGN.md Section 4.1`
- **Dependencies**: `TASK-03`, `TASK-06`
- **Target Files**:
  - `app/components/home/CollectionsGrid.tsx`
- **Implementation Blueprint**:
  - Query all 10 collections from Shopify (`handbag-clutch`, `sling-bag`, `dompet-wallet`, `aksesoris-kulit`, `ikat-pinggang-belt`, `waist-bag`, `laptop-sleeve`, `backpack-tas-ransel`, `totebag`, `layanan-kustom`).
  - Render responsive bento grid (featured collections take 2-column span on desktop).
  - Hover zoom interaction with product count badges (`24 Produk`, `19 Produk`).
- **Done when**: All 10 collections display active photography, titles, and links to `/collections/:handle`.
- **TEST Procedure**: Verify 10 card links match active Shopify collection handles.

---

### TASK-13: The Story of Leather (Craftsmanship Comparator)
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-07`
- **Constraints**: `DESIGN.md Section 1`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/home/CraftsmanshipSection.tsx`
- **Implementation Blueprint**:
  - 3-card comparison section:
    1. **Crazy Horse Leather**: Karakteristik lilin alami, efek goresan vintage yang membentuk patina eksotis seiring waktu.
    2. **Nappa Leather**: Permukaan halus lembut, elastis, dan mewah untuk gaya formal eksekutif.
    3. **Full Grain Leather**: Lapisan kulit sapi terkuat dan teratas tanpa rekayasa, menampakkan guratan alami autentik.
  - Interactive texture magnification lens: hovering over the leather swatch zooms the authentic grain.
- **Done when**: Users can toggle between the 3 leather types and view detailed texture close-ups.
- **TEST Procedure**: Click each leather tab; verify active state updates and grain description changes.

---

### TASK-14: Bestseller Tabs Showcase with Instant Add-to-Cart
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-08`
- **Constraints**: `DESIGN.md Section 5.2`
- **Dependencies**: `TASK-03`, `TASK-05`, `TASK-06`
- **Target Files**:
  - `app/components/home/BestsellerTabs.tsx`
  - `app/components/product/ProductCard.tsx`
- **Implementation Blueprint**:
  - Tabbed interface: *Semua*, *Handbag & Clutch*, *Sling Bag*, *Dompet*, *Ikat Pinggang*.
  - Render ProductCard components with 3:4 aspect ratio, live color swatch pills, dual pricing, and Quick Add button.
  - Quick Add triggers optimistic drawer cart opening.
- **Done when**: Switching tabs filters products instantly; clicking quick-add adds item to cart.
- **TEST Procedure**: Click "Dompet" tab; verify rendered cards belong exclusively to wallet collection.

---

### TASK-15: "3-Second Confidence" Trust Bento Grid
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-09`
- **Constraints**: `DESIGN.md Section 5.6`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/home/TrustBento.tsx`
- **Implementation Blueprint**:
  - 4-tile asymmetric bento grid layout:
    - **Tile 1 (Large)**: *Garansi Resmi 1 Tahun*. Perlindungan penuh terhadap jahitan lepas, ritsleting macet, dan kerusakan gesper logam.
    - **Tile 2**: *100% Genuine Cowhide*. Garansi uang kembali 100% jika terbukti bukan kulit sapi asli.
    - **Tile 3**: *Layanan Grafir Nama Laser*. Personalisasi eksklusif permanen dengan mesin laser CNC presisi.
    - **Tile 4**: *Free Leather Care Box*. Setiap pembelian tas mendapatkan box eksklusif dan card holder/dompet STNK gratis.
- **Done when**: Bento grid renders responsively with hairline borders and luxury metallic icons.
- **TEST Procedure**: Verify all 4 trust tiles render on both mobile (single column) and desktop (bento layout).

---

### TASK-16: Customer Patina Journey & Verified Social Proof
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-10`
- **Constraints**: `DESIGN.md Section 1`
- **Dependencies**: `TASK-06`
- **Target Files**:
  - `app/components/home/PatinaShowcase.tsx`
- **Implementation Blueprint**:
  - Customer review carousel showing photos of Reven Leather products after 6, 12, and 24 months of daily use.
  - Interactive Before/After patina comparison slider.
  - Verified buyer quotes, ratings (5.0 stars), and product tag links.
- **Done when**: Patina showcase renders customer proof cards with smooth horizontal swipe on mobile.
- **TEST Procedure**: Test slider drag interaction; assert split image reflects new vs aged leather.

---

## Phase 5: Collection Listing & Multi-Attribute Filtering (`/collections/:handle`)

### TASK-17: Collection Route Server Loader & Hero Header
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-11`
- **Constraints**: `NFR-01`, `NFR-04`
- **Dependencies**: `TASK-03`
- **Target Files**:
  - `app/routes/collections.$handle.tsx`
  - `app/components/collection/CollectionHeader.tsx`
- **Implementation Blueprint**:
  - Route loader querying collection by handle using Storefront API GraphQL.
  - Extract curated `hero_description`, title, product count, and SEO meta.
  - Render luxury collection hero banner with punchy editorial description (from curated category data).
  - Return HTTP 404 with graceful recovery if handle does not exist.
- **Done when**: Visiting `/collections/handbag-clutch` displays correct title, hero description, and products.
- **TEST Procedure**: Fetch `/collections/handbag-clutch`; assert HTML contains curated hero description.

---

### TASK-18: Multi-Attribute Filter & Sort Toolbar
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-12`
- **Constraints**: `PRD.md Section 4.3`
- **Dependencies**: `TASK-04`, `TASK-17`
- **Target Files**:
  - `app/components/collection/FilterToolbar.tsx`
  - `app/components/collection/FilterDrawer.tsx`
- **Implementation Blueprint**:
  - Multi-attribute filter criteria:
    - Leather Type: `Crazy Horse`, `Nappa`, `Full Grain`, `Pull-Up`.
    - Color: `Black`, `Brown`, `Tan`, `Walnut Brown`.
    - Price Range: Dual slider (Min: Rp 15.000, Max: Rp 2.500.000).
    - Sort: *Terlaris*, *Harga Terendah*, *Harga Tertinggi*, *Terbaru*.
  - Synchronize filter selections with URL Search Params (`?color=Tan&sort=price-asc`).
  - Mobile: Filter sheet drawer with sticky "Terapkan Filter" button.
- **Done when**: Adjusting filters updates URL parameters and filters products without page refresh.
- **TEST Procedure**: Click filter "Tan"; verify URL becomes `?color=Tan` and product list updates.

---

### TASK-19: Responsive 3:4 Product Grid & Edge Prefetch Pagination
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-14`
- **Constraints**: `NFR-02`
- **Dependencies**: `TASK-14`, `TASK-17`
- **Target Files**:
  - `app/components/collection/ProductGrid.tsx`
- **Implementation Blueprint**:
  - 4 columns on desktop (`lg`), 3 columns on tablet (`md`), 2 columns on mobile (`sm`).
  - Cursor-based pagination using Hydrogen's `<Pagination />` component.
  - Prefetch next page edge on hover over "Muat Lebih Banyak" button.
  - Maintain user scroll position upon appending newly loaded products.
- **Done when**: Grid renders all products with consistent 3:4 card ratios and smooth infinite loading.
- **TEST Procedure**: Click "Muat Lebih Banyak"; verify additional product cards append without jumping scroll.

---

### TASK-20: Zero-State Filter Recovery Experience
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-13`
- **Constraints**: `PRD.md Section 7`
- **Dependencies**: `TASK-18`
- **Target Files**:
  - `app/components/collection/EmptyFilterState.tsx`
- **Implementation Blueprint**:
  - Rendered when active filter combination yields 0 matching products.
  - Message: *"Tidak ada produk yang cocok dengan filter yang dipilih."*
  - Single-click action button: *"Reset Semua Filter"*.
  - Quick-browse chips for popular categories (Clutch, Sling Bag, Dompet).
- **Done when**: Filter combination resulting in 0 items shows the recovery card and reset action.
- **TEST Procedure**: Apply impossible filter; assert empty state renders and clicking reset restores all products.

---

## Phase 6: Product Detail Page (PDP) & Custom Engraving (`/products/:handle`)

### TASK-21: Multi-Angle Media Gallery & Zoomable Viewport
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-15`, `REQ-16`
- **Constraints**: `NFR-02`, `DESIGN.md Section 5.3`
- **Dependencies**: `TASK-06`
- **Target Files**:
  - `app/routes/products.$handle.tsx`
  - `app/components/product/ProductGallery.tsx`
- **Implementation Blueprint**:
  - Desktop: Vertical thumbnail strip (left) + sticky main viewport (right) with click-to-zoom modal lightbox.
  - Mobile: Full-bleed horizontal swipeable carousel with position pill indicators.
  - Variant Image Linking: Selecting a color variant automatically scrolls to and highlights that variant's primary image.
- **Done when**: Selecting "Tan" instantly displays the Tan product photos; mobile swipe operates at 60fps.
- **TEST Procedure**: Click "Brown" swatch; assert active gallery image updates to Brown variant image.

---

### TASK-22: Tactile Variant Selector & Real-Time Stock Status
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-17`, `REQ-18`
- **Constraints**: `DESIGN.md Section 5.3`
- **Dependencies**: `TASK-04`, `TASK-05`
- **Target Files**:
  - `app/components/product/VariantSelector.tsx`
- **Implementation Blueprint**:
  - Tactile color swatch buttons with thumbnail circles and double-ring active borders.
  - Live stock urgency indicator:
    - In Stock: `● Tersedia (Siap Kirim)` (green).
    - Low Stock: `● Sisa 2 unit lagi` (warning amber).
    - Sold Out: `○ Stok Habis` (disabled with strikethrough line).
  - Dimension and weight display: `Dimensi: 23 x 14 x 4 cm | Berat: 350g`.
- **Done when**: Changing swatches updates active price, SKU, dimension specs, and inventory status.
- **TEST Procedure**: Select out-of-stock variant (if any); verify Add-to-Cart button disables with label "Stok Habis".

---

### TASK-23: Live Laser Name Engraving Customizer (Grafir Nama)
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-19`, `REQ-20`
- **Constraints**: `PRD.md Section 4.4`, `DESIGN.md Section 5.4`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/product/LaserEngravingCustomizer.tsx`
- **Implementation Blueprint**:
  - Checkbox toggle: *"Tambahkan Grafir Nama Laser (+Rp 15.000)"*.
  - When enabled: reveals clean text input field.
  - Validation: Alphanumeric and spaces only, max 15 characters, auto-uppercasing.
  - Real-time debossed preview on a mock leather patch surface.
  - State injected into Cart form line item custom attributes: `_grafir_nama: text`.
- **Done when**: Typing "ONGKHI" renders live text on leather badge and attaches to cart submission.
- **TEST Procedure**: Submit product with engraving; inspect Cart line payload to verify `_grafir_nama` attribute.

---

### TASK-24: Specifications, Dimensions & Care Accordion Tabs
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `PRD.md Section 4.4`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/product/ProductAccordions.tsx`
- **Implementation Blueprint**:
  - 4 collapsible accordion panels using Radix Accordion:
    1. **Detail & Spesifikasi Bahan**: 100% Kulit Sapi Asli (Full Grain/Crazy Horse), jenis furing kain suede lembut, ritsleting logam anti-karat.
    2. **Kompartemen & Kapasitas**: Jumlah slot kartu, slot uang tunai, kompartemen HP, ruang rahasia beresleting.
    3. **Paket Free Gift & Unboxing**: Box kemasan premium, Free Gift dompet kartu/dompet STNK kulit asli, kartu garansi resmi.
    4. **Ketentuan Garansi 1 Tahun**: Cakupan garansi perbaikan jahitan, resleting, dan aksesoris logam.
- **Done when**: Accordion tabs expand/collapse with smooth spring animation and accessible ARIA attributes.
- **TEST Procedure**: Click accordion header; verify content expands and `aria-expanded="true"` is set.

---

### TASK-25: Sticky Mobile Add-to-Cart Floating Bar
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-21`
- **Constraints**: `DESIGN.md Section 4.1`
- **Dependencies**: `TASK-04`, `TASK-05`
- **Target Files**:
  - `app/components/product/StickyMobileBuyBar.tsx`
- **Implementation Blueprint**:
  - IntersectionObserver detecting when primary buy box scrolls out of mobile viewport.
  - Slides up from bottom edge (`translate-y-0 duration-300 var(--ease-spring)`).
  - Displays mini product thumbnail, selected variant title, price, and instant "Beli Sekarang" CTA.
- **Done when**: Scrolling past main button triggers sticky bar; clicking adds item to cart.
- **TEST Procedure**: Scroll PDP down on mobile viewport (375px); verify floating bar appears at bottom.

---

### TASK-26: In-Place Objection-Snapping Reassurance Badges
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-09`
- **Constraints**: `DESIGN.md Section 5.6`
- **Dependencies**: `TASK-04`
- **Target Files**:
  - `app/components/product/ObjectionBadges.tsx`
- **Implementation Blueprint**:
  - Strategic micro-badges placed adjacent to decision triggers:
    - Below price: `🛡️ 100% Kulit Sapi Asli • Garansi Uang Kembali 100%`
    - Below CTA: `⭐ Garansi Resmi 1 Tahun: Jahitan, Ritsleting & Hardware Logam`
    - Below shipping info: `🚚 Pengiriman Cepat 1x24 Jam • Gratis Asuransi Pengiriman`
- **Done when**: Badges render in subtle hairline frames without creating visual noise.
- **TEST Procedure**: Verify badges render adjacent to buy box and meet WCAG contrast ratio (>= 4.5:1).

---

## Phase 7: Drawer Cart & Authoritative Checkout Handoff

### TASK-27: Slide-Over Drawer Cart with Optimistic State
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-22`
- **Constraints**: `NFR-01`, `PRD.md Section 4.5`
- **Dependencies**: `TASK-03`, `TASK-04`
- **Target Files**:
  - `app/components/cart/CartDrawer.tsx`
  - `app/components/cart/CartLineItem.tsx`
- **Implementation Blueprint**:
  - Slide-out drawer using Radix Dialog from right viewport.
  - Utilize Hydrogen's `useOptimisticCart` for instant visual updates on quantity change and removal.
  - Line item display: 3:4 thumbnail, product title, variant color, laser engraving name property (`_grafir_nama`), quantity stepper, remove button.
  - Real-time subtotal calculation in IDR.
- **Done when**: Adding product opens drawer immediately; quantity adjustments update subtotal without lag.
- **TEST Procedure**: Click quantity increment (+); verify optimistic update fires before network response.

---

### TASK-28: Dynamic Free Gift & Free Shipping Milestone Bar
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-23`
- **Constraints**: `PRD.md Section 4.5`, `DESIGN.md Section 5.5`
- **Dependencies**: `TASK-27`
- **Target Files**:
  - `app/components/cart/CartMilestoneBar.tsx`
- **Implementation Blueprint**:
  - Milestone thresholds:
    - Tier 1 (Rp 500.000): Free Leather Card Holder / Dompet STNK.
    - Tier 2 (Rp 750.000): Gratis Ongkir Seluruh Indonesia.
  - Calculates remaining spend: `threshold - subtotal`.
  - Animated progress bar with confetti burst upon reaching 100% completion.
- **Done when**: Cart with Rp 300.000 displays *"Belanja Rp 200.000 lagi untuk mendapatkan FREE GIFT"*; 100% unlocks gift badge.
- **TEST Procedure**: Add product of Rp 510.100; verify milestone bar shows 100% unlocked for Free Gift.

---

### TASK-29: Order Notes & Gift Packaging Attribute Field
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-22`
- **Constraints**: `PRD.md Section 9`
- **Dependencies**: `TASK-27`
- **Target Files**:
  - `app/components/cart/OrderNotes.tsx`
- **Implementation Blueprint**:
  - Expandable textarea: *"Tambahkan Catatan Pesanan / Ucapan Kado"*.
  - Debounced mutation updating cart notes (`cartNoteUpdate`).
  - Saved directly to Shopify Order notes for warehouse fulfillment team.
- **Done when**: Customer can write gift message and observe auto-saved indicator.
- **TEST Procedure**: Enter test note; verify GraphQL `cartNoteUpdate` mutation sends content to Shopify.

---

### TASK-30: Authoritative 1-Click Shopify Checkout Handoff
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-24`
- **Constraints**: `PRD.md Section 3.2 (NG-02)`
- **Dependencies**: `TASK-27`
- **Target Files**:
  - `app/components/cart/CheckoutButton.tsx`
- **Implementation Blueprint**:
  - Primary button: *"Lanjut ke Checkout Aman →"*.
  - Redirects browser directly to `cart.checkoutUrl` generated by Shopify Storefront API.
  - Preserves UTM marketing parameters and custom line item attributes (`_grafir_nama`).
  - Displays security reassure icons below CTA: QRIS, BCA, Mandiri, BRI, BNI, Visa, Mastercard, COD.
- **Done when**: Clicking checkout navigates to Shopify checkout URL with all cart lines and attributes intact.
- **TEST Procedure**: Click checkout button; verify destination URL domain is `euzdfv-ur.myshopify.com` or `checkout.revenleather.com`.

---

### TASK-31: Empty Cart Recovery Surface with Curated Quick-Adds
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-25`
- **Constraints**: `PRD.md Section 7`
- **Dependencies**: `TASK-27`
- **Target Files**:
  - `app/components/cart/EmptyCartRecovery.tsx`
- **Implementation Blueprint**:
  - Rendered when `cart.totalQuantity === 0`.
  - Warm leather icon + *"Keranjang Anda masih kosong"*.
  - 3 curated bestselling accessory quick-add cards (Reven Saka Card Holder, Reven Batara ID Card, Reven Premium Leather Balm).
  - Single-click Add-to-Cart from within the empty state.
- **Done when**: Empty cart presents 3 product quick-adds; clicking quick-add fills cart immediately.
- **TEST Procedure**: Open empty cart drawer; click quick-add on Card Holder; assert item enters cart.

---

## Phase 8: Predictive Search & Customer Account Integration

### TASK-32: Predictive Autocomplete Search Modal (`⌘K`)
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-26`
- **Constraints**: `NFR-01`, `NFR-03`
- **Dependencies**: `TASK-03`, `TASK-04`
- **Target Files**:
  - `app/components/search/SearchModal.tsx`
- **Implementation Blueprint**:
  - Global modal dialog triggered by `⌘K`, `Ctrl+K`, or header search icon.
  - 150ms debounced predictive query querying products and collections simultaneously.
  - Instant dropdown results displaying 3:4 thumbnail, product title, category tag, and price.
- **Done when**: Pressing `⌘K` opens search; typing "clutch" returns matching products with prices.
- **TEST Procedure**: Press `⌘K` in browser; type "bima"; assert `Reven Bima Sling Bag` appears in results.

---

### TASK-33: Zero-Result Search Recovery Experience
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-26`
- **Constraints**: `PRD.md Section 7`
- **Dependencies**: `TASK-32`
- **Target Files**:
  - `app/components/search/ZeroSearchResult.tsx`
- **Implementation Blueprint**:
  - Rendered when query yields 0 results.
  - Message: *"Tidak ditemukan hasil untuk '{query}'"*.
  - Trending search suggestion pills: *Clutch Pria*, *Tas Laptop Kulit*, *Dompet Bifold*, *Ikat Pinggang*.
  - Direct WhatsApp CS assistance link for custom inquiries.
- **Done when**: Invalid query displays helpful trending suggestions and quick recovery links.
- **TEST Procedure**: Search for "xyzrandomnonexistent"; verify recovery chips appear and are clickable.

---

### TASK-34: Shopify Customer Account API Passwordless Auth
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `PRD.md Section 6.2`, `NFR-05`
- **Dependencies**: `TASK-01`
- **Target Files**:
  - `app/routes/account.$.tsx`
  - `app/components/account/AccountDashboard.tsx`
- **Implementation Blueprint**:
  - Implement Shopify Customer Account API integration with passwordless Magic Link / Passkey authentication.
  - Order history tracking view showing order status, tracking number, and items purchased.
  - Saved customer address book management.
- **Done when**: Customer can log in via email magic link and view past orders.
- **TEST Procedure**: Test account route; verify redirect to Shopify Customer Account OAuth handoff.

---

## Phase 9: SEO, Analytics, Performance Audits & Oxygen Deployment

### TASK-35: Schema.org Structured Data & OpenGraph Social Engine
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `NFR-04`
- **Dependencies**: `TASK-11`, `TASK-17`, `TASK-21`
- **Target Files**:
  - `app/components/seo/StructuredData.tsx`
  - `app/lib/seo.ts`
- **Implementation Blueprint**:
  - Generate JSON-LD schemas:
    - Organization: Reven Leather, official logo, social links, contact info.
    - Product: name, description, brand, sku, offers (price, currency IDR, inStock), image gallery.
    - BreadcrumbList: Home ➔ Collection ➔ Product.
  - OpenGraph & Twitter Card tags: Dynamic title (`[Name] - Reven Leather`), description, and high-res share images.
  - Enforce pure hyphen `-` separators in all titles (never pipe `|`).
- **Done when**: Google Rich Results Test validates Product and Breadcrumb schemas without errors.
- **TEST Procedure**: Run structured data validator on `/products/adam-clutch-bag`; assert 0 errors and 0 warnings.

---

### TASK-36: Shopify Web Pixels & Server-Side Analytics Engine
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `PRD.md Section 6.3`, `NFR-05`
- **Dependencies**: `TASK-01`
- **Target Files**:
  - `app/lib/analytics.ts`
- **Implementation Blueprint**:
  - Integrate Shopify Web Pixels API for consent-aware client event tracking (`page_view`, `product_viewed`, `collection_viewed`, `cart_updated`).
  - Configure server-side forwarding for Google Analytics 4 (GA4) and Meta Pixel (Conversions API).
  - Ensure zero blocking scripts on the main thread.
- **Done when**: Analytics events fire seamlessly with user consent preserved and zero TBT degradation.
- **TEST Procedure**: Inspect network tab on product view; verify pixel beacon sends without blocking render.

---

### TASK-37: End-to-End Lighthouse Audit & Oxygen Edge Deployment
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-01`
- **Constraints**: `NFR-01`, `NFR-02`, `NFR-03`, `NFR-04`
- **Dependencies**: All prior tasks (`TASK-01` through `TASK-36`)
- **Target Files**:
  - `package.json`
  - `.github/workflows/oxygen-deployment-1000180487.yml`
- **Implementation Blueprint**:
  - Execute automated Lighthouse CI audit targeting:
    - Performance: >= 95
    - Accessibility: 100
    - Best Practices: 100
    - SEO: 100
  - Verify edge cache headers: `Cache-Control: public, max-age=60, s-maxage=3600, stale-while-revalidate=86400`.
  - Deploy storefront to Shopify Oxygen edge environment linked to `revenleather.com`.
- **Done when**: Production build compiles, passes all audits, and deploys to Oxygen with sub-250ms edge TTFB.
- **TEST Procedure**: Run `npm run build` and assert clean Oxygen bundle and successful deployment.

---

## Phase 10: Technical SEO Engine & Search Discoverability

### TASK-38: Dynamic XML Sitemap Route (`/sitemap.xml`)
- **Status**: `[x] Completed`
- **Target Files**: `app/routes/sitemap[.]xml.tsx`
- **Implementation Blueprint**:
  - Dynamically query all 80 products, 10 collections, and 20 articles from Storefront API.
  - Render compliant XML `<urlset>` with priority weighting and dynamic `<lastmod>` timestamps.
  - Edge cache sitemap with 24-hour TTL (`stale-while-revalidate`).
- **Done when**: Visiting `/sitemap.xml` returns well-formed XML with all storefront URLs.
- **TEST Procedure**: `curl -s http://localhost:3002/sitemap.xml | grep -c "<loc>"` returns >110 URLs.

---

### TASK-39: Crawler Directives (`/robots.txt`) & Canonical URL Infrastructure
- **Status**: `[x] Completed`
- **Target Files**: `app/routes/robots[.]txt.tsx`, `app/lib/seo.ts`
- **Implementation Blueprint**:
  - Generate compliant robots.txt referencing the dynamic sitemap URL.
  - Implement self-referential `<link rel="canonical">` across all routes.
  - Enforce strict `Title - Reven Leather` convention (hyphen exclusively, zero pipes).
- **Done when**: All pages output valid canonical links and robots.txt serves cleanly.
- **TEST Procedure**: Verify `curl -s http://localhost:3002/robots.txt` points to `https://revenleather.com/sitemap.xml`.

---

### TASK-40: Comprehensive JSON-LD Structured Data Suite
- **Status**: `[x] Completed`
- **Target Files**: `app/components/seo/StructuredData.tsx`, `app/routes/*.tsx`
- **Implementation Blueprint**:
  - Implement schema generators for `Product`, `CollectionPage`, `Article`, `Organization`, `WebSite`, and `BreadcrumbList`.
  - Prioritize Shopify native SEO titles and descriptions when provided.
- **Done when**: Rich snippet testing validates all schemas with zero errors.
- **TEST Procedure**: Verify schema JSON-LD scripts render on Product and Article routes.

---

## Phase 11: Editorial Journal & Medium-Grade Reading Suite

### TASK-41: 20-Article Craftsmanship Editorial Journal Publishing
- **Status**: `[x] Completed`
- **Target Files**: `content/articles/*.md`, Shopify Blog Admin (`/blogs/jurnal`)
- **Implementation Blueprint**:
  - Author and sync 20 high-value educational kriya leather articles.
  - Structure each article with frontmatter, headings, excerpts, and tags.
- **Done when**: All 20 articles are queryable and readable at `/blogs/jurnal/:articleHandle`.
- **TEST Procedure**: Query `/blogs/jurnal` and verify 20 articles list properly.

---

### TASK-42: Medium-Style Reading Ergonomics & Progress Indicator
- **Status**: `[x] Completed`
- **Target Files**: `app/routes/blogs.$blogHandle.$articleHandle.tsx`
- **Implementation Blueprint**:
  - Set article measure to `max-w-[700px]` (65–75 CPL) for optimal reading comfort.
  - Implement fixed 2.5px top reading progress bar (`h-[2.5px] bg-[#8F4820]`).
  - Calculate dynamic reading time based on article word count (`Math.ceil(words / 200)`).
- **Done when**: Reading progress tracks smoothly on scroll and reading duration is dynamic.
- **TEST Procedure**: Verify progress bar element has `role="progressbar"` and updates on scroll.

---

### TASK-43: Interactive Reactions & Indonesian Social Share Suite
- **Status**: `[x] Completed`
- **Target Files**: `app/routes/blogs.$blogHandle.$articleHandle.tsx`
- **Implementation Blueprint**:
  - Implement Claps/Love appreciation button with count persisted in `localStorage`.
  - Build top and bottom action bars with WhatsApp direct share, X (Twitter) intent, Salin Tautan (with "Tersalin!" badge), and Native Share.
- **Done when**: User can react, copy link, and share directly to WhatsApp or X from top or bottom of article.
- **TEST Procedure**: Click Apresiasi; verify counter increments and persists on page reload.

---

### TASK-44: Authentic Indonesian Artisan Identity & Atelier Attribution
- **Status**: `[x] Completed`
- **Target Files**: `app/routes/blogs.$blogHandle.$articleHandle.tsx`, `public/images/artisan-portrait.jpg`
- **Implementation Blueprint**:
  - Replace generic letter placeholder with authentic photography of Indonesian leather craftsman from Bululawang, Malang.
  - Wire author row and bio box with atelier narrative and artisan attribution.
- **Done when**: Real artisan portrait renders cleanly on desktop and mobile without layout shift.
- **TEST Procedure**: Verify image loads with `200 OK` and renders with crisp natural lighting.

---

## Phase 12: PDP Mobile Ergonomics, Edge-to-Edge Media & State Resilience

### TASK-45: Edge-to-Edge Full Width Mobile Gallery with Frameless Active Underline Slider
- **Status**: `[x] Completed`
- **Target Files**: `app/components/product/ProductGallery.tsx`, `app/routes/products.$handle.tsx`
- **Implementation Blueprint**:
  - Make primary mobile image full bleed (`-mx-4 sm:mx-0`) without card borders.
  - Replace bulky pill badges with a frameless mini-thumbnail slider featuring a subtle active underline indicator.
  - Disable disruptive tap-to-zoom on mobile for smooth scrolling.
- **Done when**: Mobile gallery scrolls smoothly edge-to-edge with clean thumbnail sync.
- **TEST Procedure**: View on mobile viewport (375px); verify full width image and frameless slider.

---

### TASK-46: Client-Side Route Navigation State Reset & Scroll-to-Top
- **Status**: `[x] Completed`
- **Commit**: `e0f69d3`
- **Target Files**: `app/routes/products.$handle.tsx`
- **Root Cause**: React Router reuses `products.$handle` component on client-side navigation — `useState` initializers only run on mount. When `loaderData` changes to a new product, `selectedVariant` still holds the **previous product's variant**, so `merchandiseId` sent to `cart.addLines` is wrong. Additionally, `ScrollRestoration` doesn't reset scroll when the route pattern stays the same.
- **Implementation Blueprint**:
  - Add `useEffect([product.id])` that resets: `selectedVariant`, `quantity`, `activeImageIndex`, `isGalleryExpanded`, `engravingEnabled`, `engravedName`, `showAddedFeedback`.
  - Add `window.scrollTo(0, 0)` in the same effect to ensure page starts from top.
- **Done when**: Navigating Product A → Product B resets all state AND scrolls to top.
- **TEST Procedure**: Navigate via related product `<Link>` → verify buy box shows Product B variant and page is at top.

---

### TASK-47: StickyMobileBuyBar Activation with IntersectionObserver
- **Status**: `[x] Completed`
- **Commit**: `e0f69d3`
- **Primary Requirement**: `REQ-21`
- **Target Files**: `app/routes/products.$handle.tsx`, `app/components/product/StickyMobileBuyBar.tsx`
- **Root Cause**: `StickyMobileBuyBar` component existed in codebase but was never rendered in the product page route.
- **Implementation Blueprint**:
  - Add `buyBoxRef` to the primary buy box container.
  - Add `IntersectionObserver` with `threshold: 0` that toggles `showStickyBar` state.
  - Render `<StickyMobileBuyBar>` at the bottom of the product page with `isVisible={showStickyBar}`.
- **Done when**: Scrolling past the buy box on mobile reveals the sticky bottom bar; scrolling back hides it.
- **TEST Procedure**: Mobile viewport (375px) → scroll past "Tambahkan ke Keranjang" → verify floating bar appears at bottom.

---

### TASK-48: EmptyCartRecovery Quick-Add with Real Shopify Variant IDs
- **Status**: `[x] Completed`
- **Commit**: `e0f69d3`
- **Primary Requirement**: `REQ-25`
- **Target Files**: `app/components/cart/EmptyCartRecovery.tsx`
- **Root Cause**: Curated accessories had placeholder/fake variant GIDs and incorrect prices that didn't match any real Shopify product.
- **Implementation Blueprint**:
  - Query Storefront API for actual variant IDs of 3 curated products:
    - Reven Saka Card Holder: `gid://shopify/ProductVariant/47810912616502` (Rp 170.100)
    - Reven Batara ID Card Holder: `gid://shopify/ProductVariant/47810898722870` (Rp 190.100)
    - Reven Premium Leather Balm Care: `gid://shopify/ProductVariant/47810914648118` (Rp 140.100)
  - Add `variantId` field to `QuickAddItem` interface and pass to `onQuickAdd`.
  - Update product titles and handles to match Shopify catalog.
- **Done when**: Clicking "Tambah" on an empty cart item adds the correct product to cart.
- **TEST Procedure**: Open empty cart drawer → click "Tambah" on Saka Card Holder → verify cart shows correct product and price.

---

### TASK-49: CartDrawer handleQuickAdd Real Variant ID
- **Status**: `[x] Completed`
- **Commit**: `e0f69d3`
- **Primary Requirement**: `REQ-25`
- **Target Files**: `app/components/cart/CartDrawer.tsx`
- **Root Cause**: `handleQuickAdd` used `lines[0]?.merchandise?.id` (stale first cart line) or hardcoded fake ID instead of item's actual variant.
- **Implementation Blueprint**:
  - Accept `variantId` from the `QuickAddItem` object passed by `EmptyCartRecovery`.
  - Use `item.variantId` directly as `merchandiseId` in the `LinesAdd` form submission.
- **Done when**: Quick-add from empty cart creates a correct cart line with the product's real variant.
- **TEST Procedure**: Empty cart → click Tambah → verify cart line matches the clicked accessory.

---

### TASK-50: Google PageSpeed Insights & Core Web Vitals Optimization
- **Status**: `[x] Completed`
- **Primary Requirement**: `NFR-01`, `NFR-02`
- **Target Files**:
  - `app/root.tsx`
  - `app/lib/images.ts`
  - `app/components/product/ProductCard.tsx`
  - `app/components/home/HeroBanner.tsx`
  - `app/components/home/PatinaShowcase.tsx`
  - `app/components/home/ScrollingHeroImages.tsx`
  - `app/components/home/BestsellerTabs.tsx`
  - `app/components/home/JournalSection.tsx`
  - `app/components/layout/Header.tsx`
  - `app/components/layout/Footer.tsx`
  - `.gitignore`
- **Root Causes**:
  - Google Fonts stylesheet blocked page rendering by 750–1,470 ms due to synchronous blocking `<link rel="stylesheet">` with 18 font weights.
  - Video in `PatinaShowcase` loaded 1.86 MB MP4 unconditionally on initial page load.
  - ProductCard, JournalSection, and HeroBanner thumbnails loaded raw unresized 1200x1200px Shopify CDN JPEGs (~270 KB each).
  - Off-screen images in `ScrollingHeroImages` and `BestsellerTabs` were set to `loading="eager"`.
  - Local leather assets were ~320 KB each.
  - Header/Footer logos were 895x1161 (64 KB).
- **Implementation Blueprint**:
  - Streamline Google Fonts to 7 essential weights; preconnect to `fonts.googleapis.com` & `fonts.gstatic.com`; use non-render-blocking preload + inline script injection with `<noscript>` fallback.
  - Add `<link rel="preload" as="image" href="/videos/reven-hero-bg-poster.webp" type="image/webp" fetchpriority="high">` in `<head>` for instant LCP discovery.
  - Add `IntersectionObserver` with 300px `rootMargin` + `preload="none"` to defer the 1.86 MB patina video in `PatinaShowcase.tsx`.
  - Create `app/lib/images.ts` with `getOptimizedShopifyImage` injecting responsive `&width=500&format=webp` parameters.
  - Set below-the-fold images to `loading="lazy"` with explicit `width` and `height`.
  - Compress local leather textures to 1440px WebP (51–84 KB) and logos to 240x312 (8 KB).
  - Hardened `.gitignore` to strictly exclude `.env`, `*.env`, `.env.*`.
- **Done when**: `pnpm run typecheck` and `pnpm run build` pass with 0 errors, `.env` is confirmed untracked, and all PageSpeed Insights issues are addressed.
- **TEST Procedure**: Run `pnpm run typecheck && pnpm run build`, inspect SSR `<head>` HTML for non-blocking fonts and LCP preload, verify image CDN parameters and file sizes.

---

### TASK-51: Single-Line Breadcrumb Redesign with Home Icon
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-26`, `DESIGN.md Section 5.1`
- **Target Files**:
  - `app/routes/products.$handle.tsx`
  - `app/components/collection/CollectionHeader.tsx`
  - `app/routes/collections._index.tsx`
  - `app/routes/blogs.$blogHandle.$articleHandle.tsx`
  - `app/routes/blogs.$blogHandle._index.tsx`
  - `app/routes/pages.$handle.tsx`
  - `app/routes/cart.tsx`
- **Root Cause**:
  - Text "Beranda" (52px) combined with multiple chevrons, category links, and lengthy product/article titles (e.g., "Reven Torino Reversible Leather Belt") forced flex items to wrap onto a 2nd line on mobile screens (<= 390px).
- **Implementation Blueprint**:
  - Replaced text "Beranda" with crisp Lucide `Home` icon (`w-3.5 h-3.5 stroke-[1.75]`), equipped with `aria-label="Beranda"`, `title="Beranda"`, and warm cognac hover tone (`hover:text-[#8F4820]`).
  - Enforced strict 1-line layout across all viewports using `whitespace-nowrap overflow-hidden`.
  - Applied `shrink-0` to Home icon, Chevrons (`text-[#C29B4A]/80`, `strokeWidth={1.75}`), and intermediate links.
  - Intermediate category links protected with responsive cap: `max-w-[110px] sm:max-w-[200px] md:max-w-none truncate shrink-0`.
  - Active item styled with `truncate min-w-0 flex-1 text-[#1A1614] font-medium` for flawless graceful truncation with trailing ellipsis `...`.
- **Done when**: All breadcrumbs render strictly on a single row without wrapping on any viewport size, replacing "Beranda" with the Home icon.
- **TEST Procedure**:
  - Verified on mobile viewports via SSR HTML curl and client rendering.
  - Confirmed `pnpm run typecheck` and `pnpm run build` pass with 0 errors.

---

### TASK-52: Google Site Verification & Advanced Search Engine Directives
- **Status**: `[x] Completed`
- **Primary Requirement**: `REQ-17`, `Technical SEO`
- **Target Files**:
  - `app/root.tsx`
  - `app/routes/_index.tsx`
  - `app/routes/sitemap[.]xml.tsx`
- **Root Cause / Requirement**:
  - Google Search Console domain ownership verification requires `<meta name="google-site-verification" content="goxiTorTMqkyDYNupzpBKq-3x5kLOV4m4DCHO9rTH2A" />` in the `<head>` section of the site's initial SSR HTML.
  - Need to reinforce indexing directives for Googlebot (`max-snippet:-1, max-image-preview:large, max-video-preview:-1`) to unlock rich snippets.
  - Clean XML sitemap formatting preventing empty rows when `lastmod` is absent.
- **Implementation Blueprint**:
  - Injected `google-site-verification` directly into `<head>` in `app/root.tsx` before `<Meta />` and `<Links />`, guaranteeing 100% presence in SSR output across all domain routes.
  - Added enriched `robots` and `googlebot` meta tags in `app/routes/_index.tsx` to authorize Google rich search results.
  - Refactored sitemap url generation in `app/routes/sitemap[.]xml.tsx` using filtered lines array to ensure strict and clean XML syntax without empty lines.
- **Done when**: `npm run typecheck` and `npm run build` pass with 0 errors, verification tag verified in production SSR bundle.
- **TEST Procedure**:
  - Verified string in `dist/server/index.js` production build bundle.
  - Verified XML output structure via Node test runner.
  - Confirmed `npm run typecheck` and `npm run build` pass with 0 errors.

---

### TASK-53: Country-Locked Shopify Markets & Consent-Gated Ad Signals
- **Status**: `[x] Deployed to production (2026-11-09, commit 431fcc6)`
- **Primary Requirement**: `REQ-33`, `REQ-34`, `REQ-35`, `REQ-36`, `REQ-37`
- **Target Files**:
  - `app/lib/i18n.ts`, `server.ts`, `app/components/layout/CountrySelector.tsx`
  - `app/lib/analytics.ts`, `app/components/AdSignals.tsx`, `app/root.tsx`, `app/entry.server.tsx`
  - removed: `app/routes/api.country.ts`, `app/lib/market-suggestion.server.ts`, `app/components/layout/MarketSuggestionBanner.tsx`, `app/lib/pricing.ts`
- **Root Cause / Requirement**:
  - Buyers could pick any country, including ones without a Shopify market (DE, JP, FR): Shopify silently priced them as US, and an Indonesian buyer could shop `revenleather.com` in USD.
  - `app/lib/pricing.ts` overrode Indonesia prices with a hardcoded copy of the Shopify price list "Indonesia Local Pricing" (IDR, 209 fixed prices). That price list is detached from every catalog (Admin API 2026-11-09: `catalog: null`, `market(asia).priceList: null`), so Shopify charges USD × FX instead (e.g. Abimana Mini Pouch shown Rp 360.100, charged Rp 1.051.000). Order #1001 (2026-10-02) was charged the price-list price, so the detachment happened after that.
  - `window.fbq` was never loaded on the storefront, so ViewContent/AddToCart never reached Meta; no Google tag existed; only `_fbp`/`_fbc` reached the cart.
- **Implementation Blueprint**:
  - Market = Oxygen geo country mapped to the Shopify Markets list (`SHOPIFY_MARKETS`), with a root-loader drift warning when Shopify resolves differently.
  - Server-side 302 between `.com` and `.id` for humans; crawlers keep the domain default.
  - Header/footer show a read-only market badge plus an English ↔ Arabic link.
  - Prices come only from Shopify Markets (`@inContext`).
  - Ad events subscribe to the Hydrogen analytics bus and load only after Customer Privacy marketing consent; `withPrivacyBanner: true`.
- **Done when**: `pnpm run typecheck`, `pnpm test`, and `pnpm run build` pass; the browser shows locked market badges and gated pixels; after deploy, Meta Test Events and Google Tag Assistant show storefront events and checkout events without duplicates.
- **Admin prerequisites (manual)**:
  - Tracking IDs come from the installed apps (checkout `webPixelConfigurations`, 2026-11-09) and are code defaults in `app/root.tsx`: Meta pixel `1568437321304661`; Google tags `GT-MBGGB72P`, `AW-18289394255` with the app's own conversion labels. Oxygen env vars only override them.
  - Settings → Customer privacy → Cookie banner: enable the regions that require consent.
  - Point of Sale channel uninstalled by the owner (2026-11-09).
  - Keep the Shopify Markets list in sync with `SHOPIFY_MARKETS` in `app/lib/i18n.ts` (matches Admin `markets` exactly as of 2026-11-09).
  - Done in Admin 2026-11-09 (see PRICING.md): markets renamed (`indonesia`, `international`, `arabic`) and US split into `united-states`; catalog "Indonesia" with the IDR price list attached; IDR prices synced to reven.id; base USD = IDR × 3; US price list +25%; shipping Rp 20.000 (ID) / USD 1.99 (others).
  - Follow-up: `CartMilestoneBar`, `EmptyCartRecovery`, `HeroBanner`, `MegaMenu` and `LaserEngravingCustomizer` still hold hardcoded per-currency amounts (free-shipping thresholds, fallback prices, engraving fee). Free shipping is now configured in Shopify to match the bar (Rp 1.300.000 / USD 85 via `freeDeliveryMinimumValue`); the bar's per-currency USD-equivalents remain hand-maintained.

---

### TASK-54: Cart localization, engraving billing, and cart UX precision
- **Status**: `[x] Completed (2026-11-09)`
- **Primary Requirement**: `REQ-22`, `REQ-23`, `REQ-24`, `REQ-25`, `NFR-03`
- **Root Cause / Findings**:
  - `/cart`, order notes, line items, milestone bar, checkout button and empty states were hardcoded English on `revenleather.id` and `/ar`.
  - Laser engraving showed a hardcoded fee (Rp 75.000 / $5) but only wrote a cart attribute, so checkout never charged it; the Shopify product `grafir-nama` (Rp 15.000 / $3.99) was unused.
  - Free-shipping and gift thresholds were a hand-made per-currency table that disagreed with checkout (e.g. MYR 380 shown vs ~RM 352 actual), and copy promised "Free Worldwide Express Delivery" for every order.
  - Compare-at "Rp 0" was struck through on products without a markdown; PayPal badge shown although PayPal is not enabled; quantity/remove targets were 22–28 px.
- **Implementation Blueprint**:
  - All cart strings moved to `translations.ts` (`useStorefrontTranslations`, `fill`) for EN/ID/AR; semantic `ul`/`dl`/`aside`, RTL-aware arrows.
  - Engraving adds a paid `grafir-nama` line (market price list) tied to its item via `_grafir_for`; the cart action keeps its quantity in sync, removes it with the item, and strips the engraving request if the fee line is removed.
  - Thresholds derive from the Shopify rules (Rp 1.300.000 / USD 85) and the market's own FX (`usdRate` from Storefront prices), rounded up.
  - `Price` strikes through only on a real markdown; payment badges match enabled methods; 36 px quantity buttons.
- **Done when**: typecheck/test/build pass; preview verified on 390 and 1440 px for ID, EN and AR (RTL): add with engraving → fee line Rp 15.000, quantity sync ×2, removing the item removes the fee line, no horizontal overflow.

---

### TASK-55: Storefront-wide localization, gift parity with reven.id, and copy audit
- **Status**: `[x] Completed (2026-11-10)`
- **Primary Requirement**: `REQ-09`, `REQ-26`, `REQ-33`, `NFR-03`, `NFR-08`
- **Findings**:
  - Collections, filters, search, gallery, PDP kicker, static pages, mobile drawer, header/footer ARIA labels and the error page were hardcoded English on revenleather.id and /ar.
  - reven.id packs a free leather gift with 80 of 83 products (STNK wallet, card holder, pouch or keychain; none for leather balm, engraving, Alden). The Hydrogen cart instead promised a "leather gift" above Rp 750.000 / $50 that Shopify never fulfilled.
  - Indonesian searches ("dompet", "tas ransel") returned 0 results because the catalog is in English.
  - The search empty state linked a placeholder WhatsApp number (wa.me/6281234567890); the footer used a different number than reven.id / the Shopify Contact page.
  - Unverifiable claims: "10x money-back guarantee", "Worldwide Priority Shipping", "Free shipping on orders over $85" for every market.
  - The root error boundary rendered raw error messages to shoppers.
- **Implementation Blueprint**:
  - `app/lib/ui-strings.ts` (EN/ID/AR) + `useUi()`; every listed surface reads from it. Shared `TrustStrip` replaces two duplicated collection tickers.
  - Shopify metafield `reven.free_gift` (definition + values for 80 products, mirrored from reven.id) drives the PDP gift badge and the packaging list; the cart bar is now free-shipping only.
  - `expandSearchQuery()` maps common Indonesian terms to catalog English (`dompet` → 26 results).
  - `WHATSAPP_NUMBER` = 6285852289466 in `~/lib/domain`, used by footer and search.
  - Claims replaced with verifiable ones; shipping thresholds come from the market rules.
  - Error boundary shows localized copy only and logs the error.
- **Done when**: typecheck/test/build pass; automated visible-text audit of 9 routes in ID and AR finds no untranslated UI chrome (remaining: Shopify collection names, "Shop Pay", search keywords); no horizontal overflow; PDP 390 px and AR collections 1440 px screenshots reviewed.

---

### TASK-56: Free engraving on approved models, packing notes, product translations
- **Superseded in part** (owner, 2026-12-30): engraving is a paid add-on since TASK-70.
- **Status**: `[x] Completed (2026-11-10)`
- **Primary Requirement**: `REQ-15`, `REQ-36`, `REQ-37`
- **Findings**:
  - page.revenleather.com (repo `ongkipro/revenleather`, `src/lib/approved-grafir.ts`) offers **free** engraving only on 33 models whose engraving position was validated from reference photos; engraving orders there are prepaid only (no COD). The Shopify checkout has no COD, so no payment change is needed here.
  - Hydrogen sold engraving on every product as a paid `grafir-nama` line.
  - Orders carried no note telling the packing team which bonus to include.
  - 80/83 products, all collections and pages already had ID and AR translations in Shopify; only the 3 new products were missing.
- **Implementation Blueprint**:
  - Shopify: metafield `reven.free_engraving=true` + tag `Gratis Grafir` on the 33 models (slug map: 32 exact/fuzzy + `khs` for key-holder-sling-bag); smart collection `gratis-grafir` (EN/ID/AR, published); `grafir-nama` unpublished from every channel.
  - PDP shows the engraving option only on those models, labelled free; the add-to-cart action reads the metafields server-side, rejects engraving on other products (400), and writes hidden line properties `_grafir_nama`, `_grafir=Gratis`, `_bonus=<gift>` (`app/lib/packing.ts`). Cart quick-add paths add `_bonus` too.
  - Navigation links to `/collections/gratis-grafir`; copy says "Gratis Grafir Nama" / "Free Name Engraving" on 33 models.
  - ID and AR translations registered for nerow-backpack, nerow-totebag, virello-wallet.
- **Done when**: preview shows the option on gio-handbag and not on abimana-mini-pouch; forged engraving request on abimana returns 400; a gio-handbag cart line carries `_bonus`, `_grafir_nama=ONGKI`, `_grafir=Gratis` at Rp 490.100 with no extra line; `/collections/gratis-grafir` lists 33 products.
- **Open (owner)**: Shopify refund policy still contains the template placeholder `[MASUKKAN ALAMAT PENGEMBALIAN]` and contact number `0812830-98098` differs from the WhatsApp CS on page.revenleather.com (`+6285188577674`) and reven.id (`6285852289466`); confirm the canonical numbers and return address.

---

### TASK-57: Independent review fixes (Gemini 4 Argon reviewer, 2026-11-10)
- **Status**: `[x] Completed (2026-11-10)`
- **Fixed**:
  - Cart action trusted client line attributes (forgeable `_grafir`/`_bonus`) and unguarded `JSON.parse`: now id/quantity/variant-GID validated, attributes stripped, 400 on bad payloads; PDP action validates variant GID and quantity; Buy Now only redirects when the add succeeded.
  - `/en//host` and `/ar//host` could yield protocol-relative paths: leading slashes collapsed in server.ts, i18n redirect, and the language link.
  - `revenleather.id/ar/*` served duplicate Indonesian pages: now 301 to the path without `/ar`.
  - Responses vary by `oxygen-buyer-country` (`Vary` header).
  - Arabic `og:image` / Organization logo pointed at `/ar/logo.webp` (404).
  - `Button` replaced every loading label with Indonesian "Memproses...".
  - USD free-shipping threshold could be scaled by another market's rate.
  - CSP: `*.on.aws` / `*.cloud.run` narrowed to the two Meta gateway hosts from the pixel config.
  - Search modal: Enter opens full results (and the search signal); predictive search falls back to expanded Indonesian terms; zero-result chips keep `/ar`.
  - AdSignals: market read through a ref; banner consent replays landing attribution and PageView; attribution cookie keys whitelisted.
  - A11y/RTL: search modal and gallery lightbox use Radix Content + Title (focus trap), mobile drawer has a title, breadcrumb chevrons and arrows mirror in RTL, search input uses logical spacing, dialog close label localized, error page links to `/ar` for Arabic.
  - Remaining hardcoded strings, dead `modal` translations, `.debossed-text`, stale fallback price tables, unused imports.
  - Engraving placeholder no longer shows a period the input strips; Add with engraving enabled and an empty name focuses the field.
- **Not taken**: extracting a shared post-mutation cart helper (working, tested code; refactor without behavioural gain).
- **Verified**: typecheck, market-lock test, build; preview: Vary header present, `/en//evil.com` → `/evil.com`, AR og:image root logo, forged `_grafir` attributes dropped, bad JSON / quantity 1000 / non-variant GID → 400.

---

### TASK-58: Official contact number and return address
- **Status**: `[x] Completed (2026-11-10)`
- **Source**: owner, 2026-11-10 — WhatsApp/call **+62 895-3427-49924**; return address (Mengantar "Utama"): Jl. Pahlawan I Kav. No. 9, Karang Rejo, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171.
- **Placement rule (owner)**: do not repeat the WhatsApp number across the storefront. It appears only in the footer (WhatsApp link + phone line), the Shopify Contact page, and the legal policies (Refund policy, Contact information). No WhatsApp on cart or buy buttons; other pages link to the Contact page.
- **Changes**:
  - Code: `WHATSAPP_NUMBER`, `PHONE_*`, `RETURN_ADDRESS` in `~/lib/domain`; footer address + phone line + maps link; Organization JSON-LD address and telephone; cart trust line no longer advertises WhatsApp; search empty state links to the Contact page.
  - Shopify: Refund policy rewritten (EN + ID; replaces the `[MASUKKAN ALAMAT PENGEMBALIAN]` template, adds engraving/custom exclusion and EU cooling-off); Contact information policy (EN + ID); pages contact-us, faq, shipping, bespoke-corporate (EN; ID for the first three): old numbers, undeliverable `support@`/`b2b@revenleather.com` (no MX record), "10x money-back", DHL/FedEx express and $9.99/$24.99 rates replaced with the real Shopify rules.
  - Backup of previous page/policy content: `~/Documents/work/notes/reven-shopify-backup-2026-11-09/`.
- **Open (owner)**: business email not decided yet. Shopify Contact information policy and store contact email still use `ongkiardiansyah@gmail.com` (personal). When decided, update: Shopify store contact email, Contact information policy (EN + ID), Refund policy, Privacy policy, and Organization JSON-LD `contactPoint.email` if added.


### TASK-59: SEO audit, merchant-listing markup and listing accuracy
- **Status**: `[x] Completed (2026-11-10)`
- **Source**: owner, 2026-11-10 — full SEO review (sitemap, robots, Google catalog, PDP meta block) against the `seo-website-builder` skill.
- **Code**:
  - Product JSON-LD → `ProductGroup` + one `Product` per variant (sku, color, per-variant Offer with `hasMerchantReturnPolicy` 30 days = refund policy, `shippingDetails` from `getShippingRule` in `~/lib/shipping`), Shopify taxonomy `category`.
  - PDP meta list under the details accordion: SKU, category link, brand, availability, free engraving (33 approved models).
  - Duplicate `author`/`publisher` meta removed from routes (root already renders them).
  - robots.txt no longer disallows `/blogs` (crawlers must see the 301s). Sitemap drops empty collections and adds `image:image` for products.
  - `/collections/layanan-kustom` (empty after `grafir-nama` was unpublished) → 301 `/collections/gratis-grafir`; collection unpublished.
  - Description parser normalises `&amp;` in section headings.
- **Shopify**:
  - Terms of Service: template placeholders filled, merchant note removed; main body now English, Indonesian registered as translation.
  - 80 product descriptions: EN/AR were a generic bag template (YKK zippers, compartments on belts and balm). Rebuilt from the Indonesian source (facts only, colours from variant options) — EN main body, AR translation, ID re-registered. Sources and outputs: `~/Documents/work/notes/reven-seo-2026-11-10/`.
  - Meta: EN/AR product meta descriptions rewritten from the verified bodies (120–155 chars, YKK only when the product has it); ID product, collection and page meta fixed to 55–70 / 120–155.
- **Open (owner)**: source facts to confirm — Gio colours (description vs variants), Athena lining, Khalid leather type, ALW dimensions. GTIN: none (own brand); fine for Merchant Center with brand + MPN/SKU.

### TASK-60: Performance review (Lighthouse mobile)
- **Status**: `[x] Completed (2026-11-10)`
- **Measured** (Lighthouse 13.6 mobile, live, from Indonesia): .id home 90, collection 93, PDP 88; LCP 2.1–3.4 s, TBT 210–370 ms, CLS 0; Accessibility and SEO 100; Best Practices 77 (third-party cookies from the ad pixels). PageSpeed Insights API/UI unavailable that day (quota).
- **Done**: collection card accessible name matches visible text; Meta pixel `autoConfig` off (PDP TBT 280 → 210 ms; PageView/ViewContent verified 200).
- **Tried and dropped**: loading ad tags on idle — no measurable effect in A/B.
- **Decision (owner, 2026-11-10)**: stop chasing lab TBT. The remainder is the Meta and Google ad tags (~600 ms main thread vs ~95 ms own code); Purchase/checkout are already server-side through the Shopify apps. No custom server-side tracking.
- **Deferred**: merge `AW-18289394255` into the `GT-MBGGB72P` Google tag (one gtag library instead of two) — only together with a Google Ads conversion re-check. Revisit if Search Console field INP turns poor.

### TASK-61: reven.id fact sync, US DDP pricing note, EN/ID/AR completion
- **Status**: `[x] Completed (2026-11-10)`
- **Owner decisions**: US stays ×3 ×1.25 and ships DDP (duties inside the price); stock stays CONTINUE for all variants; add reven.id variants missing on Shopify; remove "fire-resistant" claims everywhere; MOQ 30, CV Reven Kreatif Industri, founder story and Mon–Sat 08:00–17:00 confirmed.
- **Pricing**: all 200 comparable variants match reven.id IDR, global ×3 and US ×3 ×1.25 (PRICING.md "Audit 2026-11-10").
- **Shopify**: new variants barry-slingbag Light Brown, mattew-handbag Dark Tan, bilfold-wallet Black (both price lists). 82 product descriptions rebuilt from reven.id in EN/ID/AR (no template gift box, invented warranty scope, linings or engraving eligibility); 9 pages rewritten from verified brand facts and translated; AR for Refund, Terms, Contact; 215 colour values, option names, menus and links translated; Arabic brand "ريفين ليذر" (was "ريفين ليزر" = laser) store-wide.
- **Code**: Arabic brand fix; warranty/footer/cart/collection fallbacks and policy meta aligned with facts; parser reads "Isi Paket".
- **Review**: executor Claude Opus; independent review GPT 6.1 Sol (two rounds, findings applied). Notes: `~/Documents/work/notes/reven-i18n-2026-11-10/`.

### TASK-62: Southeast Asia pricing, tracking check, CSP
- **Status**: `[x] Completed (2026-11-10)`
- **Pricing**: Malaysia + Singapore moved to a new `southeast-asia` market priced at reven.id IDR × 2 (fixed USD list, 216 variants, verified); International keeps AT/AU/CA/GB/NZ at × 3. Storefront free-shipping banner per market verified on preview: MY RM 352, SG SGD 112, GB £66, US/KW USD 85. Details and rollback in PRICING.md.
- **US**: DHL Express DDP noted on Shipping and FAQ pages (EN/ID/AR).
- **Alden strap**: one strap, 113 cm total, adjustable up to 107 cm (EN/ID/AR).
- **Tracking check (live)**: Meta pixel 1568437321304661 fires PageView, ViewContent, AddToCart from Hydrogen with variant-ID content_ids and IDR value, browser + CAPI gateway (OpenBridge), all 200; Google Ads/GA/Merchant Center events fire. Meta stats last 30 h include InitiateCheckout and Purchase from the Shopify checkout.
- **Meta catalog**: the Facebook & Instagram app catalog was disconnected for a re-setup; owner paused the re-setup ("abaikan"). Catalog 1792835165261461 keeps 212 items (EUR, Austria) but no longer syncs. Re-connect from the app with business portfolio **Numa Skin** and dataset **Pixel Reven** when needed; primary market is now United States so it will sync USD.
- **CSP**: allowed `otlp-http-production.shopifysvc.com` (Shopify perf metrics) in connect-src.

### TASK-63: Meta dataset alignment, storefront Conversions API, checkout click ID
- **Status**: `[x] Deployed to production (2026-12-05, commit 15a130f, PR #3)`
- **Source**: owner, 2026-12-05 — Facebook & Instagram app reinstalled; align Hydrogen Pixel + CAPI with it.
- **Found (2026-12-05, live)**:
  - The app's checkout pixel sends to dataset `981684074759670` "Shopify REVEN GLOBAL" (business Numa Skin); Hydrogen still sent to `1568437321304661` "Pixel Reven", so each dataset saw half the funnel.
  - revenleather.id buyers reached checkout without `_fbc` (different root domain); with `fbclid` in the checkout URL the app pixel sets `_fbc` on checkout.
  - Dataset `981684074759670` traffic permissions block revenleather.id/.com (console: "unavailable on this website due to it's traffic permission settings"); only checkout fires.
- **Code**:
  - `META_PIXEL_ID` default `981684074759670` (`app/lib/analytics.ts`); `PUBLIC_META_PIXEL_ID` still overrides.
  - `metaTrack()`: Pixel event + `/api/meta-events` beacon with one eventID; server leg `app/lib/meta-capi.ts` (Graph `v27.0`) adds IP (`oxygen-buyer-ip`), user agent, `_fbp`/`_fbc` from cookies; same-site Origin, storefront-event allowlist, custom_data whitelist, 5 events/request. No-op without `META_CAPI_ACCESS_TOKEN`.
  - `withCheckoutClickId()` appends `fbclid` (from `_fbc`) to the checkout URL (cart/drawer button and PDP Buy Now).
  - CSP: removed the old pixel's OpenBridge gateway hosts.
- **Verified**: `pnpm test` (incl. `scripts/check-meta-capi.ts`), `pnpm run typecheck`, `pnpm run build`; Graph accepted a test-coded event from `buildCapiEvents` (`events_received: 1`); local preview proxied as revenleather.id sent PageView/ViewContent/AddToCart to `/api/meta-events` with the Pixel eventID, and the worker reached Graph (dummy token → 190, as expected).
- **Done when**: Events Manager traffic permissions allow revenleather.com, revenleather.id, checkout.revenleather.com; `META_CAPI_ACCESS_TOKEN` set in Oxygen production; after deploy, Test Events show storefront events as Browser + Server deduplicated and checkout events from the app.
- **Live (2026-12-05, revenleather.id, Indonesian IP)**: Pixel `981684074759670` sends PageView/ViewContent/AddToCart with `fbc` and no traffic-permission warning; `/api/meta-events` answers 204 for each; the checkout URL carries `fbclid` and the app's checkout PageView/InitiateCheckout carry `fbc`. Dataset stats (last 4 h): BROWSER 10, SERVER 9. Owner set traffic permissions and `META_CAPI_ACCESS_TOKEN` (Production only, secret). revenleather.com not tested directly (geo redirect to .id).
- **Catalog**: app catalog "Shopify Reven" `1879021726673046` has 82 products = the 82 active products published to the Facebook & Instagram channel (215 variants); `grafir-nama` (engraving service) is intentionally not published.
- **Precision pass (2026-12-05, branch feat/meta-capi-precision)**:
  - `external_id`: random first-party visitor ID (`_rl_vid`, UUID v4, root-domain cookie, 365 days, minted only after marketing consent), SHA-256 on both legs; the Pixel is initialised with the hash (fbevents passes 64-hex through), the server hashes the same cookie and ignores malformed values. The app's checkout leg keeps its own external_id.
  - Pixel init awaits the hash; events wait on one promise so bus order is kept.
  - `Contact` on WhatsApp/phone link taps (CMS pages), Pixel + CAPI.
  - ViewContent carries `contents`.
  - Server leg skips bots (`isbot`) and requests without a user agent; one retry on 429/5xx/network (`shouldRetry`), no retry on 4xx.
  - Verified: tests (hash parity Web Crypto = Node, bot, malformed cookie, Contact, retry policy), typecheck, build; local preview proxied as revenleather.id: Pixel `ud[external_id]` = SHA-256(`_rl_vid`), PageView/ViewContent/Contact share event_id with the server beacon.
- **Live (2026-12-05, commit 4ac5168, PR #4)**: revenleather.id PDP → Add to Cart → WhatsApp tap → checkout: Pixel 981684074759670 PageView/ViewContent/AddToCart/Contact all carry `ud[external_id]` = SHA-256(`_rl_vid`) and `fbc`, each paired with a server beacon of the same event_id (204); checkout URL carries `fbclid`; the app's checkout PageView/InitiateCheckout carry `fbc` (its own external_id is not ours).
- **Checkpoint (2026-12-05)** — open, in order:
  1. Owner: verified advertiser for Malaysia on ad account Reven Malaysia - 01 (act_40356474390632647, business East Retail Network). Meta rejects any ad set edit with "Advertiser is missing" (compliance_section).
  2. Then agent (approval per change): re-run `validate_only`, move the 5 PAUSED ad sets from pixel 1568437321304661 to 981684074759670 / PURCHASE. Prepared in the dotads workspace (`brand.json`, `campaigns/my-catalog-sales-v8-dataset.json`, NOTES.md 2026-12-05); deploy dry-run is SKIP + DRIFT, so the switch is an in-place update or new PAUSED objects.
  3. Owner: Events Manager > Shopify REVEN GLOBAL: Browser + Server, deduplication, EMQ per storefront event.
  4. Owner: test revenleather.com from a non-ID IP (VPN): `facebook.com/tr` + `/api/meta-events` on PDP.
  5. Owner: Settings > Customer privacy banner for consent regions (Malaysia: no banner, owner decision 2026-11-13).
  - Deferred: Bank Deposit orders count as app Purchase before payment (monitor); `external_id` from the Shopify customer ID for logged-in buyers; app catalog `1879021726673046` Content IDs not readable with the NUMAREVEN token.
- **Not taken**: Meta-enabled CAPI (would duplicate this server leg); a durable outbox (storefront signals only; Purchase is the app's).

### TASK-64: Cart, Arabic/search and US opt-out fixes from the storefront review
- **Status**: `[ ] Merged with PR #5 (2026-12-30), which deploys production; open: a real iPhone, a real US visitor, the Arabic copy read by a native speaker`
- **Source**: owner, 2026-12-29, approved the review recommendation. All 32 findings: `~/Documents/work/notes/reven-storefront-review-2026-12-29.md`. Shopify export without orders/customers: `~/Documents/work/notes/reven-shopify-pull-2026-12-29/`.
- **Where**: worktree `~/Projects/.worktrees/revenleather/fix-cart-ar-privacy`, branch `fix/cart-ar-search-optout`, based on `f811be5`.
- **Code**:
  - Cart: the drawer reads the shared cart state, not its last fetcher response; `/cart` prefers the loader cart once idle; `acceptReplacementCart()` accepts the new cart Shopify returns for an expired cart ID; localized `CartError` on PDP, drawer and `/cart`; the order note shows "Saved" only after the server accepted it.
  - Arabic: `/ar.data` resolves to AR; in-app links in CMS pages and policies keep `/ar`.
  - Search: `search(types: PRODUCT, first: 100)` replaces `products(query:)`; Indonesian terms are translated, not OR-ed. Paginate past 100 products (catalog: 83).
  - Privacy: ad events also require `saleOfDataAllowed()`; opt-out clears the ad cookies; `DataSaleOptOut` replaces Shopify's embedded form (browser-level only, no opt-out by email).
- **Verified (2026-12-29)**: `pnpm test` (new `scripts/check-storefront-rules.ts`), typecheck, build, route check; 35/35 browser scenarios on a local preview; the real Customer Privacy API stored `sale_of_data: no`. Afterwards one word in the Indonesian error text changed; test, typecheck and build were rerun, the browser run was not. US visitor state was simulated.
- **Not verified**: Safari/iOS, a real US visitor, checkout payment. New Arabic copy has not been read by a native speaker.
- **Browser rerun**: `node ~/Documents/work/notes/reven-task64-browser-check.cjs` against `shopify hydrogen preview --port 4517` (needs an env file with the public Storefront values and any `SESSION_SECRET`; the one used was deleted).
- **Done when**: owner approves; committed and PR opened; Oxygen preview checked on a phone; merged (merging to `main` deploys production); the original bugs no longer reproduce live.
- **Continued in**: TASK-65 (remaining findings, pre-merge review, variant photos). Where the two differ, TASK-65 describes the current code.

### TASK-65: Remaining review findings, pre-merge review, variant photos
- **Status**: `[ ] Merged with PR #5 (2026-12-30), which deploys production; live evidence in the PR comments; open items below`
- **Source**: owner, 2026-12-30: finish the open review findings, review and improve, attach the variant photos, and keep the code current with Hydrogen and Oxygen. Finding numbers refer to the review note named in TASK-64.
- **Meta PageView**: fbevents sent its own PageView without an eventID on every URL change, including a colour pick and after an opt-out, and dropped ours after the first page. `disablePushState` and `allowDuplicatePageViews` now give one PageView with an eventID per page. Browser PageView counts in Events Manager change after the deploy; this is expected.
- **Fixed from the review**: 3 (images up to 20), 4, 7, 8, 9, 12, 13, 17, 18, 19, 21, 22, 23, 24, 26, 28, 29, 30, 31, 32, 35, 36; malformed cookies no longer drop CAPI events.
- **Pre-merge review (33 findings, 32 confirmed, all fixed)**:
  - Cart: every change goes through `cartClientAction()`, which sends them one at a time. Shopify answered 200 to two changes sent together but kept only one in 2 of 28 runs (28 of 28 kept afterwards). A dropped connection or an outage shows the notice instead of the error screen. A note typed right before checkout is saved first. `useLatestCart()` and `useCartActions()` (`app/lib/use-cart.ts`) are shared by the drawer and `/cart`.
  - Privacy: Global Privacy Control is read by our code, because Shopify's script checks it before the region is known. No ad event before `consentStatus` is `loaded`. An opt-out also reaches other open tabs and pages restored by Back, which reload. Landing click IDs wait in memory for consent.
  - Outages: `.catch(throwOutage)` on every loader query that a page needs, 503 headers set in `server.ts`, and a failed cart read no longer takes pages down.
  - Listing and search: an unchanged filter keeps the longer list, a price filter carries its currency, a card opens on the filtered colour, a failed search says so, dialogs return keyboard focus.
- **Packages**: Hydrogen 2026.4.9, React Router 7.18.8, mini-oxygen 4.5.0; the Oxygen compatibility date is unchanged. Not taken on purpose: Hydrogen 2026.10 and React Router 8 (new architecture, a separate migration), CLI 5, TypeScript 7.
- **Variant photos (31)**: all 156 approved variants on 69 products have their own photo since 2026-12-30 (one was already set), confirmed through the Admin API and the Storefront API in ID, US and AR. Script and log: `~/Documents/work/notes/reven-variant-photos-2026-12-30/write/`. The state before is in `before-write/` next to it; `productVariantDetachMedia` undoes it. The gallery, cards, cart and quick-add rows lead with the variant's photo (REQ-16).
- **Verified (2026-12-30)**: `pnpm test`, typecheck, build, route check; browser scenarios on a local preview in Chromium and in WebKit, the engine behind Safari (scripts: `~/Documents/work/notes/reven-task65-checks/`). Meta and Google sends were blocked; the US region was simulated with Shopify's real consent script.
- **Known limits**: the first cart change made offline, before the `/cart` code has loaded, still shows the error screen. A product opened within an hour before its photo was attached can show the old photo until the Storefront cache expires.
- **Open**: a real iPhone, a real US visitor and a real payment; Events Manager shows PageView as Browser + Server deduplicated; the 22 doubtful variant photos and the variants without one are settled in TASK-66; 5 (discount links and cart permalinks: optional, owner decision).

### TASK-66: Colour marker for variants without a photo, remaining variant photos
- **Status**: `[x] Owner approved the release 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: ignore the missing photos and show a colour pattern or dot instead, settle the rest.
- **Photos**: 21 more variants on 15 products got their own photo (Admin API; script `write/apply-2.py`, log `log-2.jsonl`, state before `before-write/before-batch2-full.json` in `~/Documents/work/notes/reven-variant-photos-2026-12-30/`). Mattew Brown and Tan use photos 1 and 2, because the merchant had already given photo 10 to Dark Tan. Arcen Brown was left out: photo 2 may be Walnut Brown.
- **Marker**: the other 29 variants show the leather chip, the colour name and a trilingual note on the PDP photo, the chip and name on cards, and the note in the zoom view. `lacksOwnPhoto()` in `app/lib/images.ts` holds their IDs, because the Storefront API returns the first product photo for a variant without one and does not say so. The marker goes away by itself once a variant gets another photo; a new variant published without a photo must be added to the list.
- **Chips**: Dark Tan, Grey, Walnut and Woxy have their own tones, and woven, croco and crazy horse a grain, the same in EN, ID and AR. The tones are chosen by eye, not measured from hides.
- **Done when**: merged; live, the marker shows on exactly the 29 variants and the 187 others show none.

### TASK-67: No scrollbar shift, clearer category tiles, polish across pages
- **Status**: `[x] Owner approved the release 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: remove the scrollbar on the right, stop the sideways jump when search opens, review every page, improve the home categories.
- **Scrollbar**: hidden on the page and in panels. On the scrolled home page the fixed header moved 7.5 px when search or the cart opened; now 0 px on home, listing and product pages, and wheel and keyboard scrolling still work.
- **Categories**: one `CategoryCard` for home, `/collections` and the search panel. Photo clear, name below, whole first sentence of the description instead of a cut one. Phones get a two-column grid with all six categories in the desktop order instead of a swipe track.
- **Polish**: one full announcement on phones, breadcrumbs end in an ellipsis, add-to-bag on one line at 390 px, search suggestions are bordered buttons on phones, larger tap areas, darker chapter numbers and engraving checkbox, "Filter" no longer also says "Sort", units stay with their number, no double cart heading.
- **Review**: one screenshot review by agy, 15 findings: 8 taken, the rest checked and declined. Measured in the browser, no text is under 12 px and text on flat backgrounds meets WCAG AA.
- **Done when**: merged; live, panels open with 0 px sideways movement and the new category tiles show in EN, ID and AR.

### TASK-68: New contact number, info and legal pages redesigned
- **Status**: `[x] Owner approved the release 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: change the contact number to +62 851-8857-7674 and polish contact, about, legal and the other info pages.
- **Number**: `app/lib/domain.ts` is the only place in code (footer, WhatsApp links, Organization JSON-LD). Shopify was updated the same day in EN, ID and AR: contact and warranty pages, contact, refund and terms policies (15 texts; the other 83 compared equal). State before and script: `~/Documents/work/notes/reven-contact-pages-2026-12-30/`.
- **Cause of the old look**: the Shopify page HTML uses Tailwind classes that are not in our build, so borders turned black and dark blocks lost their background, leaving gold text on a light page. `app/styles/cms.css` now defines the look for the shapes these pages use.
- **Pages**: one header (`PageIntro`) instead of two stacked titles; links to related pages (`InfoLinks`); on the contact page every WhatsApp link works. The trust block and catalogue invitation stay on brand pages only.
- **Legal**: `structureLegalHtml()` turns bold titles and line breaks into headings and paragraphs without changing the wording, with a contents list (folded on phones).
- **Addresses** (owner, 2026-12-30): legal pages follow the Shopify page pattern without "policy": `/pages/privacy`, `/pages/terms`, `/pages/returns`, `/pages/shipping`. The text stays in Shopify's policy settings, which checkout needs. Old `/policies/*` addresses answer 301; the shipping policy, a copy of the shipping page, is gone.
- **Redirects** (owner, 2026-12-30): `app/lib/redirects.ts` holds every moved address. `server.ts` answers with one 301 hop: old page and policy handles, info pages typed without `/pages`, duplicate collections (`semua-produk`, `frontpage`), `/collections/x/products/y`, trailing slashes and `www.revenleather.id`. The 8 redirects in Shopify Admin point to the same pages and stay.
- **Done when**: merged; live, the old number is gone and `cmschk.cjs` passes on all three domains.

### TASK-69: Product landing pages with a buy sheet
- **Status**: `[x] Bilfold Wallet live 2026-12-30 (PR 9); Ardana, Ironhide, Jayatra, Lisbon, Nakula, Oslo and Sadewa live 2026-12-30 (PR 10)`
- **Source**: owner, 2026-12-30: bring the page.revenleather.com landing pages to this storefront, pay through Shopify checkout, "Beli Sekarang" opens a sheet with a summary; compact, at most 480 px wide, responsive and iOS friendly; language English (US) for global.
- **Page**: `/lp/<product handle>`, without the site header and footer. English on revenleather.com, Indonesian on revenleather.id; No Arabic version (owner, 2026-12-30): /ar/lp/ goes to the English page, products without a landing page go to the product page, and click IDs are kept. Indexable, with the product page as canonical, so search ranks one address while AI readers can use the text; Product and FAQ structured data.
- **Look** (owner, 2026-12-30): follows page.revenleather.com (espresso and caramel hero, photo captions, icon tiles, offer panel, dark buy bar), refined after one agy screenshot review. Colours show leather textures (agy images made from crops of our own product photos, evened out so the grain reads at 52 px). Round colour dots are a deliberate exception to the square corners, on this page only.
- **Layout** (owner, 2026-12-30): the sticky bar holds the only buy button and is visible from the start; tapping a colour opens the sheet with that colour chosen. Product photos sit in a swipe gallery with thin arrows and thumbnails at the top, the product page's accordions at the bottom. Own icon set (`LandingIcon.tsx`); space and background separate the sections, not rules. No policy or WhatsApp links in the footer (owner).
- **Prices**: from Shopify per market, like the product page; compared equal for US, SG, MY, GB, AU, SA, AE and ID.
- **Countdown** (owner, 2026-12-30): same look as page.revenleather.com, but it counts to one real end date (`sale` in `landing-content.server.ts`), never restarts, and gives way to the bonus after the end. The promotion is evergreen (owner, 2026-12-30), so no date is set and the bonus shows instead; a timer that restarts is not used, because the price does not change when it runs out.
- **Everyday use** (owner, 2026-12-30): three brand scenes (agy images made from our product photos, hands only), each with one function and one promise the shop really makes. Not customer photos and not worded as reviews.
- **Reviews**: section built for three reviews with photo, stars, colour and source. Hidden until the owner supplies genuine ones (`reviews` in `landing-content.server.ts`); none are written or illustrated by us.
- **Sheet layout** (owner, 2026-12-30): two-column colour rows so the summary fits an iPhone screen with Safari's bars; pinch and double tap do not zoom inside the sheet. The page itself keeps pinch zoom, for low vision and leather detail.
- **Buyer questions**: shipping cost, US import duties, returns, payment and warranty are stated on the page and in the FAQ, from `getLandingHelp`; its facts mirror /pages/faq, /pages/shipping and the refund policy, so change them together. The sheet shows the real shipping cost for USD and IDR. Every order includes a dust bag (owner, 2026-12-30).
- **Accordion**: closed panels now stay in the HTML, on the product page too (finding of the 2026-12-30 SEO review).
- **Data**: text in `app/lib/landing-content.server.ts` (server only, so another product adds nothing to the browser's download), photos in `app/assets/lp/<handle>/` under fixed names; price, variants, gift and engraving from the live product. The random countdown, remaining stock, sold count, ratings and testimonials of the old pages are left out: they were generated or templated.
- **Sheet**: `BuySheet.tsx` sends intent `checkout_only`, which creates a cart for this item alone and leaves the shopper's bag and cookie untouched. No variant is preselected.
- **Per product**: free shipping replaces the third hero point when one piece passes the threshold (USD and IDR only); engraving, its return limit and the sold-out label follow Shopify; every piece ships with a certificate (owner, 2026-12-30); without a compare price the offer has no "special price" wording.
- **Open**: AddToCart is not sent for direct checkout (same as Buy Now on the product page; Shopify sends InitiateCheckout); a real iPhone.
- **Done when**: released; live, the sheet opens Shopify checkout with only the chosen item on both domains.

### TASK-70: Name engraving as a paid add-on
- **Status**: `[x] Shopify prices and listings updated, release approved by the owner 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: engraving costs extra on top of the product price: Rp 100.000 in Indonesia, about Rp 200.000 in Malaysia (in RM), about Rp 500.000 elsewhere. Replaces the free engraving of TASK-56.
- **Prices**: in Shopify, on the add-on product `grafir-nama`; table and how to change them in `PRICING.md`.
- **Bag**: the fee is a nested cart line under its piece, one fee per piece. The server keeps both quantities equal; removing the piece removes the fee, and the fee can be removed alone. Rules in `app/lib/engraving.ts`.
- **Listings**: 33 products, the FAQ, the bespoke page and the engraving collection say "for an extra fee" in EN, ID and AR. The add-on itself is hidden from listings, search, sitemap and the ad channels.
- **`reven.free_engraving`**: the metafield keeps its name but now only marks models with an approved engraving position.
- **Release step**: rename the collection handle `gratis-grafir` to `name-engraving` together with the production deploy; the old address answers 301.
- **Found at release**: the site kept a cached "not found" for the new collection address. Collection, page and product routes now ask Shopify again, uncached, before answering 404.
- **Done when**: merged; live, a bag with engraving reaches Shopify checkout with the fee in IDR, MYR and USD, and `/collections/name-engraving` answers 200.

### TASK-71: Listing scan and country preview
- **Status**: `[x] Shopify listings updated and release approved by the owner 2026-12-30; live evidence in the PR comments`
- **Source**: owner, 2026-12-30: scan and polish every listing; let `?country=MY` on the main domain show the store as another country sees it.
- **Listings**: every leather product now lists "1x Leather authenticity certificate" in EN, ID and AR (12 added, 16 reworded to the same term). Leather Balm and the engraving fee have none. The scan of 83 listings found no outdated translation, missing SEO text or missing image text.
- **Country preview**: rules in `getPreviewCountry` (`app/lib/i18n.ts`), tested in `check-market-lock.ts`. Crawlers, API calls and ad feed links (`country` with `currency`) keep the normal country lock, so search results and real buyers are unaffected.
- **Done when**: live, `?country=MY` from Indonesia shows ringgit prices and `?country=off` returns to revenleather.id.

### TASK-72: Engraving lead time and shipping origin
- **Status**: `[x] Release approved by the owner 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: engraving takes 3–5 working days before shipping; orders ship from Indonesia and Malaysia; products stay for sale at zero stock because the workshop makes them.
- **Shopify**: 33 products, the engraving collection, and the FAQ, bespoke and shipping pages, in EN, ID and AR.
- **Website**: product page option, landing page offer, sheet and FAQ, and the bag. The Indonesian stock line no longer promises shipping today.
- **Done when**: merged; live, the engraving option states the lead time in EN, ID and AR.

### TASK-73: Landing pages sell the product with engraving at one price
- **Superseded** (owner, 2026-12-30): same price on the product page and free engraving, see TASK-74.
- **Status**: `[x] Release approved by the owner 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: the landing page price goes up to include engraving; the product page keeps its price and charges engraving on top.
- **Price**: product price plus engraving price, both live from Shopify, so every market follows. Compared with the regular price of the same two things.
- **Wording**: "Name engraving included", never "free", because the product page sells the same product for less.
- **Sheet**: the name is required; there is no option without engraving. Checkout lists the product and the engraving as two lines with the same total.
- **Returns**: every order from these pages is engraved, so the pages promise returns for defects only.
- **Structured data**: these pages carry no product offer of their own; the canonical product page has it with its own price.
- **Bilfold**: cannot be engraved, unchanged.
- **Done when**: merged; live, `/lp/oslo-multibag` shows Rp 670.100 and checkout has the same total, and the product page still shows Rp 570.100.

### TASK-74: One price and free engraving on the 7 landing page bags
- **Status**: `[x] Release approved by the owner 2026-12-30; merging the PR deploys production, live evidence in the PR comments`
- **Source**: owner, 2026-12-30: product page and landing page get the same, raised price, and engraving is free.
- **Products**: Ardana, Ironhide, Jayatra, Lisbon, Nakula, Oslo, Sadewa, marked with the tag `engraving-included`. The other 26 models that can be engraved keep the paid add-on.
- **Price**: old price plus the engraving fee in every price list; table in `PRICING.md`. Landing pages show the Shopify price as it is and carry the product's structured data again.
- **Bag**: free engraving is an attribute on the piece, no second line; the name also shows at checkout. `engravingOffer()` in `app/lib/engraving.ts` decides on the server.
- **Returns**: engraving is a choice again, so pieces without it keep the 30-day return.
- **Ads**: a bag with paid engraving sends one add-to-cart event with the fee in its value, not two events.
- **Release step**: change the Shopify prices while the production deploy finishes: the old landing page code adds the fee to the product price.
- **Done when**: merged; live, `/lp/oslo-multibag` and `/products/oslo-multibag` both show Rp 670.100, engraving adds nothing, and the Shopify cart has the same total.

### TASK-75: Free engraving on all 33 models, up to 24 characters
- **Status**: `[x] Prices, tags and texts live in Shopify 2026-12-30; the 24 characters ship with this PR`
- **Source**: owner, 2026-12-30: names up to 24 characters, as on page.revenleather.com, and the price and free engraving of TASK-74 on every model that can be engraved.
- **Price**: old price plus the engraving fee for the other 26 models; table in `PRICING.md`. The struck prices stay; where the new price passed one, it was removed.
- **Limit**: `ENGRAVING_MAX` in `app/lib/engraving.ts`, for the input and for the server.
- **Listings**: 26 products, the FAQ, the bespoke page and the engraving collection in EN, ID and AR.
- **Done when**: merged; live, a 24 character name reaches the bag on `/products/gio-handbag`, marked free.

### TASK-76: Landing pages for the other 26 engravable models
- **Status**: `[ ] 15 released with the owner's approval 2026-12-31 (9, 5, then the Key Holder Sling Bag); the last 11 are built and wait for release approval`
- **Source**: owner, 2026-12-30: build landing pages for every model with engraving, with generated scene images.
- **Pages**: 26 at `/lp/<handle>`, English on .com and Indonesian on .id, 34 landing pages in total. Text in `app/lib/landing-bags.server.ts`, facts from the Shopify descriptions only.
- **First 9**: Adam, Asgard, Barry, Darius, Frontier, Futura, Gio, Magnus, Mahameru. A page exists only when all its photos do, so adding the images to `app/assets/lp/<handle>/` publishes the rest.
- **Next 5**: Angkara, Bima, Helsinki, Mahesa, Marque.
- **Last 11**: Greyson, Khalid Clutch, Khalid Pouch, Matthew, Nayaka, Ammar, Benicio, Bonature, Diamante, Hazar, Yudistira.
- **Exceptions**: Bonature promises no 1-year warranty, because its listing does not; the Khalid Clutch and Pouch are lambskin; Asgard shows colours with sizes and a "From" price.
- **Images**: hero, details and leather textures come from the product photos. The three everyday scenes, and the lifestyle photos of Greyson and the Khalids, are generated brand scenes, never shown as customer photos.
- **Done when**: merged; live, each page answers 200, shows the product page's price, and hands a named piece to checkout.

### TASK-77: Free engraving as the main selling point of the landing pages
- **Status**: `[x] Released with the owner's approval 2026-12-31; live check in the PR comments`
- **Source**: owner, 2026-12-30: engraving comes first as the selling point.
- **Page**: right below the hero, the buyer types a name and sees it on leather; the hero banner leads there. The buy sheet opens with that name filled in.
- **Honest preview**: labelled as an example on tan leather; position and size depend on the bag. No "worth Rp ..." claim, because the price includes engraving.
- **Not shown** where engraving is not free (Bilfold).
- **Done when**: merged; live, a name typed on `/lp/oslo-multibag` reaches Shopify checkout.

### TASK-78: Faster landing pages
- **Status**: `[x] Release approved by the owner 2026-12-31; live numbers in the PR comments`
- **Source**: owner, 2026-12-31: get the most out of PageSpeed Insights, with WebP images.
- **Cause**: before, the Google and Meta tags blocked the page for about 2.6 s on a simulated phone (Lighthouse, live); without them 0.2 s.
- **Ad tags**: their files load 1 s after the first touch or scroll, or 4 s after the page has loaded. Events queue in order and the Conversions API copy of a Meta event still leaves at once. A visit with a Google click ID outside `/lp/` loads the Google tag at once, because the tag reads the ID from the address.
- **Trade-off**: a visitor who leaves within 4 s without touching the page is not counted by Google, and reaches Meta through the server copy only.
- **Images**: all WebP; `small/` holds a phone size of every landing page photo, picked by `srcset`.
- **Done when**: merged; live, Lighthouse shows less blocking time on `/lp/oslo-multibag`, and page and product views still reach Meta.

### TASK-79: Engraving example on the product page and the landing pages
- **Status**: `[ ] Built and checked; waits for the owner's release approval`
- **Source**: owner, 2026-12-31: show an engraving example in its own section on both pages, and polish it.
- **Section**: `EngravingShowcase`, one component for both. The visitor types a name and sees it on leather, then two photos from the Shopify engraving listing: a finished wallet and the laser at work. On the product page it sits below the buy box, in EN, ID and AR, and fills in the engraving option.
- **Buy box**: the preview shows dark engraving on tan leather instead of gold letters, which the laser does not produce. A link leads to the section.
- **Not shown** where engraving is not free.
- **Done when**: merged; live, a name typed in the section on `/products/gio-handbag` reaches the bag.
