# Reven Leather — Pricing & Shipping Policy

Source of truth for prices across Shopify Markets. Applied to Shopify on 2026-11-09.
Raw backups of the previous state: `~/Documents/work/notes/reven-shopify-backup-2026-11-09/`.

## Name engraving, paid add-on or included (owner, 2026-12-30)

Shopify product `grafir-nama` ("Name Engraving"), charged per piece on top of the product price,
except where it is free, see below. Offered on the 33 models with `reven.free_engraving = true` (the key predates the fee; it only means
"has an approved engraving position").

| Buyer | Owner's amount | Where it is set in Shopify | Shown |
|---|--:|---|---|
| Indonesia | Rp 100.000 | "Indonesia Local Pricing" list, IDR 100000 | Rp 100.000 |
| Malaysia (and Singapore, same list) | Rp 200.000 | "Southeast Asia" list, USD 10.49 | MYR 45, SGD 14 |
| United States | Rp 500.000 | "United States" list, USD 26.99, without the +25% | USD 26.99 |
| All other markets | Rp 500.000 | variant base price, USD 26.99 | GBP 22, AUD 43, AED 102, SAR 104 |

Engraving takes 3–5 working days before the order ships (owner, 2026-12-30).

**Free on all 33 models, covered by their price** (owner, 2026-12-30): every model that can be engraved
carries the product tag `engraving-included`. Its price went up by the engraving fee in every market, on the
product page and the landing page alike, and engraving adds no cart line. Without engraving the price is
the same. The tag and the price belong together: change both or neither. The add-on above is no longer
sold; it stays for bags that still hold it, and for a model without the tag.

| Product | IDR | Base USD | US | Southeast Asia (USD) |
|---|--:|--:|--:|--:|
| Ironhide Pouch | 550.100 | 102.99 | 121.99 | 61.49 |
| Jayatra Handbag | 630.000 | 115.99 | 138.99 | 69.49 |
| Lisbon Handbag | 630.100 | 115.99 | 138.99 | 69.49 |
| Ardana Multibag | 640.100 | 117.99 | 140.99 | 71.49 |
| Oslo Sling Bag | 670.100 | 122.99 | 146.99 | 74.49 |
| Nakula Pouch Bag | 730.100 | 132.99 | 159.99 | 81.49 |
| Sadewa Multibag | 790.100 | 142.99 | 171.99 | 87.49 |
| Adam Clutch Bag | 610.100 | 112.99 | 134.99 | 67.49 |
| Ammar Sling Bag | 950.100 | 168.99 | 204.99 | 105.49 |
| Angkara Multibag | 920.100 | 163.99 | 198.99 | 102.49 |
| Asgard Leather Laptop Bag (Tan / 13 Inch, Brown / 13 Inch, Dark Tan / 13 Inch) | 1.140.100 | 200.99 | 244.99 | 126.49 |
| Asgard Leather Laptop Bag (Tan / 15 Inch, Brown / 15 Inch, Dark Tan / 15 Inch) | 1.290.100 | 225.99 | 275.99 | 143.49 |
| Barry Sling Bag | 610.100 | 112.99 | 134.99 | 67.49 |
| Benicio Handbag | 600.100 | 110.99 | 131.99 | 66.49 |
| Bima Sling Bag | 890.100 | 158.99 | 191.99 | 98.49 |
| Bonature Sling Bag | 850.100 | 152.99 | 184.99 | 94.49 |
| Darius Clutch Bag | 520.100 | 97.99 | 115.99 | 57.49 |
| Diamante Handbag | 570.100 | 105.99 | 125.99 | 63.49 |
| Frontier Bag | 880.100 | 157.99 | 190.99 | 97.49 |
| Futura Multibag | 660.100 | 120.99 | 144.99 | 73.49 |
| Gio Handbag | 590.100 | 108.99 | 129.99 | 65.49 |
| Greyson Handbag Clutch | 660.100 | 120.99 | 144.99 | 73.49 |
| Hazar Waist Bag | 600.100 | 110.99 | 131.99 | 66.49 |
| Helsinki Leather Laptop Bag | 1.370.000 | 238.99 | 291.99 | 152.49 |
| Key Holder Sling Bag | 620.100 | 113.99 | 135.99 | 68.49 |
| Khalid Clutch | 670.100 | 122.99 | 146.99 | 74.49 |
| Khalid Pouch | 630.100 | 115.99 | 138.99 | 69.49 |
| Magnus Multibag | 820.100 | 147.99 | 178.99 | 91.49 |
| Mahameru Waist Bag | 530.100 | 98.99 | 116.99 | 58.49 |
| Mahesa Multibag | 710.100 | 128.99 | 154.99 | 78.49 |
| Marque Sling Bag | 990.100 | 175.99 | 213.99 | 109.49 |
| Matthew Handbag | 630.100 | 115.99 | 138.99 | 69.49 |
| Nayaka Pouch (Brown) | 610.100 | 112.99 | 134.99 | 67.49 |
| Nayaka Pouch (Tan) | 600.100 | 110.99 | 131.99 | 66.49 |
| Yudistira Sling Bag | 960.100 | 170.99 | 206.99 | 106.49 |

