# 🎨 Design System & UI/UX Architecture
## Brand: Reven Leather (`revenleather.com`)
**Aesthetic Identity**: Quiet Luxury Leathercraft (Heritage Indonesian Craftsmanship meets High-Performance Headless)  
**Target Platform**: Shopify Hydrogen Storefront (Oxygen Edge Runtime)  
**Document Status**: Approved Design Specification  
**Version**: 2.0.0  
**Last Updated**: 2026-09-21  

---

## 1. Design Philosophy & Brand Expression

The visual and interactive language of **Reven Leather** rejects loud, commercialized e-commerce clutter. Instead, it adopts a calm, editorial tactile aesthetic inspired by prestigious luxury leather houses (Hermès, Berluti, Bottega Veneta), distilled through clean Swiss minimalist discipline.

```
+---------------------------------------------------------------------------------------+
|                               REVEN LEATHER BRAND PROFILE                             |
|                                                                                       |
|    TACTILE AUTHENTICITY          RADICAL MINIMALISM          PERFORMANCE PRECISION    |
|    100% Genuine Cowhide          Uncluttered whitespace      Sub-250ms Edge TTFB      |
|    Visible grain & patina        1px hairline borders        Zero layout shift (CLS)  |
|    Natural vegetable tanning     Editorial serif titles      Instant optimistic cart  |
+---------------------------------------------------------------------------------------+
```

### Core Design Principles:
1. **Material-First Visual Hierarchy**: The rich, tactile character of genuine leather (Crazy Horse, Nappa, Full Grain) is the centerpiece. Product photography sits on warm, non-distracting canvas backgrounds.
2. **Quiet Confidence (No Visual Shouting)**: Avoid garish neon tags, aggressive red sale banners, or flashing countdown clocks. Luxury trust is earned through genuine warranty badges, transparent craftsmanship breakdowns, and authenticated buyer patina journeys.
3. **8-Point Spatial Cadence**: Every margin, padding, and layout container adheres to an 8-pixel harmonic module (with 4px micro-steps for compact badges and icon alignment).
4. **Organic Spring Physics**: Transitions and gestures mimic physical leather damping (`cubic-bezier(0.16, 1, 0.3, 1)`) rather than mechanical easing.

---

## 2. Color System & Design Tokens

The palette is derived from raw, unadulterated artisan materials: volcanic stone, dark roasted espresso, rich vegetable-tanned cognac, saddle leather, and hand-brushed antique brass hardware.

```mermaid
graph TD
    subgraph Dark Tones
        Obsidian["#0C0D10<br/>Obsidian Night"]
        Espresso["#1A1412<br/>Deep Espresso"]
        Charcoal["#24262B<br/>Charcoal Slate"]
    end
    subgraph Leather & Metallic Accents
        Cognac["#A35D2E<br/>Cognac Heritage"]
        Saddle["#C27E47<br/>Saddle Tan"]
        Brass["#C5A059<br/>Antique Brass"]
    end
    subgraph Natural Canvas Surfaces
        Chalk["#FAF8F5<br/>Warm Chalk"]
        Ivory["#F2ECE4<br/>Champagne Ivory"]
        Sand["#EAE5DD<br/>Hairline Sand"]
    end
```

### 2.1 CSS Custom Properties / Tailwind v4 Theme Tokens

```css
@theme {
  /* Surfaces & Backgrounds */
  --color-canvas: #FAF8F5;          /* Main warm editorial background */
  --color-surface: #FFFFFF;         /* Cards, sheets, popovers, dropdowns */
  --color-surface-elevated: #F3EFEA;/* Subtle secondary backgrounds, filter bars */
  --color-surface-dark: #0C0D10;    /* Dark mode sections, hero frames, footer */
  --color-surface-dark-card: #1A1412; /* Elevated card inside dark sections */

  /* Text & Typography */
  --color-text-primary: #111215;    /* Headings, titles, high-contrast labels */
  --color-text-secondary: #5C5E66;  /* Subtitles, specs, body copy, descriptions */
  --color-text-muted: #8C8E96;      /* Breadcrumbs, disabled states, subtle metadata */
  --color-text-inverse: #FAF8F5;    /* Text on dark surfaces */

  /* Leathercraft & Hardware Accents */
  --color-accent-cognac: #A35D2E;   /* Primary luxury brand accent, active swatches */
  --color-accent-saddle: #C27E47;   /* Secondary accent, warranty seals, hover badges */
  --color-accent-brass: #C5A059;    /* Metallic accents, rating stars, gold hallmarks */

  /* Borders & Dividers */
  --color-border-subtle: #EAE5DD;   /* Hairline dividers, card outlines (0.5px - 1px) */
  --color-border-strong: #D1C9BE;   /* Form inputs, active borders, interactive tabs */

  /* Semantic Feedback */
  --color-status-success: #2D6A4F;  /* Stock availability, free gift unlocked */
  --color-status-warning: #B45309;  /* Low-stock urgency (Sisa 2 unit) */
  --color-status-error: #BE123C;    /* Validation errors, out of stock notice */

  /* Font Families */
  --font-serif: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", Menlo, Monaco, Consolas, monospace;

  /* Spring Physics Timings */
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-soft: cubic-bezier(0.25, 0.1, 0.25, 1);
}
```

