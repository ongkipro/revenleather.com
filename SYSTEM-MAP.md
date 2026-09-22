# 🗺️ System Route & Page Architecture Map (SYSTEM-MAP.md)
## Project: Reven Leather Headless E-Commerce Flagship (`revenleather.com`)

> **Developer Navigation Reference**: Peta arsitektur menyeluruh halaman per halaman, route, data fetching, komponen penyusun, state interaktif, dan SEO metadata untuk memandu navigasi dan pengembangan storefront.

---

## 1. High-Level System Architecture & Flow

```mermaid
flowchart TD
    Client["Buyer Browser (Desktop / Mobile)"]
    Edge["Shopify Oxygen Edge Runtime (Global V8 Isolates)"]
    StorefrontAPI["Shopify Storefront API (GraphQL v2025-01+)"]
    Checkout["Authoritative Shopify Hosted Checkout"]

    Client -->|HTTP / HTTPS Request| Edge
    Edge -->|GraphQL Queries & Cache-Control| StorefrontAPI
    StorefrontAPI -->|JSON Catalog, Products, Articles, Cart| Edge
    Edge -->|Server-Side Rendered HTML + Streaming| Client
    Client -->|1-Click Checkout Handoff with Attributes| Checkout
```

---

## 2. Global Persistent Shell & Frame Architecture

