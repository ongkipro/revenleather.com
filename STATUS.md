# 📌 Operational Status & Release Truth (STATUS.md)
## Project: Reven Leather Headless E-Commerce Flagship (`revenleather.com`)

**Status**: 🟢 **Production Live — Oxygen Deployed & Direct Shopify Synced**  
**Production URL**: [https://revenleather.com](https://revenleather.com) • [https://revenleather.id](https://revenleather.id) • [https://revenleather.com/ar](https://revenleather.com/ar)  
**Shopify Core Store**: `euzdfv-ur.myshopify.com` (`gid://shopify/HydrogenStorefront/1000180487`)  
**Hosting / Runtime**: Shopify Oxygen Edge Runtime (Global V8 Isolates)  
**Last Updated**: 2027-01-02  
**Next verified action**: Verify `META_CAPI_ACCESS_TOKEN` deduplication in Meta Events Manager **Test Events** for dataset `29650993914561503` (Browser + Server) and verify Commerce Manager Event Source links for Global catalog `1566493355290296` + Malaysia catalog `2220988508528245` before launching `RVN Malaysia 2`; TASK-70 — place one real order with paid engraving; TASK-65 — check the live store on a real iPhone.  
**Canonical Spec Authority**: [PRD.md](PRD.md) • [DESIGN.md](DESIGN.md) • [TASKS.md](TASKS.md) • [CODEMAP.md](CODEMAP.md)

---

## 1. System Health & Verification Truth

| Verification Vector | Target Standard | Executed Check | Current Status |
| :--- | :--- | :--- | :--- |
| **GraphQL Codegen** | 100% synced `storefrontapi.generated.d.ts` | `pnpm run codegen` | 🟢 **PASS** |
| **TypeScript Typecheck** | 0 compilation errors across routes & components | `pnpm run typecheck` | 🟢 **PASS (0 errors)** |
| **Standard Shopify Routes** | All standard Hydrogen routes verified | `shopify hydrogen check routes` | 🟢 **PASS** |
| **Production Build** | Rolldown/Vite client + Oxygen worker SSR bundle (`922 kB` / `261 kB` gzip) | `pnpm run build` | 🟢 **PASS (Clean Bundle)** |
| **Lighthouse / PageSpeed** | Mobile & Desktop Performance, Accessibility, Best Practices, SEO | Lighthouse 13.1.0 (`/` + `/products/*` + `/collections/all`); Lighthouse 13.9.1 mobile on `/lp/khalid-pouch` direct `.id` (2027-01-02, post-`46421a1`) | 🟢 Storefront 98–100 Perf / 100 A11y / 100 BP / 100 SEO · LP direct `.id`: **92 Perf (FCP 1.0 s, LCP 3.4 s, TBT 0 ms, CLS 0.001, TTI 1.0 s, SI 2.1 s) / 100 A11y / 77 BP (3P Meta/Google cookies) / 100 SEO** · `check-page.mjs`: **0 FAIL, 0 WARN** (`.com` & `.id`) |
| **Direct Shopify Data Sync** | Products, Collections, Menus, Pages, Policies, Blogs, Sitemap queried live from Storefront API | Live Storefront API `@inContext(country, language)` | 🟢 **PASS (Zero Hardcoded Content Fallbacks)** |
| **Markets, prices & shipping** | `indonesia` (ID, IDR fixed from reven.id, Rp 20.000, free ≥ Rp 1.300.000) • `international` + `arabic` (USD = IDR × 3, local currency, USD 1.99, free ≥ USD 85) • `united-states` (USD × 1.25, USD 1.99, free ≥ USD 85) | Admin API + Storefront cart quotes (ID, US, MY, SA, GB) and live SSR prices on 2026-11-09 | 🟢 **PASS (live, commit `431fcc6`)** |
| **Dual Domain + Subfolder SEO** | Indonesia: `revenleather.id` (`id` / `id-ID`) • Global: `revenleather.com` (`en` / `x-default`) • Arabic: `revenleather.com/ar` (`ar`, `dir="rtl"`) | Live production SSR canonical + hreflang cluster + localized JSON-LD audit across 24/24 URLs | 🟢 **PASS** |
| **Native Shopify Analytics** | `<Analytics.Provider>` + `getShopAnalytics` → Shopify analytics (`monorail-edge` produce_batch) | Live browser check 2026-11-09 | 🟢 **PASS** |
| **Meta / Google storefront ad events** | PageView/ViewContent/Search/AddToCart to CV Teman **Reven Global** dataset `29650993914561503` (BM `699276465563281`, replaces Numa Skin `981684074759670`) as Pixel + server CAPI (`/api/meta-events`, hashed ISO-2 `country`), scheduled MYR feed `/feeds/meta-my.csv` (Malaysia catalog `2220988508528245`, Global Shopify-sync catalog `1566493355290296`), and Google `GT-MBGGB72P` + `AW-18289394255` | Live Playwright check 2027-01-02: `.com` & `.id` load `signals/config/29650993914561503` (200, 0 console errors/warnings, `/api/meta-events` 204); `checkout.revenleather.com` Web Pixel reports `pixel_id: 29650993914561503` with `facebookCapiEnabled: true` (0 refs to `981684074759670`); `/feeds/meta-my.csv` returns 200 (215 MYR rows, 208 `?variant=` deep links, 0 `grafir-nama`). CAPI token acceptance requires Meta Events Manager **Test Events** | 🟢 **PASS storefront & checkout (CAPI token & catalog links need Meta UI check)** |
| **Checkout Handoff** | All markets hand off via `checkout.revenleather.com` with synced `buyerIdentity.countryCode` | `formatCheckoutUrl` + `cart.updateBuyerIdentity` | 🟢 **PASS** |

---

## 2. Direct Shopify Storefront API Architecture

- **Root Navigation & Collections (`app/root.tsx`)**: Queries `collections(first: 20)` and `headerMenu: menu(handle: "main-menu")` directly from Shopify Storefront API with `@inContext(country: $country, language: $language)` and `storefront.CacheLong()`.
- **Collections Routes (`app/routes/collections._index.tsx`, `app/routes/collections.$handle.tsx`)**: Fetches collection titles, descriptions, images, product counts, and SEO metadata (`collection.seo.title`, `collection.seo.description`) directly from Shopify Storefront API without length truncation filters.
- **Product Detail Route (`app/routes/products.$handle.tsx`)**: Prioritizes `product.seo.title` and `product.seo.description` directly from Shopify Storefront API across `EN`, `ID`, and `AR`.
- **Landing pages (`app/routes/lp.$handle.tsx`)**: 34 products at `/lp/<handle>`, English on `.com`, Indonesian on `.id`, none in Arabic; price and variants live from Shopify, then straight to Shopify checkout (TASK-69). Same price as the product page; on all but Bilfold name engraving is free (TASK-74).
- **Name engraving (`app/lib/engraving.ts`)**: free, up to 24 characters, on the 33 models tagged `engraving-included`, whose price covers it; the paid add-on, product `grafir-nama`, as a nested cart line under its piece, priced per market in Shopify; stays for a model without the tag; prices in [PRICING.md](PRICING.md) (TASK-75).
- **Institutional Pages (`app/routes/pages.$handle.tsx`)**: Renders `page.title`, `page.body`, and `page.seo` directly from Shopify Storefront API (`about-us`, `our-heritage`, `materials-craftsmanship`, `warranty`, `contact-us`, `leather-care`, `faq`, `bespoke-corporate`, `shipping`, `data-sharing-opt-out`) with legacy Indonesian slug redirects (`kisah-kami` -> `our-heritage`, etc.).
- **Legal pages (`/pages/privacy`, `/pages/terms`, `/pages/returns`)**: text from Shopify Admin > Settings > Policies through `app/lib/legal-pages.ts`; shipping is the Shopify page `/pages/shipping`. `/policies/*` answers 301 to these pages, because checkout links there.
- **Dynamic XML Sitemap (`app/routes/sitemap[.]xml.tsx`)**: Queries live `products(first: 250)`, `collections(first: 50)` and `pages(first: 50)`; answers 503 instead of a partial sitemap when the API fails. Journal URLs redirect to home and are not listed.

---

## 3. Native Shopify Analytics & Facebook/Meta App Sync

- **Root Analytics Provider (`app/root.tsx`)**: Uses `getShopAnalytics({ storefront, publicStorefrontId: env.PUBLIC_STOREFRONT_ID })` and wraps the app in `<Analytics.Provider cart={activeCart} shop={data.shop} consent={data.consent}>`.
- **Standard Route Events**:
  - `app/routes/products.$handle.tsx`: `<Analytics.ProductView>` (`product_viewed`)
  - `app/routes/collections.$handle.tsx`: `<Analytics.CollectionView>` (`collection_viewed`)
  - `app/routes/cart.tsx`: `<Analytics.CartView />` (`cart_viewed`)
  - `app/routes/search.tsx`: `<Analytics.SearchView>` (`search_submitted`)
- **Cart GraphQL Fragment (`app/lib/fragments.ts`)**: Includes `updatedAt`, `merchandise.sku`, and `merchandise.product.productType` required by Hydrogen `CartAnalytics` to automatically emit `cart_updated` / `product_added_to_cart` to Shopify Customer Events and the **Facebook & Instagram by Meta** Shopify App.
- **First-Party Attribution Persistence (`app/lib/analytics.ts`)**: After marketing consent, writes `_fbp`, `_fbc`, `_gcl_aw`, `_fbclid`, `_gclid`, `_gbraid`, `_wbraid`, `_ttclid`, `_utm_*`, `_landing_page`, `_landed_at` as hidden cart attributes on every cart mutation (verified live 2026-11-09 on a revenleather.id cart).
- **Known limit**: `revenleather.id` has no checkout subdomain on the same root domain, so `.id` browser cookies do not reach `checkout.revenleather.com`; Indonesian attribution relies on the cart attributes.
- **Content Security Policy (`app/entry.server.tsx`)**: Whitelists `https://connect.facebook.net` and `https://www.facebook.com` in `script-src`, `connect-src`, and `img-src`.

---

## 4. Codebase Hygiene & Repository Cleanup

- Removed obsolete local migration dumps (`images/`, `data/`, `content/`, `scripts/`, `docs/`, `SYSTEM-MAP.md`, since replaced by [CODEMAP.md](CODEMAP.md)), eliminating ~260 MB (2,120+ unused files) from repository tracking.
- Removed hardcoded `app/lib/navigation.ts` and over 1,100 lines of hardcoded page/policy fallback HTML in `app/routes/pages.$handle.tsx` and `app/routes/policies.$handle.tsx`.
- Removed dead components (`AccountDashboard.tsx`, `CraftsmanshipSection.tsx`, `BottomNav.tsx`, `Heading.tsx`, `Image.tsx`, `Text.tsx`), duplicate assets in `public/`, and unused npm dependencies (`@radix-ui/react-tabs`, `graphql-tag`, `react-router-dom`).
- Flattened `/home/ongki/Documents/Shopify/Reven Leather` so the Hydrogen codebase sits directly at the project root and is linked via `.shopify/project.json` to `euzdfv-ur.myshopify.com` (`ongki.pro ENGINE`).

---

## 5. Release & Update Log

| Commit | Summary | Oxygen Deployment Run |
| :--- | :--- | :--- |
| `4d3bb68` | **Perf & A11y**: Preload hero LCP (`fetchPriority="high"`), defer journal cards (`loading="lazy"`), cache root layout with `CacheLong()`, fix WCAG AA contrast (`#8E6516`), achieving Lighthouse 98–100/100 Performance & 100/100 Accessibility/Best Practices/SEO. | `24029255005` (🟢 SUCCESS) |
| `791632e` | **Cleanup & Direct Shopify Sync**: Delete ~260 MB (`2,120+` files) of local migration dumps (`images/`, `data/`, `content/`, `scripts/`, `docs/`) and sync collections, navigation menus, pages, policies, and XML sitemap directly from Shopify Storefront API. | `24032846041` / `42025637373` (🟢 SUCCESS) |
| `5f15a92` | **Multi-Market i18n Resolution**: Prevent Indonesian geo-IP headers (`country = 'ID'`) from overriding `EN` (`revenleather.com`) and `AR` (`revenleather.com/ar`) Storefront API `@inContext` language resolution; align route `meta` checks to `data?.locale?.language`. | `42026427864` (🟢 SUCCESS) |
| `eb39c83` | **Multi-Language SEO (`EN`, `ID`, `AR`)**: Remove character-length truncation filters (`45–65` / `120–158` chars) that dropped valid `AR` and `ID` Shopify SEO fields; localize `cart.tsx`, `search.tsx`, and JSON-LD schemas across `EN`, `ID`, and `AR`. | `42029790282` (🟢 SUCCESS) |
| `3024d32` & `cfd137a` | **Native Shopify Analytics & Meta App Sync**: Wire `getShopAnalytics` and `<Analytics.Provider>` + `<Analytics.ProductView>` / `<Analytics.CollectionView>` / `<Analytics.CartView>` / `<Analytics.SearchView>` to sync directly with Shopify Customer Events and the official Facebook & Instagram by Meta App (Web Pixels + Server-side CAPI), plus first-party `_fbp`/`_fbc` cart attribute forwarding. | `42035749908` (🟢 SUCCESS) |
| `431fcc6` | **Country-locked Shopify Markets & ad signals (TASK-53)**: geo market lock + `.com`/`.id` redirect, hardcoded ID price table removed, consent-gated Meta/Google storefront events, click-ID cart attributes, Hydrogen 2026.4.8. Admin same day: market handles renamed, US market split (+25%), ID price list re-attached and synced to reven.id, shipping Rp 20.000 / USD 1.99 with free thresholds, 3 products added. | `42673118521` (🟢 SUCCESS) |
| `b76fb4f`, `119f85e` | **CSP fix for ad signals**: Meta pixel sends were all blocked by CSP (OpenBridge gateway `connect-src` *.on.aws / *.cloud.run; those hosts were removed again in TASK-63, `/tr` iframe `frame-src` www.facebook.com) and Google ccm / Merchant Center beacons too; allowed them, and stripped the cart token from AddToCart `event_id`. | 🟢 SUCCESS |
| PR #5 | **Storefront review fixes and variant photos (TASK-64, TASK-65)**: cart changes sent one at a time, notices instead of the error screen, Global Privacy Control and opt-out honoured everywhere, one Meta PageView per page, 503 during Shopify outages, relevance search, 156 variant photos, Hydrogen 2026.4.9 and React Router 7.18.8. | Runs and live evidence in PR #5 |
| `a0541c9` | **Meta Malaysia (MYR) Catalog Feed**: added scheduled CSV endpoint `/feeds/meta-my.csv` (`app/routes/feeds.meta-my[.]csv.tsx`, `app/lib/meta-catalog-feed.ts`, `scripts/check-meta-feed.ts`). | `53147855874` (🟢 SUCCESS) |
| `386ab4f` | **iOS Sticky/Drawer Polish, Reven Global Pixel & MYR Variant Deep Links**: fixed sticky buy bar focus hiding, header scroll offset, safe-area footer padding, and drawer overscroll; switched default Meta pixel to CV Teman Reven Global `29650993914561503`; hashed `country` in CAPI; added `?variant=` deep links on multi-variant MYR feed rows. | `53194987309` (🟢 SUCCESS) |
| `46421a1` | **Remove CountryPreview Bar; LP SEO & Core Web Vitals**: removed floating `CountryPreview`, kept `?country=XX` ad suppression; added `1200×630` JPEG `getOgImageUrl`, 55–70 char title / 120–155 char desc builders (all 34 LPs EN/ID tested), full OG/Twitter/`product:*` meta, `material` & hero in JSON-LD; trimmed `root.tsx` loader on `/lp/`, lazy-loaded `BuySheet`, converted eager CSS backgrounds to lazy responsive `<img>`, added `content-visibility: auto`. | `53209236662` (🟢 SUCCESS) |