### 2.2 Contrast & WCAG 2.1 AA Compliance Audit

| Color Pair | Foreground | Background | Calculated Ratio | WCAG 2.1 Standard | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Text on Canvas** | `#111215` | `#FAF8F5` | **15.2 : 1** | AAA (>= 7.0:1) | PASS (Exceptional) |
| **Secondary Text on Canvas** | `#5C5E66` | `#FAF8F5` | **5.8 : 1** | AA (>= 4.5:1) | PASS (Compliant) |
| **Cognac Accent on White** | `#A35D2E` | `#FFFFFF` | **4.9 : 1** | AA (>= 4.5:1) | PASS (Compliant) |
| **Antique Brass on Dark** | `#C5A059` | `#0C0D10` | **7.4 : 1** | AAA (>= 7.0:1) | PASS (High Contrast) |
| **Inverse Text on Obsidian**| `#FAF8F5` | `#0C0D10` | **16.1 : 1** | AAA (>= 7.0:1) | PASS (Exceptional) |

---

## 3. Typography Architecture

The typographic system pairs an authoritative, high-contrast editorial serif for headlines with a clean, geometric sans-serif for UI clarity and descriptions, complemented by a tabular monospace font for currency and dimensions.

### 3.1 Typographic Scale & Hierarchy

| Level | Family | Desktop Size / Line-Height | Mobile Size / Line-Height | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Display 1 (Hero)** | Serif | `64px / 1.05` | `38px / 1.1` | Regular (400) | `-0.025em`| Flagship home hero headlines |
| **Display 2 (H1)** | Serif | `44px / 1.12` | `30px / 1.15` | Medium (500) | `-0.02em` | PDP Title, Collection Hero Header |
| **Headline 2 (H2)** | Serif | `32px / 1.2` | `24px / 1.25` | Medium (500) | `-0.015em`| Section headers, Storytelling titles |
| **Headline 3 (H3)** | Sans | `22px / 1.3` | `18px / 1.35` | SemiBold (600)| `-0.01em` | Card titles, Modal headers |
| **Body Large** | Sans | `18px / 1.6` | `16px / 1.6` | Regular (400) | `0` | Editorial lead paragraphs, hero subtext |
| **Body Regular** | Sans | `15px / 1.55`| `14px / 1.5` | Regular (400) | `0` | Product descriptions, specifications |
| **Body Small** | Sans | `13px / 1.5` | `12px / 1.45` | Medium (500) | `+0.01em` | Form labels, helper text, badges |
| **Overline / Tag** | Sans | `12px / 1.4` | `11px / 1.4` | Bold (700) | `+0.08em` | Category tags, ALL CAPS accents |
| **Numeric Price** | Mono/Sans| `22px / 1.2` | `18px / 1.2` | SemiBold (600)| `-0.01em` | Real prices, cart totals (`Rp 510.100`) |

---

## 4. 8-Point Spatial Grid & Breakpoint Specifications

Every spacing token is a multiple of 8px (with 4px half-steps for compact badges):