Setiap halaman di storefront dibungkus oleh layout shell global yang didefinisikan pada [`app/root.tsx`](file:///Users/ongki/Projects/revenleather.com/app/root.tsx) dan [`app/components/layout/PageLayout.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/layout/PageLayout.tsx).

```mermaid
flowchart TD
    Root["app/root.tsx (HTML Head, Fonts, Scripts, Viewport)"]
    Layout["app/components/layout/PageLayout.tsx"]
    Announce["AnnouncementBar.tsx (3 Reassurance Pillars)"]
    Header["Header.tsx (Sticky Glassmorphic, Brand Logo, Nav Links)"]
    MegaMenu["MegaMenu.tsx (Desktop Collection Categories & Visuals)"]
    MobileDrawer["MobileDrawer.tsx (Slide-over Touch Navigation)"]
    SearchModal["SearchModal.tsx (⌘K Predictive Search Autocomplete)"]
    CartDrawer["CartDrawer.tsx (Slide-over Optimistic Drawer Cart)"]
    RouteOutlet["<Outlet /> (Active Route View)"]
    BottomNav["BottomNav.tsx (Mobile Sticky Tab Bar)"]
    Footer["Footer.tsx (Atelier Info, Maps Pin, Socials, Legal Links)"]

    Root --> Layout
    Layout --> Announce
    Layout --> Header
    Header --> MegaMenu
    Header --> MobileDrawer
    Header --> SearchModal
    Layout --> CartDrawer
    Layout --> RouteOutlet
    Layout --> BottomNav
    Layout --> Footer
```

---

## 3. Page-by-Page Detailed Blueprint & Route Specifications

### 3.1 Beranda / Home Page (`/`)
- **Route File**: [`app/routes/_index.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/_index.tsx)
- **Primary Layout / Canvas**: Full-bleed Quiet Luxury Atelier Canvas (`#FAF8F5`).
- **Data Loaders & GraphQL Queries**:
  - `HOME_PAGE_QUERY`: Metaobject `hero_slide`, Featured Products (Bestsellers), Curated Collections (10 kategori), Journal Teasers (3 artikel terbaru).
  - **Cache Policy**: `CacheShort` / `CacheLong` with stale-while-revalidate edge caching.
- **Component Hierarchy**:
  1. [`ScrollingHeroImages.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/ScrollingHeroImages.tsx): Marquee visual produk kulit resolusi tinggi.
  2. [`HeroBanner.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/HeroBanner.tsx): Hero editorial carousel dengan typography headline serif dan CTA belanja.
  3. [`CollectionsGrid.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/CollectionsGrid.tsx): 10 grid koleksi kriya dengan gambar WebP dan deskripsi kurasi.
  4. [`BestsellerTabs.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/BestsellerTabs.tsx): Tab switcher dinamis (Handbag, Sling Bag, Wallet, Belt) dengan swatches warna.
  5. [`CraftsmanshipSection.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/CraftsmanshipSection.tsx): Komparasi visual 3 karakter kulit (Full Grain, Crazy Horse, Nappa).
  6. [`PatinaShowcase.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/PatinaShowcase.tsx): Video showcase penuaan alami patina kulit asli 6–24 bulan.
  7. [`TrustBento.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/TrustBento.tsx): 4 pilar garansi (100% Kulit Sapi, Garansi 1 Tahun, Grafir Laser, Free Care Box).
  8. [`JournalSection.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/home/JournalSection.tsx): Teaser 3 esai kriya kulit terbaru.
- **SEO & Structured Data**:
  - Title: `Reven Leather - 100% Kerajinan Kulit Sapi Asli Bergaransi Resmi`
  - JSON-LD: `Organization`, `WebSite` (dengan SearchAction), `BreadcrumbList`.

---

### 3.2 Katalog Koleksi Indeks (`/collections`)
- **Route File**: [`app/routes/collections._index.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/collections._index.tsx)
- **Fungsi**: Direktori induk seluruh 10 kategori kriya kulit Reven Leather.
- **Data Loaders**: Query `collections(first: 20)` mengambil handle, title, description, dan featured image.
- **Component Hierarchy**:
  - Header direktori dengan divider aksen kuningan brass.
  - Responsive Grid 10 Kategori (Handbag, Sling Bag, Wallet, Belt, Backpack, Laptop Sleeve, Waist Bag, Totebag, Aksesoris, Layanan Kustom).
  - Objections banner di bagian bawah.
- **SEO & Meta**:
  - Title: `Koleksi Kriya Kulit Asli - Reven Leather`
  - Canonical: `https://revenleather.com/collections`
  - JSON-LD: `CollectionPage`, `BreadcrumbList`.

---

### 3.3 Halaman Listing Kategori Produk (`/collections/:handle`)
- **Route File**: [`app/routes/collections.$handle.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/collections.$handle.tsx)
- **Contoh URL**:
  - `/collections/all` (Semua Katalog Produk)
  - `/collections/handbag-clutch` (Clutch & Handbag Pria)
  - `/collections/sling-bag` (Tas Selempang)
  - `/collections/dompet-wallet` (Dompet Kulit)
  - `/collections/ikat-pinggang-belt` (Gesper & Belt)
  - `/collections/backpack-tas-ransel` (Tas Ransel)
  - `/collections/laptop-sleeve` (Tas Laptop)
- **Data Loaders & Filtering**:
  - `COLLECTION_QUERY`: Memuat produk dengan pagination dinamis (`first: 8`, `after: cursor`).
  - URL Parameter filters: `?sort=...`, `?material=...`, `?price=...`.
- **Component Hierarchy**:
  1. [`CollectionHeader.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/collection/CollectionHeader.tsx): Breadcrumbs, judul serif, dan kurasi hero description.
  2. [`FilterToolbar.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/collection/FilterToolbar.tsx): Tombol drawer filter, sorter dropdown (Terbaru, Terlaris, Harga).
  3. [`FilterDrawer.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/collection/FilterDrawer.tsx): Slide-over filter multi-atribut (Tipe Kulit, Rentang Harga, Ketersediaan).
  4. [`ProductGrid.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/collection/ProductGrid.tsx): 4 kolom desktop / 2 kolom mobile, memuat [`ProductCard.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/product/ProductCard.tsx).
  5. Load More Button: Fetch pagination halus tanpa page reload.
  6. [`EmptyFilterState.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/collection/EmptyFilterState.tsx): Tampilan saat filter tidak menemukan hasil.
- **SEO & Meta**:
  - Title dinamis: `[Judul Koleksi] - Reven Leather`
  - JSON-LD: `CollectionPage` dengan daftar ItemList produk.

---

### 3.4 Halaman Detail Produk / PDP (`/products/:handle`)
- **Route File**: [`app/routes/products.$handle.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/products.$handle.tsx)
- **Contoh URL**: `/products/adam-clutch-bag`, `/products/bima-slingbag`, `/products/osiris-backpack`.
- **Data Loaders**:
  - `PRODUCT_QUERY`: Detail produk, images(first: 20), variants, priceRange, metafields (`leather_spec`, `dimensions`), related products.
- **Component Hierarchy & Interaksi**:
  1. [`ProductGallery.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/product/ProductGallery.tsx):
     - **Desktop**: Dual-pane sticky rail thumbnail vertikal + high-res viewport zoom.
     - **Mobile**: Edge-to-edge full width visual (`-mx-4 sm:mx-0`) + horizontal mini thumbnail slider tanpa frame dengan active underline indicator.
  2. Variant & Swatch Selector: Sinkronisasi warna, harga, status stok, dan otomatis berpindah ke foto varian terkait.
  3. [`LaserEngravingCustomizer.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/product/LaserEngravingCustomizer.tsx):
     - Checkbox add-on grafir nama (+Rp 15.000).
     - Live debossed text simulation pada patch kulit virtual.
     - Inject parameter `_grafir_nama` ke line-item properties cart.
  4. [`ObjectionBadges.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/product/ObjectionBadges.tsx): 4 jaminan ketenangan pembeli tepat di bawah CTA Buy Box.
  5. [`StickyMobileBuyBar.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/product/StickyMobileBuyBar.tsx): Floating bottom bar mobile yang muncul saat scroll melewati buy box.
  6. [`ProductAccordions.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/product/ProductAccordions.tsx): Spesifikasi material, dimensi, garansi resmi 1 tahun, dan panduan perawatan.
  7. Section Produk Terkait (Rekomendasi Kriya Pilihan).
- **State Resilience**:
  - Reset state otomatis saat navigasi client-side antar produk (merchandiseId, engraving text, active image).
- **SEO & Structured Data**:
  - Title: `[Nama Produk] - Reven Leather`
  - JSON-LD: `Product` schema lengkap (offers, priceCurrency: IDR, availability, image, SKU, brand).

---

### 3.5 Jurnal Edukasi Kriya Indeks (`/blogs/:blogHandle`)
- **Route File**: [`app/routes/blogs.$blogHandle._index.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/blogs.$blogHandle._index.tsx)
- **URL**: `/blogs/jurnal`
- **Data Loaders**: Mengambil daftar 20 artikel edukasi kriya kulit dari Shopify Blog API.
- **Fitur & Layout**:
  - Editorial header dengan artisan avatar Bululawang.
  - Featured Article Hero Banner.
  - 3-Column Editorial Grid (Tanggal, Tagar, Estimasi Waktu Baca, Judul, Excerpt, CTA "Baca Catatan →").
- **SEO**:
  - Title: `Jurnal & Panduan Kriya Kulit - Reven Leather`
  - JSON-LD: `CollectionPage`, `BreadcrumbList`.

---

### 3.6 Halaman Baca Artikel Jurnal Ala Medium (`/blogs/:blogHandle/:articleHandle`)
- **Route File**: [`app/routes/blogs.$blogHandle.$articleHandle.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/blogs.$blogHandle.$articleHandle.tsx)
- **Contoh URL**:
  - `/blogs/jurnal/ide-souvenir-corporate-kantor-kulit-asli-eksklusif`
  - `/blogs/jurnal/mengenal-sentra-pengrajin-kulit-bululawang-malang`
- **Fitur Kunci Standar Medium**:
  1. **Reading Progress Bar**: Bar 2.5px fixed top (`h-[2.5px] bg-[#8F4820]`) melacak kedalaman scroll.
  2. **Ergonomic Measure Column**: Lebar kolom `max-w-[700px]` (65–75 CPL) untuk kenyamanan mata.
  3. **Kalkulator Dinamis Waktu Baca**: Otomatis dari word count (`Math.ceil(words / 200)`).
  4. **Story Action Toolbar (Atas)**: Tombol Apresiasi (Love/Claps) + WhatsApp direct, X (Twitter), Salin Tautan, dan Native Web Share.
  5. **Tipografi Prose**: Font serif mewah dengan leading lapang `leading-[1.85]`, blockquote cognag border, dan perlakuan link halus.
  6. **Bottom Action & Share Bar**: Memudahkan pembaca bereaksi atau share tepat setelah selesai membaca tanpa scroll ke atas.
  7. **Authentic Artisan Bio Box**: Menampilkan foto asli pengrajin Bululawang Malang beserta profil atelier.
  8. **Related Kriya Section**: Mempertahankan 3 artikel rekomendasi kriya terkait.
- **SEO & Structured Data**:
  - Title: `[Judul Artikel] - Jurnal Reven Leather`
  - JSON-LD: `Article` schema (headline, author Organization, publisher, datePublished, image).

---

### 3.7 Halaman Narasi Institusional Atelier (`/pages/:handle`)
- **Route File**: [`app/routes/pages.$handle.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/pages.$handle.tsx)
- **Daftar 9 Halaman Aktif**:
  1. `/pages/tentang-kami` — Profil atelier, visi kriya, dan komitmen mutu.
  2. `/pages/kisah-kami` — Sejarah perjalanan workshop Bululawang dari 2014.
  3. `/pages/keahlian-dan-material` — Sains kulit sapi (Full Grain, Crazy Horse, Nappa) & hardware logam.
  4. `/pages/garansi-resmi` — Klausa dan prosedur klaim garansi resmi 1 tahun.
  5. `/pages/hubungi-kami` — Kontak CS WhatsApp, alamat workshop Malang, dan Google Maps pin.
  6. `/pages/layanan-kustom` — Pemesanan B2B, corporate gift kantor, dan laser engraving massal.
  7. `/pages/perawatan-kulit` — Panduan merawat tas & dompet kulit agar awet berpuluh tahun.
  8. `/pages/pengiriman` — Jadwal ekspedisi (JNE, SiCepat, J&T) dan asuransi pengiriman.
  9. `/pages/faq` — Tanya jawab seputar keaslian kulit, perawatan, dan transaksi.
- **Layout**: Clean editorial broadsheet, typography hierarchy, dan CTA atelier.
- **SEO**:
  - Title: `[Judul Halaman] - Reven Leather`
  - JSON-LD: `Article` / `WebPage`, `BreadcrumbList`.

---

### 3.8 Halaman Kebijakan Hukum & Syarat Ketentuan (`/policies/:handle`)
- **Route File**: [`app/routes/policies.$handle.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/policies.$handle.tsx)
- **Daftar Halaman**:
  - `/policies/privacy-policy` (Kebijakan Privasi)
  - `/policies/terms-of-service` (Syarat & Ketentuan)
  - `/policies/refund-policy` (Kebijakan Garansi & Pengembalian)
  - `/policies/shipping-policy` (Kebijakan Pengiriman)
- **Data Loaders**: Query langsung ke Shopify Shop Policies API.
- **SEO**: Title formal, noindex jika kebijakan boilerplate, canonical link.

---

### 3.9 Pencarian & Discovery (`/search` & `⌘K`)
- **Route File**: [`app/routes/search.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/search.tsx)
- **API Endpoint**: [`app/routes/api.predictive-search.ts`](file:///Users/ongki/Projects/revenleather.com/app/routes/api.predictive-search.ts)
- **Modal Component**: [`app/components/search/SearchModal.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/search/SearchModal.tsx)
- **Fitur**:
  - Shortcut keyboard `⌘K` / `Ctrl+K` di seluruh halaman.
  - 150ms debounced live autocomplete query (produk + koleksi).
  - Halaman hasil pencarian penuh di `/search?q=...`.
  - Zero-result recovery chips (kategori populer & link WhatsApp CS).

---

### 3.10 Keranjang Belanja & Checkout (`/cart`)
- **Route File**: [`app/routes/cart.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/cart.tsx)
- **Drawer Component**: [`app/components/cart/CartDrawer.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/cart/CartDrawer.tsx)
- **Komponen Pendukung**:
  - [`CartMilestoneBar.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/cart/CartMilestoneBar.tsx): Progres belanja membuka Hadiah Card Holder & Gratis Ongkir.
  - [`CartLineItem.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/cart/CartLineItem.tsx): Jumlah produk, opsi grafir nama tertera, thumbnail, hapus item.
  - [`OrderNotes.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/cart/OrderNotes.tsx): Catatan pesanan dan ucapan kado tersinkronisasi ke order Shopify.
  - [`EmptyCartRecovery.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/cart/EmptyCartRecovery.tsx): 3 aksesoris terlaris untuk quick-add instan.
  - [`CheckoutButton.tsx`](file:///Users/ongki/Projects/revenleather.com/app/components/cart/CheckoutButton.tsx): Tombol checkout 1-klik menuju URL checkout resmi Shopify.

---

### 3.11 Akun Pembeli / Customer Portal (`/account/*`)
- **Route Files**:
  - `app/routes/account.login.tsx`: Gerbang masuk pembeli via email / magic link.
  - `app/routes/account.authorize.tsx`: OAuth token exchange handoff.
  - `app/routes/account._index.tsx`: Dashboard ringkasan profil pembeli.
  - `app/routes/account.orders.$orderId.tsx`: Detail riwayat pesanan dan tracking resi pengiriman.
- **Backend API**: Shopify Customer Account API (passwordless & aman).

---

### 3.12 Mesin SEO Teknis & Crawler Endpoints
- **Route Dynamic Sitemap**: [`app/routes/sitemap[.]xml.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/sitemap[.]xml.tsx)
  - URL: `https://revenleather.com/sitemap.xml`
  - Output: Well-formed XML sitemap memuat seluruh 80 produk, 10 koleksi, dan 20 artikel dengan atribut `<lastmod>`.
- **Route Robots.txt**: [`app/routes/robots[.]txt.tsx`](file:///Users/ongki/Projects/revenleather.com/app/routes/robots[.]txt.tsx)
  - URL: `https://revenleather.com/robots.txt`
  - Output: Directives crawler Googlebot & Bingbot serta pointer sitemap.

---

## 4. Matriks Ringkasan Rute & Komponen

| Rute URL | Tipe / Template | File Route Utama | Komponen Kunci Terlibat | Data GraphQL Query |
| :--- | :--- | :--- | :--- | :--- |
| `/` | Beranda Flagship | `_index.tsx` | HeroBanner, ScrollingHero, CollectionsGrid, BestsellerTabs, CraftsmanshipSection, PatinaShowcase, TrustBento | `HOME_PAGE_QUERY` |
| `/collections` | Direktori Kategori | `collections._index.tsx` | CollectionHeader, ObjectionsBanner | `COLLECTIONS_INDEX_QUERY` |
| `/collections/:handle` | Listing Produk & Filter | `collections.$handle.tsx` | CollectionHeader, FilterToolbar, FilterDrawer, ProductGrid, ProductCard, EmptyFilterState | `COLLECTION_QUERY` (Paginated) |
| `/products` | Redirect | `products._index.tsx` | Redirect 301 ke `/collections/all` | - |
| `/products/:handle` | Detail Produk (PDP) | `products.$handle.tsx` | ProductGallery, LaserEngravingCustomizer, ObjectionBadges, StickyMobileBuyBar, ProductAccordions | `PRODUCT_QUERY` |
| `/blogs` | Redirect | `blogs._index.tsx` | Redirect 301 ke `/blogs/jurnal` | - |
| `/blogs/:blogHandle` | Indeks Jurnal | `blogs.$blogHandle._index.tsx` | JournalHero, 3-Col Article Grid, Breadcrumbs | `BLOG_QUERY` |
| `/blogs/:blogHandle/:articleHandle` | Baca Artikel Medium | `blogs.$blogHandle.$articleHandle.tsx` | ReadingProgressBar, MediumTopToolbar, ProseBody, MediumBottomBar, AuthorBioBox, RelatedJournal | `ARTICLE_QUERY` |
| `/pages/:handle` | Halaman Atelier | `pages.$handle.tsx` | PageLayout, EditorialTypography, AtelierBento | `PAGE_QUERY` / Content Spec |
| `/policies/:handle` | Kebijakan Legal | `policies.$handle.tsx` | PolicyDocument, LegalDisclaimer | `POLICY_QUERY` |
| `/search` | Hasil Pencarian | `search.tsx` | SearchInput, ProductGrid, ZeroSearchResult | `SEARCH_QUERY` |
| `/api/predictive-search` | API Autocomplete | `api.predictive-search.ts` | Predictive JSON Response | `PREDICTIVE_SEARCH_QUERY` |
| `/cart` | Keranjang Belanja | `cart.tsx` | CartDrawer, CartMilestoneBar, CartLineItem, OrderNotes, EmptyCartRecovery, CheckoutButton | `CART_QUERY` + Cart Mutations |
| `/account/*` | Portal Pembeli | `account.*.tsx` | AccountDashboard, OrderHistory | Customer Account API |
| `/sitemap.xml` | XML Sitemap SEO | `sitemap[.]xml.tsx` | Dynamic XML Generator | Products, Articles, Collections Query |
| `/robots.txt` | Crawler Directives | `robots[.]txt.tsx` | Text Directives | Sitemap Pointer |

---

## 5. Invarian & Pedoman Modifikasi Halaman

1. **Title Format**: Wajib menggunakan tanda hubung `-` (contoh: `[Judul] - Reven Leather`), dilarang keras menggunakan karakter pipa `|`.
2. **Reading Ergonomics**: Setiap halaman baca artikel/esai wajib mempertahankan lebar kolom baca maksimal `700px` (`max-w-[700px]`) dan bar indikator progres scroll.
3. **Product Gallery Mobile**: Halaman produk pada viewport mobile wajib mempertahankan format *edge-to-edge* (`-mx-4 sm:mx-0`) dengan mini-thumbnail tanpa frame dan garis indikator aktif tipis.
4. **Checkout Integrity**: Dilarang memodifikasi atau mengganti checkout resmi Shopify. Semua atribut kustom (seperti `_grafir_nama`) harus dikirimkan melalui line-item properties resmi cart.
5. **No AI Attribution**: Setiap commit Git wajib mematuhi aturan tanpa trailer `Co-Authored-By` atau atribusi AI.
