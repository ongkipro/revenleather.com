# 📌 Operational Status & Release Truth (STATUS.md)
## Project: Reven Leather Headless E-Commerce Flagship (`revenleather.com`)

**Status**: 🟢 **Production Live — Oxygen Deployed & Direct Shopify Synced**  
**Production URL**: [https://revenleather.com](https://revenleather.com) • [https://revenleather.id](https://revenleather.id) • [https://revenleather.com/ar](https://revenleather.com/ar)  
**Shopify Core Store**: `euzdfv-ur.myshopify.com` (`gid://shopify/HydrogenStorefront/1000180487`)  
**Hosting / Runtime**: Shopify Oxygen Edge Runtime (Global V8 Isolates)  
**Last Updated**: 2026-11-05  
**Canonical Spec Authority**: [PRD.md](PRD.md) • [DESIGN.md](DESIGN.md) • [TASKS.md](TASKS.md)

---

## 1. System Health & Verification Truth

| Verification Vector | Target Standard | Executed Check | Current Status |
| :--- | :--- | :--- | :--- |
| **GraphQL Codegen** | 100% synced `storefrontapi.generated.d.ts` | `pnpm run codegen` | 🟢 **PASS** |
| **TypeScript Typecheck** | 0 compilation errors across routes & components | `pnpm run typecheck` | 🟢 **PASS (0 errors)** |
| **Standard Shopify Routes** | All standard Hydrogen routes verified | `shopify hydrogen check routes` | 🟢 **PASS** |
| **Production Build** | Rolldown/Vite client + Oxygen worker SSR bundle (`922 kB` / `261 kB` gzip) | `pnpm run build` | 🟢 **PASS (Clean Bundle)** |
| **Lighthouse / PageSpeed** | Mobile & Desktop Performance, Accessibility, Best Practices, SEO | Lighthouse 13.1.0 (`/` + `/products/*` + `/collections/all`) | 🟢 **98–100 Perf / 100 A11y / 100 BP / 100 SEO** |
| **Direct Shopify Data Sync** | Products, Collections, Menus, Pages, Policies, Blogs, Sitemap queried live from Storefront API | Live Storefront API `@inContext(country, language)` | 🟢 **PASS (Zero Hardcoded Content Fallbacks)** |
| **Multi-Market i18n & Currency** | Local IDR on `ID`, Global multi-currency (`USD`, `AED`, `SAR`, `EUR`, `GBP`, `SGD`, `AUD`, `MYR`, `JPY`) via Shopify Markets | Live Storefront API (`EN`, `ID`, `AR`) | 🟢 **PASS** |
| **Dual Domain + Subfolder SEO** | Indonesia: `revenleather.id` (`id` / `id-ID`) • Global: `revenleather.com` (`en` / `x-default`) • Arabic: `revenleather.com/ar` (`ar`, `dir="rtl"`) | Live production SSR canonical + hreflang cluster audit | 🟢 **PASS** |
| **Checkout Handoff** | All markets hand off via `checkout.revenleather.com` with synced `buyerIdentity.countryCode` | `formatCheckoutUrl` + `cart.updateBuyerIdentity` | 🟢 **PASS** |

---

## 2. Direct Shopify Storefront API Architecture

- **Root Navigation & Collections (`app/root.tsx`)**: Queries `collections(first: 20)` and `headerMenu: menu(handle: "main-menu")` directly from Shopify Storefront API with `@inContext(country: $country, language: $language)` and `storefront.CacheLong()`.
- **Collections Routes (`app/routes/collections._index.tsx`, `app/routes/collections.$handle.tsx`)**: Fetches collection titles, descriptions, images, product counts, and SEO metadata (`collection.seo.title`, `collection.seo.description`) directly from Shopify Storefront API.
- **Product Detail Route (`app/routes/products.$handle.tsx`)**: Prioritizes `product.seo.title` and `product.seo.description` directly from Shopify Storefront API across `EN`, `ID`, and `AR`.
- **Institutional Pages (`app/routes/pages.$handle.tsx`)**: Renders `page.title`, `page.body`, and `page.seo` directly from Shopify Storefront API (`about-us`, `our-heritage`, `materials-craftsmanship`, `warranty`, `contact-us`, `leather-care`, `faq`, `bespoke-corporate`, `shipping`, `data-sharing-opt-out`) with legacy Indonesian slug redirects (`kisah-kami` -> `our-heritage`, etc.).
- **Store Policies (`app/routes/policies.$handle.tsx`)**: Renders `shop.privacyPolicy`, `shop.termsOfService`, `shop.refundPolicy`, and `shop.shippingPolicy` directly from Shopify Storefront API.
- **Dynamic XML Sitemap (`app/routes/sitemap[.]xml.tsx`)**: Queries live `products(first: 250)`, `collections(first: 50)`, `pages(first: 50)`, and `blog(handle: "jurnal").articles(first: 100)` directly from Shopify Storefront API.

---

## 3. Codebase Hygiene & Repository Cleanup

- Removed obsolete local migration dumps (`images/`, `data/`, `content/`, `scripts/`, `docs/`, `SYSTEM-MAP.md`), eliminating ~260 MB (2,120+ unused files) from repository tracking.
- Removed hardcoded `app/lib/navigation.ts` and over 1,100 lines of hardcoded page/policy fallback HTML in `app/routes/pages.$handle.tsx` and `app/routes/policies.$handle.tsx`.
- Removed dead components (`AccountDashboard.tsx`, `CraftsmanshipSection.tsx`, `BottomNav.tsx`, `Heading.tsx`, `Image.tsx`, `Text.tsx`), duplicate assets in `public/`, and unused npm dependencies (`@radix-ui/react-tabs`, `graphql-tag`, `react-router-dom`).
- Flattened `/home/ongki/Documents/Shopify/Reven Leather` so the Hydrogen codebase sits directly at the project root and is linked via `.shopify/project.json` to `euzdfv-ur.myshopify.com` (`ongki.pro ENGINE`).