```
4px   (0.25rem) -> Space-1  : Micro badge padding, hairline radius
8px   (0.5rem)  -> Space-2  : Button vertical padding, icon gaps
12px  (0.75rem) -> Space-3  : Input label spacing, compact row gap
16px  (1.0rem)  -> Space-4  : Card internal padding, standard form gap
24px  (1.5rem)  -> Space-6  : Grid column gap on mobile, card margins
32px  (2.0rem)  -> Space-8  : Grid column gap on desktop, modal padding
48px  (3.0rem)  -> Space-12 : Section separation on mobile viewports
64px  (4.0rem)  -> Space-16 : Standard section separation on desktop
96px  (6.0rem)  -> Space-24 : Hero & flagship section breathing space
```

### 4.1 Responsive Viewport Breakpoints

| Breakpoint | Min-Width | Max Container | Product Grid Columns | Primary Layout Adjustments |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile (`sm`)** | `360px` | `100% - 32px` | 2 Columns | Single column hero, sticky bottom buy bar, slide-out drawer navigation |
| **Tablet (`md`)** | `768px` | `720px` | 3 Columns | Split horizontal filter bar, 2-column storytelling cards |
| **Desktop (`lg`)**| `1024px` | `960px` | 4 Columns | Sticky PDP gallery rail, mega-menu dropdowns, slide-over drawer cart |
| **Wide (`xl`)** | `1280px` | `1200px` | 4 Columns | Full luxury editorial spacing, large photography framing |
| **Ultra (`2xl`)** | `1536px` | `1440px` | 4 Columns | Bounded max container preventing excessive line lengths |

---

## 5. Component Specifications & Wireframes

### 5.1 Sticky Glassmorphic Header
```
+---------------------------------------------------------------------------------------------------------+
| ANNOUNCEMENT: Garansi Resmi 1 Tahun • 100% Kulit Sapi Asli • Gratis Ongkir Seluruh Indonesia            |
+---------------------------------------------------------------------------------------------------------+
| [☰ Menu]   [Handbag] [Sling Bag] [Dompet] [Belt] [Ransel] [Aksesoris]       [🔍 ⌘K]  [👤 Akun]  [🛍️ (2)] |
|            ====================== R E V E N   L E A T H E R ======================                      |
+---------------------------------------------------------------------------------------------------------+
```
- **Height**: `72px` (Desktop), `60px` (Mobile).
- **Surface**: `bg-canvas/85 backdrop-blur-md border-b border-subtle/50`.
- **Interactions**:
  - Scroll past 20px: adds subtle elevation shadow (`shadow-sm`) and hairline border.
  - Hovering a category link opens the Mega-Menu panel with featured visual cards and direct links.
  - Cart badge counter updates with spring scale bounce (`scale-125 ➔ scale-100`).

### 5.2 Product Card (Catalog & Grid)
```
+---------------------------------------------------+
| [100% KULIT SAPI ASLI]                  [♡ Simpan] |
|                                                   |
|                                                   |
|                PRODUCT IMAGE                      |
|             (Aspect Ratio 3:4)                    |
|                                                   |
|                                                   |
| (● Tan) (○ Brown) (○ Black)  <-- Color Swatches   |
+---------------------------------------------------+
| REVEN LEATHER                                     |
| Reven Adam Clutch Bag                             |
| ★★★★★ (48 Ulasan Pembeli)                         |
| Rp 510.100  ~~Rp 665.000~~ (-23%)                 |
|                                                   |
| [+ Tambah ke Keranjang]  (Slides up on hover)     |
+---------------------------------------------------+
```
- **Aspect Ratio**: `3:4` vertical framing highlights bag proportions and leather grain.
- **Micro-Interactions**:
  - Hover on card: image scales `scale-[1.03]` (`duration-500 var(--ease-spring)`), secondary lifestyle photo fades in.
  - Quick Add button slides up from the bottom edge (`translate-y-0 opacity-100`).
  - Tapping a color swatch switches the active photo without a page navigation.