The regular (struck) prices did not go up, so the discount shown is smaller; where the regular price was
no longer above the new price it was removed. These 33 no longer follow the reven.id formulas: leave them
out of a price re-sync. The older tables below show their prices before this change.

Converted at the rate of 2026-12-30 (USD 1 = Rp 18.519, MYR 1 = Rp 4.444); Shopify adds its own
conversion and rounding, so local amounts move with the exchange rate. The product formulas below do
not apply to this product: leave it out when prices are re-synced from reven.id.

## Audit 2026-11-10 — concept, breakdown, recommendation

### Concept (owner)

| Layer | Formula | Who sees it |
|---|---|---|
| Indonesia | Same IDR price as reven.id (fixed price list) | ID buyers on revenleather.id |
| Global base | reven.id IDR × 3 ÷ Rp 18.000 → USD, ending .99 | Malaysia and every non-US market (International, Arabic), shown in local currency |
| United States | Global base USD × 1.25, ending .99 — the 25% is an allowance for US import duty and handling, folded into the price | US buyers, USD only |

Shop base currency is **USD** (`shop.currencyCode = USD`). That is correct: USD is the base the
International and Arabic markets convert from, and the US price list is in USD. Indonesia does not
convert — it uses its own fixed IDR price list, so the USD base never reaches an Indonesian buyer.

### Verified on 2026-11-10 (live Storefront API vs fresh reven.id scrape)

- **IDR**: 200 of 200 comparable variants equal reven.id. 0 differences.
- **Global USD (×3)**: 200 of 200 variants equal the formula. 0 differences.
- **US (×3 ×1.25)**: 200 of 200 variants equal the formula. 0 differences.
- `asgard-tas-laptop` (13" Rp 1.040.100 / 15" Rp 1.190.100) checked by hand: correct.
- `grafir-nama` is not compared (service product with its own prices, see above).

Buyer view of the same product (Gio Handbag, reven.id Rp 490.100):

| Country | Price shown | How |
|---|---|---|
| Indonesia | Rp 490.100 | IDR price list |
| Malaysia | MYR 339 | USD 81.99 → MYR, Shopify rounding |
| Singapore | SGD 107 | USD 81.99 → SGD |
| United Kingdom | GBP 63 | USD 81.99 → GBP |
| Australia | AUD 121 | USD 81.99 → AUD |
| UAE / Saudi | AED 308 / SAR 314 | USD 81.99 → local |
| United States | USD 102.99 | US price list (+25%) |

### US duty breakdown (why +25% and not “×3 + tax” on top)

US duty on an Indonesian leather bag (rates as of 2026-11, see sources):

| Component | Rate | Basis |
|---|---|---|
| MFN duty, HTS 4202 leather | 8% (wallets, luggage) – 9% (handbags over USD 20) | HTS Column 1 |
| Section 301 (Indonesia) | +10% | In force since 2026-07-24 |
| IEEPA reciprocal 19% | **0%** — struck down 2026-02-20, CBP stopped collecting 2026-02-24 | Supreme Court ruling |
| De minimis (under USD 800 duty-free) | **Suspended** — every parcel pays duty | E.O. 14388; CBP rule 2026-06-24 |
| US sales tax | Not charged by us (Shopify Basic, no US nexus) | — |

Total duty ≈ **18–19% of the declared value**. Customs handling/brokerage on postal or courier
entries adds a few dollars per parcel. The 25% uplift covers ~19% duty plus ~6% handling.

Example (duty on the US price, worst case):

| Product | IDR | Global USD | US USD | Est. duty 19% | US price minus duty |
|---|--:|--:|--:|--:|--:|
| Xavier Wallet | 170.100 | 28.99 | 36.99 | 7.03 | 29.96 |
| Leather Balm | 140.100 | 23.99 | 29.99 | 5.70 | 24.29 |
| Maximus Belt | 370.100 | 61.99 | 77.99 | 14.82 | 63.17 |
| Gio Handbag | 490.100 | 81.99 | 102.99 | 19.57 | 83.42 |
| Harier Backpack | 2.370.100 | 395.99 | 494.99 | 94.05 | 400.94 |

US price minus duty ≈ the global price, so the US buyer pays the same product value as everyone
else and the duty is pre-funded. “×3 + tax” as a separate checkout line is not possible on this
store today (see recommendation 2).

### Gaps found

