# Reven Leather — Pricing & Shipping Policy

Source of truth for prices across Shopify Markets. Applied to Shopify on 2026-11-09.
Raw backups of the previous state: `~/Documents/work/notes/reven-shopify-backup-2026-11-09/`.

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
