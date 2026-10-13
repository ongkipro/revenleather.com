#!/usr/bin/env python3
"""
Reven Leather - Global & Local Pricing Synchronization Engine
Formula:
- Local Indonesia: Original Workshop IDR Price (pattern harga utama)
- International: (Local IDR * 2) + 300,000 IDR
- International USD: round(International IDR / 18,000)
- Compare At USD: round(USD * 1.4)

Updates:
1. All Product Variants in Shopify to USD International Pricing
2. PriceList 'Indonesia Local Pricing' (gid://shopify/PriceList/18731401270) with fixed IDR prices
3. Exports a Shopify Markets CSV backup for Indonesia fixed pricing
"""

import sys
import json
import time
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'
EXCHANGE_RATE = 18000.0
PRICELIST_ID = 'gid://shopify/PriceList/18731401270'

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_query_{int(time.time() * 1000)}.graphql'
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
            print(f"[ERROR] GraphQL error:\n{res.stderr[-500:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Query execution failed: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def fetch_all_live_products():
    print("▶ Fetching all live products and variants from Shopify...")
    all_products = []
    has_next = True
    cursor = None

    while has_next:
        after_clause = f', after: "{cursor}"' if cursor else ''
        q = f"""
        query {{
          products(first: 50{after_clause}) {{
            pageInfo {{
              hasNextPage
              endCursor
            }}
            nodes {{
              id
              title
              handle
              variants(first: 50) {{
                nodes {{
                  id
                  title
                  price
                  compareAtPrice
                  sku
                }}
              }}
            }}
          }}
        }}
        """
        data = run_shopify_query(q)
        if not data or 'products' not in data:
            print("[ERROR] Failed to fetch products")
            break
        nodes = data['products']['nodes']
        all_products.extend(nodes)
        page_info = data['products']['pageInfo']
        has_next = page_info['hasNextPage']
        cursor = page_info['endCursor']

    print(f"✔ Total live products fetched: {len(all_products)}")
    return all_products

def load_local_prices():
    prices_file = BASE_DIR / 'data' / 'reven_id_live_prices.json'
    with open(prices_file, 'r', encoding='utf-8') as f:
        data = json.load(f)

    slug_map = {}
    for p in data:
        slug = p.get('slug')
        prices = [pr.get('price') for pr in p.get('prices', []) if pr.get('price')]
        sale_prices = [pr.get('salePrice') for pr in p.get('prices', []) if pr.get('salePrice')]
        if prices:
            min_p = min(prices)
            slug_map[slug] = {
                'price': min_p,
                'salePrice': max(sale_prices) if sale_prices else min_p,
                'name': p.get('name')
            }
    return slug_map

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else '--dry-run'
    is_live = (mode == '--live')

    print("=" * 65)
    print(f"REVEN LEATHER PRICING SYNC ENGINE (Rate: Rp {int(EXCHANGE_RATE):,}) [{mode.upper()}]")
    print("=" * 65)

    live_products = fetch_all_live_products()
    local_prices = load_local_prices()

    pricing_plan = []
    pricelist_items = []
    unmatched = []

    for p in live_products:
        h = p['handle']
        local_data = local_prices.get(h)
        if not local_data:
            # Try fuzzy fallback
            unmatched.append(h)
            continue

        local_idr = int(local_data['price'])
        local_compare_idr = int(local_data['salePrice'])

        # Formula: (Harga Lokal * 2) + 300,000
        intl_idr = (local_idr * 2) + 300000
        intl_usd = float(round(intl_idr / EXCHANGE_RATE))
        intl_compare_usd = float(round(intl_usd * 1.4))

        var_updates = []
        for v in p['variants']['nodes']:
            var_updates.append({
                'id': v['id'],
                'title': v['title'],
                'price_usd': f"{intl_usd:.2f}",
                'compare_at_usd': f"{intl_compare_usd:.2f}"
            })
            pricelist_items.append({
                'variantId': v['id'],
                'price': {
                    'amount': f"{local_idr}.0",
                    'currencyCode': 'IDR'
                },
                'compareAtPrice': {
                    'amount': f"{local_compare_idr}.0",
                    'currencyCode': 'IDR'
                }
            })

        pricing_plan.append({
            'product_id': p['id'],
            'handle': h,
            'title': p['title'],
            'local_idr': local_idr,
            'local_compare_idr': local_compare_idr,
            'intl_idr': intl_idr,
            'intl_usd': intl_usd,
            'intl_compare_usd': intl_compare_usd,
            'variants': var_updates
        })

    print(f"\n✔ Successfully mapped: {len(pricing_plan)} / {len(live_products)} products")
    if unmatched:
        print(f"⚠ Unmatched products ({len(unmatched)}): {unmatched}")

    # Save to local file
    matrix_file = BASE_DIR / 'data' / 'pricing_matrix_id_vs_international.json'
    with open(matrix_file, 'w', encoding='utf-8') as f:
        json.dump(pricing_plan, f, indent=2)
    print(f"✔ Saved full pricing plan to {matrix_file}")

    print("\nSAMPLE PRICING MATRIX (First 10 items):")
    fmt = "{:<25} | {:>15} | {:>17} | {:>6} | {:>11}"
    print(fmt.format("Product Handle", "Lokal (IDR)", "LN Formula (IDR)", "USD", "Compare USD"))
    print("-" * 85)
    for item in pricing_plan[:10]:
        print(fmt.format(
            item['handle'],
            f"Rp {item['local_idr']:,}",
            f"Rp {item['intl_idr']:,}",
            f"${int(item['intl_usd'])}",
            f"${int(item['intl_compare_usd'])}"
        ))

    if not is_live:
        print("\n" + "=" * 65)
        print("DRY-RUN COMPLETED. To apply live to Shopify, run with: --live")
        print("=" * 65)
        return

    print("\n" + "=" * 65)
    print("▶ APPLYING LIVE MUTATIONS TO SHOPIFY CATALOG...")
    print("=" * 65)

    # 1. Update Base Variants USD in Shopify
    success_products = 0
    fail_products = 0

    for idx, item in enumerate(pricing_plan, 1):
        prod_id = item['product_id']
        handle = item['handle']
        variants = item['variants']

        var_inputs = []
        for v in variants:
            var_inputs.append(f"""{{
              id: "{v['id']}",
              price: "{v['price_usd']}",
              compareAtPrice: "{v['compare_at_usd']}"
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
        res = run_shopify_query(bulk_mut)
        errs = (res or {}).get('productVariantsBulkUpdate', {}).get('userErrors', [])
        if res and not errs:
            print(f"[{idx:02d}/{len(pricing_plan)}] ✔ Updated {handle}: ${int(item['intl_usd'])}")
            success_products += 1
        else:
            print(f"[{idx:02d}/{len(pricing_plan)}] ✖ Failed {handle}: {errs}")
            fail_products += 1
        time.sleep(0.2)

    print(f"\n✔ Base Variant Updates Finished: {success_products} succeeded, {fail_products} failed")

    # 2. Add Fixed Prices to PriceList IDR
    print("\n▶ POPULATING FIXED IDR PRICES TO SHOPIFY PRICELIST...")
    batch_size = 50
    total_pricelist_added = 0

    for b_idx in range(0, len(pricelist_items), batch_size):
        batch = pricelist_items[b_idx:b_idx + batch_size]
        prices_input = []
        for p_item in batch:
            prices_input.append(f"""{{
              variantId: "{p_item['variantId']}",
              price: {{
                amount: {p_item['price']['amount']},
                currencyCode: IDR
              }},
              compareAtPrice: {{
                amount: {p_item['compareAtPrice']['amount']},
                currencyCode: IDR
              }}
            }}""")

        add_mut = f"""
        mutation {{
          priceListFixedPricesAdd(
            priceListId: "{PRICELIST_ID}",
            prices: [
              {', '.join(prices_input)}
            ]
          ) {{
            prices {{
              price {{
                amount
                currencyCode
              }}
            }}
            userErrors {{
              field
              message
            }}
          }}
        }}
        """
        res = run_shopify_query(add_mut)
        errs = (res or {}).get('priceListFixedPricesAdd', {}).get('userErrors', [])
        if res and not errs:
            added = len((res.get('priceListFixedPricesAdd') or {}).get('prices', []))
            total_pricelist_added += added
            print(f"  ✔ PriceList Batch {b_idx // batch_size + 1}: +{added} variants registered")
        else:
            print(f"  ✖ PriceList Batch error: {errs}")
        time.sleep(0.3)

    print(f"\n✔ PriceList Population Complete: {total_pricelist_added} fixed IDR prices registered in Shopify PriceList {PRICELIST_ID}")
    print("=" * 65)

if __name__ == '__main__':
    main()