1. **The duty is in the price, but the store does not pay it.** The Shipping page says international
   orders are shipped **DDU** (recipient pays duty). For the US this means the buyer pays the 25%
   allowance in the price **and** may pay duty again to the carrier on delivery. Either the US
   parcel ships **DDP** (duties prepaid by Reven through the courier), or the US uplift must be
   removed. Today it is inconsistent.
2. `taxesIncluded = true` on the shop. Fine for Indonesia (PPN-inclusive display) and for markets
   where we collect no tax. No market has duties-at-checkout enabled (`priceInclusions` empty).
3. Shopify plan is **Basic**. Duties-at-checkout is available on all plans since 2025-02-02
   (0.5% fee per order with duties calculated), but needs HS codes and country of origin on every
   product — **none are set today** (`harmonizedSystemCode = null`, `countryCodeOfOrigin = null`).
4. Arabic market includes **IQ and SD**, where Shopify cannot collect duties at checkout (listed
   as unsupported). Not a problem while those markets stay DDU.
5. Stock: Shopify sells every variant with `CONTINUE` (oversell allowed, qty 1000). reven.id shows
   34 variants out of stock, and 5 products fully sold out (benjamin-handbag, broto-waistbag,
   khalid-clucth, khalid-pouch, padel-bag). Not a price issue; listed for the owner.

### Owner decisions (2026-11-10)

- **US = DDP, keep the +25%.** US parcels ship duties-paid through the courier; the Shipping
  page says US prices include import duties with nothing more to pay on delivery. Every other
  international market stays DDU.
- Stock: all variants stay available with inventory policy CONTINUE (made to order); reven.id
  stock levels are not mirrored.
- Variants that exist on reven.id are added to Shopify at the same price (barry-slingbag Light
  Brown, mattew-handbag Dark Tan, bilfold-wallet Black).

### Owner revision (2026-11-10, later): Malaysia and Singapore at IDR × 2 — APPLIED

Owner: Malaysia and Singapore pay reven.id IDR × 2 (not × 3). US stays × 3 × 1.25 and ships
with **DHL Express DDP** (duties and taxes paid by Reven through DHL).

| Market | Countries | Formula (USD before Shopify FX) | Currency shown |
|---|---|---|---|
| Indonesia | ID | reven.id IDR (fixed IDR list) | IDR |
| Southeast Asia | MY, SG | floor(IDR × 2 ÷ 18.000) + 0.99 (fixed USD list) | MYR / SGD |
| International | AT, AU, CA, GB, NZ | floor(IDR × 3 ÷ 18.000) + 0.99 (variant base price) | local |
| Arabic | AE, SA, … (19) | same as International | local |
| United States | US | International × 1.25, ending .99 (fixed USD list) | USD |

Shopify objects (created 2026-11-10, backup of the previous state in
`~/Documents/work/notes/reven-shopify-backup-2026-11-10/markets-before-sea.json`):
- Price list `gid://shopify/PriceList/18792972342` "Southeast Asia (IDR x2)", USD, 216/216
  variants with fixed prices (read back and verified), compare-at by the same formula only when
  above the price.
- Market `gid://shopify/Market/43272241206` "Southeast Asia" (`southeast-asia`), MY + SG, base USD,
  local currencies + rounding, revenleather.com web presence, catalog
  `gid://shopify/MarketCatalog/113674190902`, shipping "International Standard" USD 1.99, free from
  USD 85, origin CV Reven Kreatif Industri. MY/SG removed from International.

Verified live (Storefront API + carts with delivery addresses, 2026-11-10):

| Product | IDR | ×3 (GB etc.) | MY | SG |
|---|--:|--:|--:|--:|
| Gio Handbag | 490.100 | USD 81.99 → GBP 63 | MYR 228 (was 339) | SGD 72 (was 107) |
| Osiris Backpack | 1.410.100 | USD 235.99 | MYR 650 | SGD 205 |
| Leather Balm | 140.100 | USD 23.99 | MYR 67 | SGD 21 |
| Xavier Wallet + shipping | 170.100 | GBP 23 + 2 | MYR 79 + 9 | SGD 25 + 3 |

Indonesia, United States and Arabic prices unchanged. Shipping MY/SG: USD 1.99 (MYR 9 / SGD 3)
below the free threshold, free above it.

Note: Shopify already frees shipping on carts slightly below USD 85 (e.g. USD 83.99 in every
market including the US, which has no FX), so checkout is at least as generous as the
storefront banner. Not changed.

Boundary check (live carts): MY shipping free from MYR 348 (USD 83.99 item), charged at MYR 344;
SG free from SGD 109, charged at SGD 106. Storefront banner shows MYR 352 / SGD 111, so it never
promises free shipping below what checkout gives. GB, US, KW, AE shipping unchanged (USD 1.99 /
local equivalent, free above the threshold).