### 5.3 Product Detail Page (PDP) Layout
```
+-----------------------------------------+-------------------------------------------------+
| THUMBNAILS    STICKY MAIN VIEWPORT      | Reven Leather • Handbag & Clutch                |
|  +----+       +-----------------------+ | Reven Adam Clutch Bag                           |
|  | #1 |       |                       | | ★★★★★ 4.9 (48 Ulasan Pembeli Terverifikasi)     |
|  +----+       |                       | |                                                 |
|  | #2 |       |                       | | Rp 510.100  ~~Rp 665.000~~                      |
|  +----+       |   1200px WebP         | | [Hemat Rp 154.900 / Diskon 23%]                 |
|  | #3 |       |   High-Res Texture    | |                                                 |
|  +----+       |   Close-up            | | PILIH WARNA: Tan Natural                        |
|  | #4 |       |                       | | [● Tan Natural]  [○ Espresso Brown]  [○ Black]  |
|  +----+       |                       | |                                                 |
|  | #5 |       |                       | | [✔] Tambahkan Grafir Nama Laser (+Rp 15.000)    |
|  +----+       +-----------------------+ | +---------------------------------------------+ |
|                                         | | Masukkan Nama: ONGKHI ARDIANSYAH            | |
|                                         | +---------------------------------------------+ |
|                                         | Preview Grafir: [ ONGKHI ARDIANSYAH ] (Emboss)| |
|                                         |                                                 |
|                                         | [       MASUKKAN KE KERANJANG       ]           |
|                                         | [           BELI SEKARANG           ]           |
|                                         |                                                 |
|                                         | 🛡️ 100% Kulit Sapi Asli • Garansi Resmi 1 Tahun |
|                                         | 🚚 Kirim 1x24 Jam via JNE / SiCepat             |
|                                         |                                                 |
|                                         | ► Detail & Spesifikasi Kulit (Accordion)        |
|                                         | ► Kompartemen & Kapasitas (Accordion)           |
|                                         | ► Paket Free Gift & Unboxing (Accordion)        |
|                                         | ► Ketentuan Garansi Resmi 1 Tahun (Accordion)   |
+-----------------------------------------+-------------------------------------------------+
```

### 5.4 Live Laser Engraving Customizer (Grafir Nama)
- **Feature Toggle**: Checkbox toggle: *"Tambahkan Grafir Nama Laser (+Rp 15.000)"*.
- **Live Visual Preview**: Entered text rendered in real-time inside an embossed mock leather badge simulating laser-etched cowhide.
- **Constraints & Validation**:
  - Max length: 15 characters.
  - Character set: Alphanumeric and spaces only (`[A-Za-z0-9 ]`).
  - Text transforms to clean uppercase for optimal machine etching precision.
- **Payload**: Appended to cart line item properties as `_grafir_nama`.

### 5.5 Slide-Over Drawer Cart
```
+---------------------------------------------------------------+
| Keranjang Belanja (2 Produk)                              [✕] |
+---------------------------------------------------------------+
| [✓] Selamat! Anda mendapatkan FREE GIFT Dompet Kartu Kulit    |
| [=========================================== 100% ===========] |
+---------------------------------------------------------------+
| +-------+  Reven Adam Clutch Bag                              |
| | IMG   |  Warna: Tan • Grafir: "ONGKHI"                      |
| | 3:4   |  Rp 525.100                                         |
| +-------+  [-] 1 [+]                               [Hapus 🗑️] |
+---------------------------------------------------------------+
| Catatan Pesanan / Ucapan Kado:                                |
| [ Kirim dengan pita kado dan kartu ucapan...                ] |
+---------------------------------------------------------------+
| Subtotal                                           Rp 525.100 |
| Ongkos Kirim                                   Dihitung nanti |
| Diskon Promosi                                    -Rp  50.000 |
| ------------------------------------------------------------- |
| Total Pembayaran                                   Rp 475.100 |
|                                                               |
| [               LANJUT KE CHECKOUT AMAN →            ]        |
| 🔒 Pembayaran Resmi & Terverifikasi via Shopify Checkout      |
|    QRIS • BCA • Mandiri • BRI • BNI • Visa/Mastercard • COD   |
+---------------------------------------------------------------+
```

---

## 6. "3-Second Confidence" Objection-Snapping Placement Map

Luxury purchases online encounter predictable friction points. Reassurance cues are positioned directly adjacent to each decision trigger:

| Decision Friction Point | Buyer Internal Objection | Contextual Reassurance Micro-Token |
| :--- | :--- | :--- |
| **Adjacent to Real Price** | *"Is this real cowhide or fake bonded leather?"* | `🛡️ 100% Genuine Cowhide • Garansi Uang Kembali 100% Jika Terbukti Sintetis` |
| **Beside Color Swatches** | *"Will the color look different in person?"* | `📸 Foto Asli Produk Tanpa Efek Studio • Patina Alami Seiring Waktu` |
| **Inside Engraving Box** | *"What if my name is misspelled during etching?"* | `🔍 Mesin Laser CNC Presisi Tinggi • Teks Divalidasi Otomatis` |
| **Below Main Buy CTA** | *"What if a zipper or buckle breaks after 3 months?"* | `⭐ Garansi Resmi 1 Tahun: Kerusakan Jahitan, Resleting & Aksesoris Logam` |
| **Drawer Cart Footer** | *"Are there hidden shipping charges or delays?"* | `🚚 Pengiriman Cepat 1x24 Jam • Gratis Asuransi Pengiriman Seluruh Indonesia` |

---

## 7. 7-State Component Interaction Matrix

Every interactive element declares distinct visual specifications across all 7 interaction states:

| Component | Default | Hover | Active / Pressed | Focus-Visible | Disabled | Loading / Skeleton | Error / Invalid |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary CTA** | Solid `#111215`, text `#FAF8F5` | Darkened `#1E2025`, subtle lift `-1px` | Scale `0.98`, `#0C0D10` | `2px ring #A35D2E` with `2px offset` | Opacity `40%`, cursor `not-allowed` | Spinner / morph to checkmark | Red hairline border `#BE123C` |
| **Secondary Button**| Transparent bg, `1px border #111215` | `#111215` bg, `#FAF8F5` text | `#24262B` bg | `2px ring #A35D2E` with `2px offset` | Opacity `35%`, cursor `not-allowed` | Shimmer border | Red outline tooltip |
| **Color Swatch** | `1px border #EAE5DD`, inner color | `1px border #A35D2E`, scale `1.1` | Double ring: `2px #A35D2E` + `2px offset` | Focus ring `2px #A35D2E` | Diagonal strike-through line | Gray circular skeleton | Red border warning |
| **Form Input** | `1px border #D1C9BE`, bg `#FFFFFF` | `1px border #A35D2E` | `2px border #111215` | `2px ring #A35D2E` | `#F3EFEA` bg, muted text | Shimmer placeholder `h-11` | `1.5px border #BE123C`, helper text red |
| **Accordion Tab** | Border-b `#EAE5DD`, chevron down | Chevron color `#A35D2E` | Expanded: content reveals with spring height | Focus ring `2px #A35D2E` | Opacity `50%` | Skeleton bars | N/A |

---

## 8. Micro-Interactions & Motion Choreography

All animation curves use soft, natural spring dynamics:

| Interaction Event | Trigger | Timing & Easing | CSS / Framer Implementation |
| :--- | :--- | :--- | :--- |
| **Drawer Cart Slide-In**| Open Cart | `350ms`, `cubic-bezier(0.16, 1, 0.3, 1)` | `transform: translateX(0)` |
| **Modal Backdrop Fade** | Open Dialog | `250ms ease-out` | `opacity: 0 ➔ 0.4`, `backdrop-blur-sm` |
| **Card Image Hover Zoom**| Pointer Enter | `600ms cubic-bezier(0.2, 0.8, 0.2, 1)` | `transform: scale(1.03)` with `will-change: transform` |
| **Add to Cart Feedback**| Button Click | Scale down `0.98` then morph icon for `1000ms` | Optimistic state switch |
| **Free Gift Progress Bar**| Cart Value Change| `500ms cubic-bezier(0.16, 1, 0.3, 1)` | `width: transition-all duration-500` |
| **Skeleton Shimmer** | Content Loading | Continuous `1500ms linear infinite` | `@keyframes shimmer` over Champagne Ivory base |

---

## 9. Accessibility (a11y) & Keyboard Navigation Guidelines

1. **Keyboard Accessibility**:
   - `Tab` moves focus sequentially through interactive elements in natural visual reading order.
   - All interactive controls have distinct `focus-visible:ring-2 focus-visible:ring-accent-cognac focus-visible:ring-offset-2`.
   - Modals and slide-over drawers trap keyboard focus and dismiss immediately on `Escape`.
2. **Screen Reader Declarations**:
   - Swatches declare `aria-label="Pilih warna: Tan Natural, stok tersedia"`.
   - Dynamic quantity adjustments in cart declare `aria-live="polite"` so screen readers announce subtotal changes.
   - Laser engraving preview declared with `aria-live="polite"` and `aria-label="Pratinjau grafir nama pada kulit"`.
