# 🌐 Reven Leather — International Expansion & Pricing Specification

**Project**: Reven Leather Global Transformation (`revenleather.com`)  
**Target Markets**: North America (US/CA), Europe (UK/EU), Australia (AU), Asia-Pacific (SG/JP/HK)  
**Base Currency**: USD ($)  
**Execution Runtime**: Shopify CLI (`@shopify/cli`) + Shopify Admin GraphQL API  
**Status**: Strategy & Operational Specification  
**Date**: October 2026  

---

## 1. Executive Strategy & Market Alignment

Reven Leather is transitioning from a domestic Indonesian catalog into a global direct-to-consumer (D2C) leathercraft maison. To succeed in English-speaking and international markets, three pillars must be re-engineered:
1. **Perceived Value & Editorial English Copy**: Transform colloquial product copy into high-end "Quiet Luxury" artisanal storytelling highlighting 100% full-grain cowhide, Crazy Horse character, brass hardware, burnished edges, and a 1-year guarantee.
2. **Realistic Physical Weight Calibration**: Re-calibrate inflated courier dummy weights (1kg – 7kg) down to authentic leathercraft weights (150g – 1,200g) to prevent prohibitive checkout shipping calculations.
3. **Dynamic USD Pricing & Subsidized Shipping Mechanism**: Establish a profitable pricing formula factoring in international shipping overheads, ensuring competitive pricing against global players (Portland Leather, Bellroy, Saddleback) while offering attractive checkout shipping rates.

---

## 2. Physical Weight Calibration Matrix

### 2.1 The Current Problem
Existing live Shopify records contain inflated expedition weights inherited from Indonesian domestic freight rules (where 1kg is the minimum courier charge, e.g. wallets set to 1,000g, clutches to 2,000g, and totebags to 7,000g).  
*Impact*: If calculated shipping is triggered internationally, a customer buying a wallet will be quoted **Rp 580,000 (~$37 USD)** shipping, causing instant cart abandonment.

### 2.2 Calibrated Weight Tiers

| Product Tier | Representative Items | Old Dummy Weight | **New Calibrated Weight** | Target Courier Bracket |
| :--- | :--- | :---: | :---: | :---: |
| **Tier 1: Small Leather Goods (SLG)** | Apollo Long Wallet, Athena Wallet, Cardholders, Belts, Key Organizers | 1,000g | **150g – 180g** | **200g** (Rp 197k / ~$12.50) |
| **Tier 2: Pouches & Compact Clutches** | Abimana Mini Pouch, Adam Clutch, Tablet Sleeve S/M | 1,000g – 2,000g | **300g – 400g** | **500g** (Rp 450k / ~$28.50) |
| **Tier 3: Sling Bags & Crossbody** | Alden Multibag, Angkara, Bima Sling, Sleeve L | 2,000g | **550g – 700g** | **1,000g (1kg)** (Rp 580k / ~$36.80) |
| **Tier 4: Backpacks, Briefcases & Large Totes** | Arcen Totebag, Osiris Backpack, Work Briefcases | 7,000g | **1,100g – 1,350g** | **1.5kg – 2.0kg** (~$55 – $70) |

---

## 3. Pricing & Shipping Mechanism (The Hybrid Model)

### 3.1 Benchmark Courier Costs (Indonesia to Global Destinations)
* **100g Bracket**: Rp 125,000 (~$8.00 USD) + VAT (~$8.90 USD)
* **200g Bracket**: Rp 197,000 (~$12.50 USD) + VAT (~$13.90 USD)
* **500g Bracket**: Rp 450,000 (~$28.50 USD) + VAT (~$31.50 USD)
* **1,000g (1kg) Bracket**: Rp 580,000 (~$36.80 USD) + VAT (~$41.00 USD)

### 3.2 The Flaw of "Raw Pass-Through Shipping"
If shipping is charged 100% transparently at checkout:
- Customer buys a **$29 Wallet**: Checkout adds **$14 Shipping** (Total $43). Friction: High.
- Customer buys a **$59 Sling Bag**: Checkout adds **$37 Shipping** (Total $96). Friction: Extreme (>60% of item value).

### 3.3 The Recommended "Hybrid Absorption" Pricing Formula
To eliminate cart abandonment while preserving gross margins:
1. **Base Conversion Rate**: $1 \text{ USD} = \text{Rp } 15,800$.
2. **International Production & Shipping Surcharge Buffer**: Add **+$12.00 to +$25.00 USD** into the product base price depending on category weight.
3. **Psychological Pricing Ending**: Round all prices to `.00` (Clean Luxury Aesthetic).

$$\text{USD Price} = \text{Round}\left(\frac{\text{IDR Price}}{15,800} + \text{Category Buffer}\right)$$

#### Pricing Calibration Table

| Product Category | Avg IDR Price | Raw USD Conversion | Buffer (Shipping Subsidy + Global Margin) | **Final Selling Price (USD)** | **Compare-at Price (USD)** | Net Margin Post-Shipping |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Wallets & Cardholders** | Rp 190k – 230k | ~$12 – $14 | +$15.00 | **$29.00 – $32.00** | $45.00 | High (COGS ~$5, Freight ~$12) |
| **Clutch & Pouches** | Rp 360k – 510k | ~$23 – $32 | +$16.00 – $18.00 | **$39.00 – $49.00** | $65.00 – $75.00 | Healthy |
| **Sling & Crossbody Bags** | Rp 560k – 820k | ~$35 – $52 | +$20.00 – $24.00 | **$59.00 – $75.00** | $89.00 – $115.00 | Healthy |
| **Totebags & Backpacks** | Rp 850k – 1.05M | ~$54 – $66 | +$35.00 – $45.00 | **$99.00 – $119.00** | $149.00 – $179.00 | Strong (AOV Driver) |