Rollback: set market `southeast-asia` to DRAFT (or delete it), add MY and SG back to
`international` (`marketUpdate` regionsCondition), revert the `southeast-asia` entry in
`SHOPIFY_MARKETS`. The ×3 base prices were never changed.

Maintenance: after any reven.id IDR change, re-sync three lists together — IDR price list,
base USD (×3), Southeast Asia list (×2) — and keep all variants of the FX reference product
(`osiris-backpack`) at one price.

Storefront free-shipping bar: `usdRate` for MY/SG = local price of osiris-backpack ÷
`seaUsdPrice(IDR price)` (same formula as the price list, `app/lib/shipping.ts`), so the bar uses
Shopify's own MYR/SGD conversion; other markets keep the KW (×3) reference.

### Recommendation

1. **Keep the pricing concept as is.** IDR = reven.id, MY/SG = ×2, other global = ×3,
   US = ×3 × 1.25. It is simple, verified on every variant, and the 25% matches the real duty stack (~19%) plus
   handling. Do **not** add US sales tax: we have no US nexus and Shopify Basic does not file it.
2. **Make the US promise true: ship US orders DDP.** Owner chose **DHL Express DDP**
   (duties and taxes billed to Reven's DHL account) for US parcels, so the duty already inside the price is paid by
   Reven and the buyer pays nothing on delivery. Then change the Shipping page line to
   “US prices include import duties; nothing more to pay on delivery.” This is an operations
   decision (courier contract), not a Shopify setting.
   - If DDP is not possible yet: remove the +25% (US = global price) and say “duties paid on
     delivery” like every other market. Charging the allowance and DDU together is the one
     option to avoid.
3. **Later, optional:** add HS codes (4202.21 handbags, 4202.31 wallets/card holders,
   4202.91 leather backpacks/travel bags, 4203.30 leather belts; confirm each line with the
   courier/broker) and origin `ID` to every product, then turn on Shopify duties for the US market with “Duties included in price”.
   Shopify then computes the exact duty per order instead of a flat 25%. Costs 0.5% per order.
4. Re-check the duty stack when the US–Indonesia Agreement on Reciprocal Trade enters into force
   (signed 2026-02-19, not in force as of 2026-09-25) or Section 301 changes.
5. Re-run the reven.id comparison after any reven.id price change (script below).

Sources: airliftusa.com/tariff-updates/indonesia (2026-09-25); Federal Register 2026-12669 and
2026-21600 (de minimis suspension, postal entry); bagsourcesea.com HTS 4202 rates (2026-08-13);
help.shopify.com duties-and-import-taxes (charging-duties, considerations); Shopify changelog
“duties now available for all plans” (2025-02-02).

## Rules

| Market (handle) | Countries | Price source | Currency at checkout | Shipping |
|---|---|---|---|---|
| Indonesia (`indonesia`) | ID | Fixed IDR prices from reven.id (price list "Indonesia Local Pricing", catalog "Indonesia") | IDR | Reguler Rp 20.000 flat, free from Rp 1.300.000 |
| International (`international`) | AT, AU, CA, GB, MY, NZ, SG | Base USD price = reven.id IDR × 3 ÷ 18.000, rounded up to .99 | Local currency (Shopify auto-conversion + rounding) | International Standard USD 1.99 flat, free from USD 85 |
| Arabic (`arabic`) | AE, SA, QA, KW, BH, OM, EG, IQ, YE, TN, TZ, TJ, SD, SR, SS, PS, PK, MA, LB | Same base USD price as International | Local currency | International Standard USD 1.99 flat, free from USD 85 |
| United States (`united-states`) | US | Base USD × 1.25, rounded up to .99 (fixed prices in price list "United States (+25% shipping & import duty)", parent +25%) | USD only | International Standard USD 1.99 flat, free from USD 85 |

- Exchange-rate assumption: USD 1 = Rp 18.000 (market rate 2026-11-09: ~Rp 18.040).
- Compare-at prices follow the same formula; reven.id "salePrice" values that were not above the selling price were dropped (31 variants), because a compare-at at or below the price shows no discount and Google Merchant Center rejects it.
- US uplift 25% covers duty on Indonesian leather goods (HTS 4202: 8–9% MFN + 10% Section 301 for Indonesia since 2026-07-24; de minimis suspended) plus higher US last-mile cost. Re-check if the US–Indonesia deal changes the rate.

- Free-shipping thresholds match the storefront promise (`CartMilestoneBar`, announcement bar): Rp 1.300.000 / USD 85.

## Re-running

1. Pull reven.id product data (Berdu storefront JSON per `/product/<slug>`), match by handle and option names.
2. Rebuild `/tmp/price-table.json`, then:
   - IDR: `priceListFixedPricesAdd` on `gid://shopify/PriceList/18731401270`
   - Base USD: `productVariantsBulkUpdate` per product
   - US: `priceListFixedPricesAdd` on `gid://shopify/PriceList/18791759926`

## Changes vs previous Shopify state

- 23 Indonesian prices changed to match reven.id (marked ⚠️ below). Before this, the IDR price list was detached from every market, so `revenleather.id` checkout charged USD × FX (e.g. Leather Balm Rp 590.000 instead of Rp 140.100).
- Base USD went from the old "IDR × 2 + Rp 300.000" formula to IDR × 3.
- Created on Shopify 2026-11-09 from reven.id data (English copy in the store's catalog style, reven.id photos, Color option): `nerow-backpack`, `nerow-totebag`, `virello-wallet`.

## Price table

| Product | Variants | IDR (reven.id) | IDR compare-at | Intl USD (×3) | Intl compare-at | US USD (×3 +25%) | Was: IDR list / USD |
|---|---|--:|--:|--:|--:|--:|---|
| Abimana Mini Pouch (`abimana-mini-pouch`) | Tan, Brown | Rp 360.100 | Rp 599.000 | 60.99 | 99.99 | 76.99 | 360.100 / 57.00 |
| Adam Clutch Bag (`adam-clutch-bag`) | Black, Brown | Rp 510.100 | — | 85.99 | — | 107.99 | 510.100 / 73.00 |
| Alden Multibag (`alden-multibag`) | Black, Brown, Tan | Rp 560.100 | Rp 728.000 | 93.99 | 121.99 | 117.99 | 560.100 / 79.00 |
| Apollo Long Wallet (`alw`) | Black, Brown, Tan, Brown Woven | Rp 220.100 | Rp 358.000 | 36.99 | 59.99 | 46.99 | 220.100 / 41.00 |
| Amba Sleeve L (`amba-sleeve-l`) | Black, Tan, Brown | Rp 750.100 | — | 125.99 | — | 157.99 | 750.100 / 100.00 |
| Amba Sleeve M (`amba-sleeve-m`) | Black, Tan, Brown | Rp 600.100 | — | 100.99 | — | 126.99 | 600.100 / 83.00 |
| Amba Sleeve S (`amba-sleeve-s`) | Black, Tan, Brown | Rp 540.100 | — | 90.99 | — | 113.99 | 540.100 / 77.00 |
| Angkara Multibag (`angkara-multibag`) | Black | Rp 820.100 | Rp 998.000 | 136.99 | 166.99 | 171.99 | 820.100 / 108.00 |
| Athena Wallet (`apw`) | Brown, Tan, Black | Rp 190.100 | Rp 394.000 | 31.99 | 65.99 | 39.99 | 190.100 / 38.00 |
| Arcen Multi-Pocket Totebag (`arcen-multi-pocket-totebag`) | Black, Brown, Tan, Walnut Brown | Rp 1.020.100 | Rp 1.326.000 | 170.99 | 220.99 | 213.99 | 1.020.100 / 130.00 |
| Ardana Multibag (`ardana-multibag`) | Black, Brown | Rp 540.100 | — | 90.99 | — | 113.99 | 540.100 / 77.00 |
| Arjuna Wallet (`arjuna-wallet`) | Brown, Tan | Rp 250.100 | Rp 338.000 | 41.99 | 56.99 | 52.99 | 250.100 / 44.00 |
| Asgard Leather Laptop Bag (`asgard-tas-laptop`) | Tan / 13 Inch, Brown / 13 Inch, Dark Tan / 13 Inch | Rp 1.040.100 | Rp 1.800.000 | 173.99 | 299.99 | 217.99 | 1.040.100 / 132.00 |
| Asgard Leather Laptop Bag (`asgard-tas-laptop`) | Tan / 15 Inch, Brown / 15 Inch, Dark Tan / 15 Inch | Rp 1.190.100 ⚠️ | Rp 2.200.000 | 198.99 | 366.99 | 248.99 | 1.040.100 / 132.00 |
| Aslan Wallet (`aslan-wallet`) | Brown, Tan, Dark Tan, Woxy Walnut, Woxy Brown | Rp 290.100 | Rp 496.000 | 48.99 | 82.99 | 61.99 | 290.100 / 49.00 |
| Asoka Wallet (`asoka-wallet`) | Black, Brown | Rp 230.100 | Rp 398.000 | 38.99 | 66.99 | 48.99 | 230.100 / 42.00 |
| Barry Sling Bag (`barry-slingbag`) | Black, Brown | Rp 510.100 | Rp 758.000 | 85.99 | 126.99 | 107.99 | 510.100 / 73.00 |
| Batara ID Card Holder (`batara-id-card`) | Black, Brown | Rp 190.100 | Rp 259.000 | 31.99 | 43.99 | 39.99 | 190.100 / 38.00 |
| Benjamin Handbag (`benjamin-handbag`) | Tan, Brown | Rp 620.100 | Rp 769.000 | 103.99 | 128.99 | 129.99 | 620.100 / 86.00 |
| Bilfold Wallet (`bilfold-wallet`) | Tan, Brown, Cattivo Brown, Cattivo Black, Cattivo Tan | Rp 320.100 | Rp 398.000 | 53.99 | 66.99 | 67.99 | 320.100 / 52.00 |
| Bima Sling Bag (`bima-slingbag`) | Brown, Tan, Dark Tan | Rp 790.100 | Rp 918.000 | 131.99 | 152.99 | 164.99 | 790.100 / 104.00 |
| Bisma Genuine Leather Belt (`bisma-belt`) | Black, Brown | Rp 370.100 | Rp 399.000 | 61.99 | 66.99 | 77.99 | 370.100 / 58.00 |
| Broto Waist Bag (`broto-waistbag`) | Brown, Tan, Green, Black | Rp 610.100 | Rp 750.000 | 101.99 | 124.99 | 127.99 | 610.100 / 84.00 |
| Darius Clutch Bag (`darius-clucth-bag`) | Tan, Brown, Black | Rp 420.100 | Rp 650.000 | 70.99 | 108.99 | 88.99 | 420.100 / 63.00 |
| Dewa Exclusive Handbag (`dewa-exclusive-handbag`) | Black, Brown | Rp 740.100 | Rp 1.019.000 | 123.99 | 169.99 | 154.99 | 740.100 / 99.00 |
| Frontier Bag (`frontier-bag`) | Black, Brown, Tan, Green | Rp 780.100 | Rp 1.250.000 | 130.99 | 208.99 | 163.99 | 780.100 / 103.00 |
| Futura Multibag (`futura-bag`) | Black | Rp 560.100 | Rp 718.000 | 93.99 | 119.99 | 117.99 | 560.100 / 79.00 |
| Gatot Kaca Genuine Leather Belt (`gatot-kaca-belt`) | Natural Black | Rp 340.100 | — | 56.99 | — | 71.99 | 340.100 / 54.00 |
| Gatot Kaca Genuine Leather Belt (`gatot-kaca-belt`) | Tan Crazy Horse, Brown Crazy Horse, Brown Natural, Dark Tan | Rp 370.100 ⚠️ | — | 61.99 | — | 77.99 | 340.100 / 54.00 |
| Gavin Wallet (`gavin`) | Brown, Tan | Rp 240.100 | Rp 358.000 | 40.99 | 59.99 | 51.99 | 240.100 / 43.00 |
| Gerald Wallet (`gerald-wallet`) | Black, Tan, Brown | Rp 300.100 | Rp 498.000 | 50.99 | 82.99 | 63.99 | 300.100 / 50.00 |
| Gio Handbag (`gio-handbag`) | Tan, Brown | Rp 490.100 ⚠️ | Rp 940.000 | 81.99 | 156.99 | 102.99 | 460.100 / 68.00 |
| Glory Wallet (`glory`) | Brown, Black, Tan, Woxy Walnut, Woxy Brown | Rp 270.100 | Rp 394.000 | 45.99 | 65.99 | 57.99 | 270.100 / 47.00 |
| Custom Laser Name Engraving (Grafir Nama) (`grafir-nama`) | Default Title | Rp 15.000 | — | 2.99 | — | 3.99 | 15.000 / 18.00 |
| Greyson Handbag Clutch (`greyson-handbag-clutch`) | Black, Brown, Tan | Rp 560.100 | Rp 728.000 | 93.99 | 121.99 | 117.99 | 560.100 / 79.00 |
| Harier Backpack (`harier-backpack`) | Brown, Black, Tan | Rp 2.370.100 | — | 395.99 | — | 494.99 | 2.370.100 / 280.00 |
| Helsinki Leather Laptop Bag (`helsinki-tas-laptop`) | Matte Black, Olive, Tan, Brown | Rp 1.270.000 | Rp 1.990.000 | 211.99 | 331.99 | 264.99 | 1.270.000 / 158.00 |
| Arca ID Card Holder (`idcard`) | Tan Natural, Brown Crazy Horse, Tan Crazy Horse | Rp 180.100 | Rp 278.000 | 30.99 | 46.99 | 38.99 | 180.100 / 37.00 |
| Ironhide Pouch (`ironhide-pouch`) | Brown, Black | Rp 450.100 | Rp 589.000 | 75.99 | 98.99 | 94.99 | 450.100 / 67.00 |
| Jason Man Wallet (`jason-man-wallet`) | Brown, Tan | Rp 280.100 | Rp 298.000 | 46.99 | 49.99 | 58.99 | 280.100 / 48.00 |
| Jayatra Handbag (`jayatra-handbag`) | Black, Brown | Rp 530.000 | Rp 989.000 | 88.99 | 164.99 | 111.99 | 530.000 / 76.00 |
| Khalid Clutch (`khalid-clucth`) | Walnut Brown, Dark Brown | Rp 570.100 | Rp 829.000 | 95.99 | 138.99 | 119.99 | 570.100 / 80.00 |
| Khalid Pouch (`khalid-pouch`) | Walnut Brown, Dark Brown | Rp 530.100 | Rp 829.000 | 88.99 | 138.99 | 111.99 | 530.100 / 76.00 |
| Key Holder Sling Bag (`khs`) | Black, Brown | Rp 520.100 | Rp 594.000 | 86.99 | 98.99 | 108.99 | 520.100 / 74.00 |
| Premium Leather Balm Care (`leather-balm`) | Default Title | Rp 140.100 | — | 23.99 | — | 29.99 | 140.100 / 32.00 |
| Lisbon Handbag (`lisbon-handbag`) | Black, Brown, Tan, Green, Dark Tan | Rp 530.100 | Rp 659.000 | 88.99 | 109.99 | 111.99 | 530.100 / 76.00 |
| Magnus Multibag (`magnus-multibag`) | Black, Brown | Rp 720.100 | — | 120.99 | — | 151.99 | 720.100 / 97.00 |
| Mahameru Waist Bag (`mahameru-waistbag`) | Black, Brown, Tan | Rp 430.100 | Rp 698.000 | 71.99 | 116.99 | 89.99 | 430.100 / 64.00 |
| Mahawira Mini Pouch (`mahawira-minipouch`) | Black, Brown | Rp 410.100 | Rp 539.000 | 68.99 | 89.99 | 86.99 | 410.100 / 62.00 |
| Mahesa Multibag (`mahesa-multibag`) | Brown, Tan | Rp 610.100 | Rp 988.000 | 101.99 | 164.99 | 127.99 | 610.100 / 84.00 |
| Marque Sling Bag (`marque-slingbag`) | Black, Tan, Green, Brown, Grey | Rp 890.100 | Rp 1.099.000 | 148.99 | 183.99 | 186.99 | 890.100 / 116.00 |
| Matthew Handbag (`mattew-handbag`) | Tan, Brown, Black | Rp 530.100 ⚠️ | Rp 949.000 | 88.99 | 158.99 | 111.99 | 510.100 / 73.00 |
| Maximus Genuine Leather Belt (`maximus-belt`) | Black, Brown | Rp 370.100 | Rp 450.000 | 61.99 | 74.99 | 77.99 | 370.100 / 58.00 |
| Mirage Waist Bag (`mirage-bag`) | Brown, Tan | Rp 580.100 | Rp 794.000 | 96.99 | 132.99 | 121.99 | 580.100 / 81.00 |
| Nakula Pouch Bag (`nakula-pouch-bag`) | Brown, Tan | Rp 630.100 ⚠️ | Rp 718.000 | 105.99 | 119.99 | 132.99 | 600.100 / 83.00 |
| Narendra Handbag (`narendra-handbag`) | Tan, Brown | Rp 510.100 | Rp 759.000 | 85.99 | 126.99 | 107.99 | 510.100 / 73.00 |
| Nayaka Pouch (`nayaka-pouch`) | Brown | Rp 510.100 ⚠️ | Rp 699.000 | 85.99 | 116.99 | 107.99 | 500.100 / 72.00 |
| Nayaka Pouch (`nayaka-pouch`) | Tan | Rp 500.100 | Rp 699.000 | 83.99 | 116.99 | 104.99 | 500.100 / 72.00 |
| Osiris Backpack (`osiris-backpack`) | Tan, Brown | Rp 1.410.100 ⚠️ | Rp 1.999.000 | 235.99 | 333.99 | 294.99 | 1.380.000 / 170.00 |
| Oslo Sling Bag (`oslo-multibag`) | Brown, Tan, Black | Rp 570.100 | Rp 829.000 | 95.99 | 138.99 | 119.99 | 570.100 / 80.00 |
| Outlander Backpack (`outlander-backpack`) | Black, Tan, Brown | Rp 1.350.100 | Rp 1.998.000 | 225.99 | 332.99 | 282.99 | 1.350.100 / 167.00 |
| Orion Padel Racket Bag (`padel-bag`) | Black, Brown, Black Croco | Rp 800.100 | Rp 859.000 | 133.99 | 143.99 | 167.99 | 800.100 / 106.00 |
| Pentador Phone Bag (`pentador`) | Default Title | Rp 200.100 | Rp 394.000 | 33.99 | 65.99 | 42.99 | 200.100 / 39.00 |
| Prabu Wallet (`prabu-wallet`) | Brown, Tan | Rp 290.100 | Rp 398.000 | 48.99 | 66.99 | 61.99 | 290.100 / 49.00 |
| Rama Mini Pouch (`rama-mini-pouch`) | Brown, Black | Rp 420.100 | Rp 539.000 | 70.99 | 89.99 | 88.99 | 420.100 / 63.00 |
| Ranger Wallet (`ranger`) | Black, Brown, Tan | Rp 190.100 | Rp 318.000 | 31.99 | 52.99 | 39.99 | 190.100 / 38.00 |
| Ammar Sling Bag (`reven-ammar-bag`) | Brown, Tan | Rp 850.100 | Rp 918.000 | 141.99 | 152.99 | 177.99 | 850.100 / 111.00 |
| Benicio Handbag (`reven-benicio-handbag`) | Tan, Brown, Black | Rp 500.100 ⚠️ | Rp 850.000 | 83.99 | 141.99 | 104.99 | 460.100 / 68.00 |
| Bonature Sling Bag (`reven-bonature`) | Brown, Black | Rp 750.100 | Rp 918.000 | 125.99 | 152.99 | 157.99 | 750.100 / 100.00 |
| Breaker Sling Bag (`reven-breaker-singbag`) | Black | Rp 500.100 | — | 83.99 | — | 104.99 | 500.100 / 72.00 |
| Breaker Sling Bag (`reven-breaker-singbag`) | Brown | Rp 540.100 ⚠️ | — | 90.99 | — | 113.99 | 500.100 / 72.00 |
| Diamante Handbag (`reven-diamante-handbag-2807`) | Black, Brown | Rp 470.100 | Rp 594.000 | 78.99 | 98.99 | 98.99 | 470.100 / 69.00 |
| Hazar Waist Bag (`reven-hazar-waistbag`) | Brown, Tan | Rp 500.100 | Rp 658.000 | 83.99 | 109.99 | 104.99 | 500.100 / 72.00 |
| Rogue Wallet (`rogue`) | Black, Brown, Tan | Rp 180.100 | Rp 318.000 | 30.99 | 52.99 | 38.99 | 180.100 / 37.00 |
| Rover Sling Bag (`rover-slingbag`) | Tan, Brown | Rp 650.100 ⚠️ | Rp 850.000 | 108.99 | 141.99 | 136.99 | 610.100 / 84.00 |
| Sadewa Multibag (`sadewa-multibag`) | Black, Brown, Tan | Rp 690.100 | Rp 977.000 | 115.99 | 162.99 | 144.99 | 690.100 / 93.00 |
| Saka Card Holder (`saka-card-holder`) | Tan, Brown, Green | Rp 170.100 | Rp 249.000 | 28.99 | 41.99 | 36.99 | 170.100 / 36.00 |
| Sayekti Genuine Leather Belt (`sayekti-belt`) | Black, Tan, Brown, Dark Tan | Rp 320.100 | — | 53.99 | — | 67.99 | 320.100 / 52.00 |
| Stainer Sling Bag (`steiner`) | Brown, Tan | Rp 600.100 | Rp 758.000 | 100.99 | 126.99 | 126.99 | 600.100 / 83.00 |
| Torino Reversible Leather Belt (`torino-belt`) | Default Title | Rp 340.100 | Rp 445.000 | 56.99 | 74.99 | 71.99 | 340.100 / 54.00 |
| Vintage Wallet (`vintage`) | Brown, Tan | Rp 340.100 | Rp 398.000 | 56.99 | 66.99 | 71.99 | 340.100 / 54.00 |
| Xavier Wallet (`xavier-wallet`) | Brown, Black | Rp 170.100 | Rp 318.000 | 28.99 | 52.99 | 36.99 | 170.100 / 36.00 |
| Yudistira Sling Bag (`yudistira-slingbag`) | Black, Brown | Rp 860.100 | Rp 900.000 | 143.99 | 149.99 | 179.99 | 860.100 / 112.00 |
| Yunus Sling Bag (`yunus-slingbag`) | Black, Brown | Rp 620.100 | Rp 850.000 | 103.99 | 141.99 | 129.99 | 620.100 / 86.00 |
| Nerow Backpack (`nerow-backpack`) | Black | Rp 1.890.100 ⚠️ new | Rp 3.750.000 | 315.99 | 624.99 | 394.99 | — (new) |
| Nerow Totebag (`nerow-totebag`) | Black | Rp 1.020.100 ⚠️ new | Rp 2.250.000 | 170.99 | 374.99 | 213.99 | — (new) |
| Virello Wallet (`virello-wallet`) | Black, Brown | Rp 190.100 ⚠️ new | Rp 380.000 | 31.99 | 63.99 | 39.99 | — (new) |
