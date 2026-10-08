#!/usr/bin/env python3
"""
Reven Leather Global Transformation Script
Transforms the Shopify catalog into International English + USD Pricing + Calibrated Weights.

Rules:
1. Product Title: NO "Reven" word (e.g. 'Abimana Mini Pouch', 'Adam Clutch Bag').
2. SEO Title & Description: KEEP "Reven Leather" (e.g. 'Abimana Mini Pouch - Handcrafted Leather | Reven Leather').
3. Pricing: Transform IDR -> USD with category shipping buffer ($12 - $35), clean round USD (.00).
4. Physical Weights: Calibrate from dummy weights (1kg-7kg) down to real leather weights (160g - 1150g).
5. HTML Description: Luxury artisanal craftsmanship English copy with features, specs, and 1-year warranty.
"""

import sys
import json
import re
import time
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
BACKUP_DIR = BASE_DIR / 'backup_shopify_live'
STORE = 'euzdfv-ur.myshopify.com'
EXCHANGE_RATE = 15800.0

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_trans_{int(time.time() * 1000)}.graphql'
    temp_file.write_text(query_str.strip(), encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--query-file', str(temp_file)
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if res.returncode != 0:
            print(f"[ERROR] Mutation error:\n{res.stderr[-1000:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Failed executing mutation: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def clean_product_title(raw_title):
    # Rule: Strip "Reven" prefix from product titles
    clean = re.sub(r'^reven\s+', '', raw_title.strip(), flags=re.IGNORECASE).strip()
    return clean

def determine_category_and_tier(p):
    cat_name = (p.get('category') or {}).get('name', '').lower()
    ptype = p.get('productType', '').lower()
    handle = p.get('handle', '').lower()
    combined = f"{cat_name} {ptype} {handle}"

    if any(k in combined for k in ['wallet', 'card', 'belt', 'accessory', 'shoe care', 'dompet', 'sabuk', 'gantungan', 'balm', 'grafir']):
        return 'Wallets & Small Leather Goods', 160, 15.0, 'SLG'
    if any(k in combined for k in ['clutch', 'pouch', 'sleeve', 'fanny', 'waist']):
        return 'Clutches & Daily Pouches', 350, 18.0, 'Pouch'
    if any(k in combined for k in ['backpack', 'laptop bag', 'tote', 'ransel', 'asgard', 'arcen']):
        return 'Backpacks & Work Bags', 1150, 35.0, 'WorkBag'
    # Default: Crossbody / Sling / Handbag
    return 'Crossbody & Messenger Bags', 650, 22.0, 'Crossbody'

def calculate_usd_pricing(idr_price, buffer_usd):
    if not idr_price or idr_price <= 0:
        return 29.0, 45.0
    raw_usd = float(idr_price) / EXCHANGE_RATE
    final_usd = float(round(raw_usd + buffer_usd))
    compare_at_usd = float(round(final_usd * 1.45))
    return final_usd, compare_at_usd

def detect_leather_type(p):
    desc = (p.get('descriptionHtml') or '') + ' ' + (p.get('description') or '')
    low = desc.lower()
    if 'crazy horse' in low:
        return 'Heritage Waxed Crazy Horse Leather'
    if 'nappa woven' in low or 'woven' in low:
        return 'Handwoven Nappa Cowhide Leather'
    if 'nappa' in low:
        return 'Silky Smooth Nappa Leather'
    if 'natural mill' in low:
        return 'Natural Milled Pebble Cowhide'
    if 'pull up' in low or 'pull-up' in low:
        return 'Supple Oil Pull-Up Cowhide'
    if 'cattivo' in low:
        return 'Cattivo Italian-Inspired Cowhide'
    if 'nubuck' in low:
        return 'Velvety Nubuck Leather'
    return '100% Genuine Full-Grain Cowhide Leather'

def generate_english_description(clean_title, leather_type, category_name, p):
    # Extract dimensions if present in original text
    orig_text = p.get('descriptionHtml', '') or p.get('description', '')
    length_m = re.search(r'Panjang[:\s]+([\d\.,]+)\s*cm', orig_text, re.IGNORECASE)
    height_m = re.search(r'Tinggi[:\s]+([\d\.,]+)\s*cm', orig_text, re.IGNORECASE)
    width_m = re.search(r'Tebal[:\s]+([\d\.,]+)\s*cm', orig_text, re.IGNORECASE)

    dim_str = ""
    if length_m and height_m:
        l = length_m.group(1).replace(',', '.')
        h = height_m.group(1).replace(',', '.')
        w = width_m.group(1).replace(',', '.') if width_m else "3"
        dim_str = f"<li><strong>Dimensions:</strong> {l} cm (L) × {h} cm (H) × {w} cm (W)</li>"

    html = f"""<h3>{clean_title} — Handcrafted Full-Grain Leather</h3>
<p><strong>Artisanal Craftsmanship • {leather_type}</strong></p>
<p>The <strong>{clean_title}</strong> embodies refined minimalist design and rugged longevity. Meticulously handcrafted by master Indonesian leather artisans using select {leather_type}, it develops a distinct, personal patina that grows richer with every journey.</p>

<h3>Key Architectural Features</h3>
<ul>
  <li>Thoughtfully compartmentalized interior designed for modern daily essentials.</li>
  <li>Reinforced stress points with high-tensile bonded nylon thread stitching.</li>
  <li>Heavy-duty Japanese YKK® metal hardware and smooth-glide zippers.</li>
  <li>Ergonomic silhouette balancing lightweight portability with dependable structure.</li>
  <li>Naturally water-resistant and scratch-resilient authentic cowhide grain.</li>
</ul>

<h3>Material & Specifications</h3>
<ul>
  <li><strong>Outer Shell:</strong> 100% Genuine {leather_type}</li>
  <li><strong>Interior Lining:</strong> High-density soft suede-touch microfiber lining</li>
  <li><strong>Hardware:</strong> Solid antique brass / brushed gunmetal alloy with YKK® zippers</li>
  <li><strong>Carry Style:</strong> Handcrafted {category_name}</li>
  {dim_str}
</ul>

<h3>Packaging & Complimentary Unboxing</h3>
<ul>
  <li>1× {clean_title}</li>
  <li>1× Hard Luxury Presentation Gift Box</li>
  <li>1× Certificate of 100% Genuine Cowhide Authenticity</li>
  <li>1× Official 1-Year Master Craftsman Warranty Card</li>
  <li>1× Breathable Cotton Dust Storage Bag</li>
</ul>

<h3>The 1-Year Master Craftsman Warranty</h3>
<p>Every piece from Reven Leather is protected by an official <strong>1-Year Global Warranty</strong> covering leather grain integrity, seam stitching, and zipper mechanisms. Crafted to endure a lifetime of daily carry.</p>"""
    return html

def build_transformed_product(p):
    raw_title = p['title']
    clean_title = clean_product_title(raw_title)
    cat_name, weight_grams, buffer_usd, tier_key = determine_category_and_tier(p)
    leather_type = detect_leather_type(p)

    # SEO Title: KEEP "Reven Leather" strictly in SEO
    seo_title = f"{clean_title} - Handcrafted Full Grain Leather | Reven Leather"
    seo_description = f"Shop the {clean_title} by Reven Leather. Handcrafted from 100% genuine full-grain {leather_type.lower()} with heavy-duty YKK hardware. Free worldwide shipping over $85."

    # English Description
    desc_html = generate_english_description(clean_title, leather_type, cat_name, p)

    # English Tags
    tags = [
        "Full Grain Leather",
        "Handcrafted",
        leather_type,
        "Artisan Leathercraft",
        cat_name,
        "Men's Leather Goods",
        "1-Year Warranty"
    ]

    # Variants pricing & weights
    variants = (p.get('variants') or {}).get('nodes', [])
    updated_variants = []
    for v in variants:
        idr_price = float(v.get('price', 0))
        usd_price, compare_usd = calculate_usd_pricing(idr_price, buffer_usd)
        updated_variants.append({
            'id': v['id'],
            'title': v.get('title', 'Default Title'),
            'sku': v.get('sku', ''),
            'barcode': v.get('barcode', ''),
            'price_usd': f"{usd_price:.2f}",
            'compare_at_usd': f"{compare_usd:.2f}",
            'weight_grams': weight_grams
        })

    return {
        'id': p['id'],
        'handle': p['handle'],
        'original_title': raw_title,
        'title': clean_title,
        'productType': cat_name,
        'tags': tags,
        'descriptionHtml': desc_html,
        'seoTitle': seo_title,
        'seoDescription': seo_description,
        'variants': updated_variants
    }

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else '--dry-run'
    is_live = (mode == '--live')

    input_file = BACKUP_DIR / 'data' / 'products.json'
    if not input_file.exists():
        print(f"[ERROR] Backup file not found at {input_file}")
        return

    with open(input_file, 'r', encoding='utf-8') as f:
        products = json.load(f)

    print("=" * 60)
    print(f"REVEN LEATHER GLOBAL CATALOG TRANSFORMATION ({mode.upper()})")
    print(f"Total Products to process: {len(products)}")
    print(f"Rule: No 'Reven' in product titles, 'Reven Leather' preserved in SEO")
    print("=" * 60)

    transformed_products = [build_transformed_product(p) for p in products]

    # Save preview json
    preview_file = BASE_DIR / 'data' / 'transformed_catalog_preview.json'
    with open(preview_file, 'w', encoding='utf-8') as f:
        json.dump(transformed_products, f, ensure_ascii=False, indent=2)
    print(f"✔ Preview dataset saved to {preview_file}")

    print("\nSample Transformed Products (First 10):")
    print(f"{'Clean Title':<32} | {'Category':<26} | {'Price (USD)':<11} | {'Compare':<9} | {'Weight'}")
    print("-" * 90)
    for tp in transformed_products[:10]:
        v0 = tp['variants'][0]
        print(f"{tp['title']:<32} | {tp['productType']:<26} | ${v0['price_usd']:<10} | ${v0['compare_at_usd']:<8} | {v0['weight_grams']}g")

    if not is_live:
        print("\n" + "=" * 60)
        print("DRY-RUN COMPLETED.")
        print("To apply mutations to Shopify live, run with: python3 scripts/transform_catalog_english_usd.py --live")
        print("IMPORTANT: Ensure Store Currency is set to USD in Shopify Admin before running --live!")
        print("=" * 60)
        return

    print("\n▶ APPLYING LIVE MUTATIONS TO SHOPIFY...")
    success_count = 0
    fail_count = 0

    for idx, tp in enumerate(transformed_products, 1):
        prod_id = tp['id']
        handle = tp['handle']
        title_clean = tp['title']
        desc_json = json.dumps(tp['descriptionHtml'])
        seo_title_json = json.dumps(tp['seoTitle'])
        seo_desc_json = json.dumps(tp['seoDescription'])
        tags_json = json.dumps(tp['tags'])
        ptype_json = json.dumps(tp['productType'])

        print(f"[{idx}/{len(transformed_products)}] Updating product {title_clean} ({handle})...")

        # 1. Update Product Details
        prod_mut = f"""
        mutation {{
          productUpdate(
            input: {{
              id: "{prod_id}",
              title: "{title_clean}",
              productType: {ptype_json},
              tags: {tags_json},
              descriptionHtml: {desc_json},
              seo: {{
                title: {seo_title_json},
                description: {seo_desc_json}
              }}
            }}
          ) {{
            product {{
              id
              title
            }}
            userErrors {{
              field
              message
            }}
          }}
        }}
        """
        res = run_shopify_query(prod_mut)
        if not res or res.get('productUpdate', {}).get('userErrors'):
            print(f"  [FAIL] Failed product update for {title_clean}: {res}")
            fail_count += 1
            continue

        # 2. Update Variants Price, CompareAtPrice, Weight
        var_inputs = []
        for v in tp['variants']:
            var_inputs.append(f"""{{
              id: "{v['id']}",
              price: "{v['price_usd']}",
              compareAtPrice: "{v['compare_at_usd']}",
              inventoryItem: {{
                measurement: {{
                  weight: {{
                    value: {v['weight_grams']},
                    unit: GRAMS
                  }}
                }}
              }}
            }}""")

        bulk_mut = f"""
        mutation {{
          productVariantsBulkUpdate(
            productId: "{prod_id}",
            variants: [
              {', '.join(var_inputs)}
            ]
          ) {{
            productVariants {{
              id
              price
              compareAtPrice
            }}
            userErrors {{
              field
              message
            }}
          }}
        }}
        """
        vres = run_shopify_query(bulk_mut)
        if not vres or vres.get('productVariantsBulkUpdate', {}).get('userErrors'):
            print(f"  [WARN] Failed variants bulk update for {title_clean}: {vres}")
        else:
            success_count += 1

        # Small sleep to respect Shopify GraphQL rate limit
        time.sleep(0.3)

    print("\n" + "=" * 60)
    print(f"LIVE MUTATION COMPLETED: {success_count} succeeded, {fail_count} failed")
    print("=" * 60)

if __name__ == '__main__':
    main()