### 3.4 Customer-Facing Shipping Policy (Shopify Shipping Settings)
With product prices carrying a shipping subsidy buffer:
* **Standard International Tracked Shipping**: Flat rate **$9.99 USD** (affordable; remaining courier fee covered by product buffer).
* **Express DHL / FedEx Priority**: Flat rate **$24.99 USD**.
* **Free Worldwide Shipping Threshold**: **Free for orders over $85.00 USD** (drives multi-item carts, e.g., Bag + Wallet = $98.00, easily absorbing 1kg freight).

---

## 4. International English Content Architecture

### 4.1 Brand Voice & Nomenclature
- **Brand Identity**: *Reven Leather Atelier — Handcrafted Full-Grain Indonesian Leathergoods*.
- **Product Title Rule (STRICT)**: Strip "Reven" prefix from all customer-facing Product Titles (e.g. `Reven Abimana Mini Pouch` -> `Abimana Mini Pouch`, `Reven Adam Clutch Bag` -> `Adam Clutch Bag`). The domain is already `revenleather.com`, so repeating "Reven" in the title creates brand redundancy.
- **SEO Title & Description Rule**: Keep "Reven Leather" strictly in the SEO Meta Title (e.g. `Abimana Mini Pouch - Handcrafted Leather | Reven Leather`) and SEO Meta Description for SERP branding and CTR.
- **Tone**: Understated luxury, rugged durability, heritage craftsmanship, authentic material transparency.
- **Key Lexicon**:
  - `Kulit Sapi Asli` $\rightarrow$ **100% Genuine Full-Grain Cowhide Leather**
  - `Crazy Horse Leather` $\rightarrow$ **Heritage Waxed Crazy Horse Leather** (emphasizing patina development over time)
  - `Pull Up Leather` $\rightarrow$ **Supple Oil Pull-Up Cowhide**
  - `Jahitan Nilon Rapi` $\rightarrow$ **High-Tensile Bonded Nylon Thread Stitching**
  - `Resleting YKK` $\rightarrow$ **Heavy-Duty Japanese YKK Metal Hardware & Zippers**
  - `Garansi 1 Tahun` $\rightarrow$ **1-Year Master Craftsman Official Warranty**

### 4.2 Standard English Product Template Structure (HTML)
Every product description is restructured into a clean 5-part layout:
1. **The Hook / Heritage Intro**: 2-sentence positioning statement about the item's utility and leather texture.
2. **Key Architectural Features**: 4–5 bullet points (compartments, hardware, lining, ergonomics).
3. **Material & Patina Specifications**: Full grain type, tanning process, lining material, water/wear resistance.
4. **Dimensions & Weight**: Exact metric (cm, g) and imperial (in, oz) specifications.
5. **The Reven Promise**: 1-Year Official Warranty, complimentary leather dustbag, hassle-free international returns.

---

## 5. Technical Execution Plan (CLI & Admin Steps)

### Step 1: Base Currency Switch in Shopify Admin
* **Action**: Open [Shopify Admin](https://admin.shopify.com/store/euzdfv-ur/settings/general) $\rightarrow$ **Store details** $\rightarrow$ **Store currency** $\rightarrow$ Change from `IDR` to **`USD ($)`**.
* **Critical Note**: Must be done before pushing price updates via CLI, because Shopify accepts raw numbers (e.g. `price: "49.00"`).

### Step 2: Automated CLI Catalog Transformation (`scripts/transform_catalog_english_usd.py`)
Run automated script to mutate live Shopify resources:
1. **Products (80)**:
   - Rewrite Title, Description (HTML), Product Type, Tags in English.
   - Update SEO Title & Meta Description in English.
   - Update Variants: Price & CompareAtPrice in USD, calibrated weight in grams.
2. **Collections (11)**:
   - Rename handles & titles (e.g. `dompet-wallet` $\rightarrow$ `Wallets & Small Leather Goods`).
   - Rewrite collection editorial hero copy & SEO.
3. **Core Pages (9)**:
   - Update HTML body for *About Us, Our Heritage, 1-Year Guarantee, Care & Patina Guide, Contact Us*.
4. **Blog Articles (20)**:
   - Update editorial titles, body HTML, summaries, and tags into polished English leathercraft journal articles.

### Step 3: Shopify Markets & Shipping Setup (Admin UI)
Because Shopify CLI tokens lack `write_markets` scope by design:
1. **Markets**: Go to `Settings -> Markets` $\rightarrow$ Add **International / Europe / North America** $\rightarrow$ Enable *"Show prices to customers in their local currency"* $\rightarrow$ Set Price Rounding to `.00`.
2. **Shipping & Delivery**: Go to `Settings -> Shipping and delivery` $\rightarrow$ Create International Shipping Zone $\rightarrow$ Configure:
   - Standard International: `$9.99` (Condition: Orders $0 – $84.99).
   - Free Worldwide Shipping: `$0.00` (Condition: Orders $85.00 and above).
   - Express Courier: `$24.99`.

---

*Authored for Paduka Ongki — Reven Leather Global Expansion.*
