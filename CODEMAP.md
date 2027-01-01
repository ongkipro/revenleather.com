# Code Map - revenleather.com

Where each behaviour lives. Run `codemap --find <terms>`; without the tool, follow
these links and search the owner and its callers with `rg`. After a change, run
`codemap --changed <base>` and `codemap --check`.

<!-- codemap:coverage
*.md
*.ts
package.json
app/*.ts
app/*.tsx
app/routes/*.ts
app/routes/*.tsx
app/lib/*.ts
app/styles/*.css
app/components/*.tsx
app/components/*/*.tsx
design/*.md
scripts/*.ts
.github/workflows/*.yml
!CODEMAP.md
!env.d.ts
-->

<!-- codemap:inventory:start (rendered by codemap; do not edit) -->

| Coverage pattern | Members |
|---|---|
| `*.md` | 6 |
| `*.ts` | 5 |
| `package.json` | 1 |
| `app/*.ts` | 1 |
| `app/*.tsx` | 3 |
| `app/routes/*.ts` | 2 |
| `app/routes/*.tsx` | 22 |
| `app/lib/*.ts` | 30 |
| `app/styles/*.css` | 3 |
| `app/components/*.tsx` | 1 |
| `app/components/*/*.tsx` | 60 |
| `design/*.md` | 1 |
| `scripts/*.ts` | 4 |
| `.github/workflows/*.yml` | 1 |

<!-- codemap:inventory:end -->

## Quick find

- A variant shows the wrong photo or needs the colour marker: `app/lib/images.ts`, then the variant's media in Shopify Admin.
- A new colour name: `app/lib/colors.ts`, in all three languages.
- A text on screen: `app/lib/ui-strings.ts` or `app/lib/translations.ts`; pages, policies and menus come from Shopify Admin.
- Category name, text or photo: the collection in Shopify Admin; the order on home is in `CollectionsGrid.tsx`.
- A cart change that does not stick: `app/lib/cart-result.ts`, then the action in `app/routes/cart.tsx`.
- Commands: `pnpm test`, `pnpm run typecheck`, `pnpm run codegen`, `pnpm run build`. A push to `main` deploys production.

## Documents

- [README.md](README.md): project overview, live URLs, data sync.
- [PRD.md](PRD.md): requirements (REQ-n).
- [DESIGN.md](DESIGN.md): visual rules: tokens, square corners, 12 px floor, overlays, category tiles, colour marker.
- [TASKS.md](TASKS.md): task history and evidence (TASK-n).
- [STATUS.md](STATUS.md): release state and next verified action.
- [PRICING.md](PRICING.md): market prices and shipping rules.
- [brief.md](design/brief.md): UI brief: audience, primary job and action.

## Runtime and configuration

- [server.ts](server.ts): Oxygen worker entry: redirects, session, 503 headers.
- [entry.server.tsx](app/entry.server.tsx): server render and Content Security Policy.
- [root.tsx](app/root.tsx): document shell, shared loader (locale, menus, collections, cart), analytics provider, error page.
- [routes.ts](app/routes.ts): route table with the `/ar` prefix.
- [locale-layout.tsx](app/locale-layout.tsx): layout for the locale prefix.
- [vite.config.ts](vite.config.ts): build and aliases.
- [react-router.config.ts](react-router.config.ts): React Router settings.
- [package.json](package.json): scripts and pinned versions.
- [.graphqlrc.ts](.graphqlrc.ts): GraphQL codegen settings.
- [oxygen-deployment-1000180487.yml](.github/workflows/oxygen-deployment-1000180487.yml): checks, preview per pull request, production deploy on push to `main`.
- [storefrontapi.generated.d.ts](storefrontapi.generated.d.ts): generated GraphQL types; do not edit, run codegen.

## Pages

- [_index.tsx](app/routes/_index.tsx): home.
- [collections._index.tsx](app/routes/collections._index.tsx): all categories.
- [collections.$handle.tsx](app/routes/collections.$handle.tsx): product listing, filter, sort.
- [products.$handle.tsx](app/routes/products.$handle.tsx): product page: variant choice, gallery order, engraving, add to cart, buy now, JSON-LD.
- [lp.$handle.tsx](app/routes/lp.$handle.tsx): ad landing page, 480 px column, English (US) and Indonesian, canonical to the product page.
- [products._index.tsx](app/routes/products._index.tsx): redirect to the catalogue.
- [search.tsx](app/routes/search.tsx): search results.
- [cart.tsx](app/routes/cart.tsx): cart page and every cart action.
- [pages.$handle.tsx](app/routes/pages.$handle.tsx): CMS pages from Shopify.
- [policies.$handle.tsx](app/routes/policies.$handle.tsx): 301 from old policy addresses to `/pages`.
- [blogs._index.tsx](app/routes/blogs._index.tsx): redirect, no blog yet.
- [blogs.$.tsx](app/routes/blogs.$.tsx): redirect, no blog yet.
- [account._index.tsx](app/routes/account._index.tsx): hand-off to Shopify customer accounts.
- [account.$.tsx](app/routes/account.$.tsx): account hand-off.
- [account.login.tsx](app/routes/account.login.tsx): account hand-off.
- [account.authorize.tsx](app/routes/account.authorize.tsx): account hand-off.
- [account.orders.$orderId.tsx](app/routes/account.orders.$orderId.tsx): account hand-off.
- [$.tsx](app/routes/$.tsx): unknown address: 404. Shopify URL redirects run in `server.ts`.

## Endpoints

- [api.meta-events.ts](app/routes/api.meta-events.ts): server leg of the Meta events.
- [feeds.meta-my.csv.tsx](app/routes/feeds.meta-my%5B.%5Dcsv.tsx): scheduled Meta Malaysia (MYR) product catalog CSV feed.
- [api.predictive-search.ts](app/routes/api.predictive-search.ts): suggestions for the search panel.
- [sitemap.xml.tsx](app/routes/sitemap%5B.%5Dxml.tsx): sitemap with hreflang.
- [robots.txt.tsx](app/routes/robots%5B.%5Dtxt.tsx): robots.
- [favicon.ico.tsx](app/routes/favicon%5B.%5Dico.tsx): favicon.

## Cart and checkout

- [cart-result.ts](app/lib/cart-result.ts): one change at a time, expired carts, error checks.
- [use-cart.ts](app/lib/use-cart.ts): shared cart state for the drawer and `/cart`.
- [checkout-url.ts](app/lib/checkout-url.ts): hand-off to checkout.revenleather.com.
- [packing.ts](app/lib/packing.ts): gift notes for the packing team.
- [shipping.ts](app/lib/shipping.ts): free-shipping thresholds per market.
- [CartDrawer.tsx](app/components/cart/CartDrawer.tsx): cart drawer and pairings.
- [CartLineItem.tsx](app/components/cart/CartLineItem.tsx): cart row with colour chip and engraving.
- [CartMilestoneBar.tsx](app/components/cart/CartMilestoneBar.tsx): free-shipping progress.
- [CheckoutButton.tsx](app/components/cart/CheckoutButton.tsx): saves the note, then checkout.
- [OrderNotes.tsx](app/components/cart/OrderNotes.tsx): order note.
- [EmptyCartRecovery.tsx](app/components/cart/EmptyCartRecovery.tsx): quick-add rows for an empty cart.
- [CartError.tsx](app/components/cart/CartError.tsx): localized cart error.

## Product, colour and listing

- [colors.ts](app/lib/colors.ts): colour names in EN, ID and AR, chip tones and grain, colour filter.
- [images.ts](app/lib/images.ts): CDN sizes, variant photo first, list of variants without a photo (`lacksOwnPhoto`).
- [landing-bags.server.ts](app/lib/landing-bags.server.ts): short form of the landing page text for 26 bags, server only.
- [landing-content.server.ts](app/lib/landing-content.server.ts): landing page text and photos per product handle, server only.
- [engraving.ts](app/lib/engraving.ts): name engraving: free or paid per product, add-on lines, quantity sync, piece count.
- [landing-pages.ts](app/lib/landing-pages.ts): landing page types, shared labels, shipping and returns wording.
- [productDescriptionParser.ts](app/lib/productDescriptionParser.ts): Shopify description into spec sections.
- [use-visible-count.ts](app/lib/use-visible-count.ts): "load more" count that survives Back.
- [LeatherSwatch.tsx](app/components/product/LeatherSwatch.tsx): square colour chip and the "no separate photo" marker.
- [ProductCard.tsx](app/components/product/ProductCard.tsx): product card with swatches.
- [ProductGallery.tsx](app/components/product/ProductGallery.tsx): phone slider, desktop grid, zoom.
- [VariantSelector.tsx](app/components/product/VariantSelector.tsx): colour buttons.
- [BuySheet.tsx](app/components/landing/BuySheet.tsx): buy sheet: variant, quantity, engraving, summary, own cart to Shopify checkout.
- [HeroGallery.tsx](app/components/landing/HeroGallery.tsx): landing page photos: swipe track with thumbnails.
- [Reviews.tsx](app/components/landing/Reviews.tsx): genuine customer reviews on the landing page; hidden without any.
- [SaleCountdown.tsx](app/components/landing/SaleCountdown.tsx): time left until the real end of a sale.
- [LandingIcon.tsx](app/components/landing/LandingIcon.tsx): the landing page's own icon set.
- [StickyMobileBuyBar.tsx](app/components/product/StickyMobileBuyBar.tsx): phone buy bar.
- [EngravedLeather.tsx](app/components/product/EngravedLeather.tsx): a name drawn on tan leather, for the engraving section and option.
- [EngravingShowcase.tsx](app/components/product/EngravingShowcase.tsx): free engraving section of the landing and product pages: type a name, real result and laser photos.
- [LaserEngravingCustomizer.tsx](app/components/product/LaserEngravingCustomizer.tsx): name engraving option with its fee or "free".
- [ProductAccordions.tsx](app/components/product/ProductAccordions.tsx): specs and care.
- [ObjectionBadges.tsx](app/components/product/ObjectionBadges.tsx): guarantee, gift and shipping facts.
- [CategoryCard.tsx](app/components/collection/CategoryCard.tsx): category tile for home, `/collections` and the search panel.
- [ProductGrid.tsx](app/components/collection/ProductGrid.tsx): listing grid.
- [FilterDrawer.tsx](app/components/collection/FilterDrawer.tsx): filters.
- [FilterToolbar.tsx](app/components/collection/FilterToolbar.tsx): count, sort, active filters.
- [CollectionHeader.tsx](app/components/collection/CollectionHeader.tsx): listing title.
- [EmptyFilterState.tsx](app/components/collection/EmptyFilterState.tsx): no match.
- [TrustStrip.tsx](app/components/collection/TrustStrip.tsx): guarantee strip.

## Home, layout and search

- [HeroBanner.tsx](app/components/home/HeroBanner.tsx): hero video.
- [CollectionsGrid.tsx](app/components/home/CollectionsGrid.tsx): categories after the hero and their order.
- [BestsellerTabs.tsx](app/components/home/BestsellerTabs.tsx): best sellers.
- [ScrollingHeroImages.tsx](app/components/home/ScrollingHeroImages.tsx): pinned leather story in three chapters.
- [TrustBento.tsx](app/components/home/TrustBento.tsx): four craft pillars.
- [PatinaShowcase.tsx](app/components/home/PatinaShowcase.tsx): patina timeline.
- [PageLayout.tsx](app/components/layout/PageLayout.tsx): page frame and panels.
- [Header.tsx](app/components/layout/Header.tsx): header; fixed on home, sticky elsewhere.
- [MegaMenu.tsx](app/components/layout/MegaMenu.tsx): desktop menu.
- [MobileDrawer.tsx](app/components/layout/MobileDrawer.tsx): phone menu.
- [AnnouncementBar.tsx](app/components/layout/AnnouncementBar.tsx): top bar.
- [CountrySelector.tsx](app/components/layout/CountrySelector.tsx): market shown to the visitor.
- [Footer.tsx](app/components/layout/Footer.tsx): footer.
- [PageIntro.tsx](app/components/layout/PageIntro.tsx): title and lead of info and policy pages.
- [InfoLinks.tsx](app/components/layout/InfoLinks.tsx): links between related info and policy pages.
- [LegalText.tsx](app/components/layout/LegalText.tsx): legal text with a contents list.
- [SearchModal.tsx](app/components/search/SearchModal.tsx): search panel.
- [ZeroSearchResult.tsx](app/components/search/ZeroSearchResult.tsx): no result.
- [search-terms.ts](app/lib/search-terms.ts): Indonesian search words into English.
- [app.css](app/styles/app.css): design tokens, hidden scrollbars, panel motion, RTL.
- [cms.css](app/styles/cms.css): look of the Shopify page and policy HTML.
- [fonts.css](app/styles/fonts.css): font faces.

## Shared UI

- [Dialog.tsx](app/components/ui/Dialog.tsx): dialog and focus return.
- [Drawer.tsx](app/components/ui/Drawer.tsx): side panels.
- [LocaleLink.tsx](app/components/ui/LocaleLink.tsx): link that keeps `/ar`.
- [RouteError.tsx](app/components/ui/RouteError.tsx): 404 and outage pages.
- [Price.tsx](app/components/ui/Price.tsx): price and discount.
- [Breadcrumb.tsx](app/components/ui/Breadcrumb.tsx): breadcrumb.
- [Button.tsx](app/components/ui/Button.tsx): button.
- [Badge.tsx](app/components/ui/Badge.tsx): badge.
- [Accordion.tsx](app/components/ui/Accordion.tsx): accordion.
- [Slider.tsx](app/components/ui/Slider.tsx): price slider.
- [AtelierBagIcon.tsx](app/components/ui/AtelierBagIcon.tsx): bag icon.

## Markets, language and SEO

- [i18n.ts](app/lib/i18n.ts): countries, languages, market redirects.
- [domain.ts](app/lib/domain.ts): domains, canonical and hreflang, contact numbers.
- [currency.ts](app/lib/currency.ts): money format.
- [translations.ts](app/lib/translations.ts): page texts in EN, ID and AR.
- [ui-strings.ts](app/lib/ui-strings.ts): short interface texts in EN, ID and AR.
- [cms-html.ts](app/lib/cms-html.ts): cleans CMS HTML, keeps `/ar` links, lifts the page intro, structures legal text.
- [legal-pages.ts](app/lib/legal-pages.ts): privacy, terms and returns text from Shopify policies.
- [redirects.ts](app/lib/redirects.ts): every moved address, one 301 hop.
- [seo.ts](app/lib/seo.ts): JSON-LD schemas.
- [StructuredData.tsx](app/components/seo/StructuredData.tsx): prints JSON-LD.

## Data, privacy and ads

- [context.ts](app/lib/context.ts): Hydrogen context: storefront, cart, session.
- [session.ts](app/lib/session.ts): session cookie.
- [fragments.ts](app/lib/fragments.ts): product card and cart GraphQL fragments.
- [storefront-errors.ts](app/lib/storefront-errors.ts): 503 for an outage, 404 for missing.
- [analytics.ts](app/lib/analytics.ts): consent, opt-out, attribution, visitor ID.
- [meta-capi.ts](app/lib/meta-capi.ts): Meta Conversions API events.
- [meta-catalog-feed.ts](app/lib/meta-catalog-feed.ts): Meta catalog CSV formatter with `?variant=` deep links.
- [AdSignals.tsx](app/components/AdSignals.tsx): Pixel and Google events after consent.
- [DataSaleOptOut.tsx](app/components/privacy/DataSaleOptOut.tsx): opt-out form.

## Checks

- [check-storefront-rules.ts](scripts/check-storefront-rules.ts): cart, search, CMS links, ad gate, photos and colours.
- [check-market-lock.ts](scripts/check-market-lock.ts): market redirects.
- [check-meta-capi.ts](scripts/check-meta-capi.ts): Meta events.
- [check-meta-feed.ts](scripts/check-meta-feed.ts): Meta Malaysia (MYR) catalog CSV feed invariants.
