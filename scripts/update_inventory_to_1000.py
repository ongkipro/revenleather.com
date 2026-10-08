#!/usr/bin/env python3
"""
Update inventory stock to 1000 for all variants across all products in Shopify Live.
Store: euzdfv-ur.myshopify.com
Location: gid://shopify/Location/89302892598 (Perumahan The Gayungsari)
"""

import sys
import json
import time
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'
LOCATION_ID = 'gid://shopify/Location/89302892598'
TARGET_STOCK = 1000

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_inv_{int(time.time() * 1000)}.graphql'
    temp_file.write_text(query_str.strip(), encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--query-file', str(temp_file)
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if res.returncode != 0:
            print(f"[ERROR] Query failed:\n{res.stderr[-800:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Failed: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def fetch_all_variants():
    print("▶ Fetching all products and variants...")
    variants = []
    cursor = None
    has_next = True

    while has_next:
        after_clause = f', after: "{cursor}"' if cursor else ''
        query = f"""
        query {{
          products(first: 50{after_clause}) {{
            pageInfo {{
              hasNextPage
              endCursor
            }}
            nodes {{
              id
              title
              variants(first: 50) {{
                nodes {{
                  id
                  title
                  inventoryQuantity
                  inventoryPolicy
                  inventoryItem {{
                    id
                    tracked
                  }}
                }}
              }}
            }}
          }}
        }}
        """
        res = run_shopify_query(query)
        if not res or 'products' not in res:
            print("[ERROR] Failed fetching products.")
            break
        
        for p in res['products']['nodes']:
            for v in p['variants']['nodes']:
                variants.append({
                    'productId': p['id'],
                    'productTitle': p['title'],
                    'variantId': v['id'],
                    'variantTitle': v['title'],
                    'currentQty': v['inventoryQuantity'] or 0,
                    'inventoryItemId': v['inventoryItem']['id'],
                    'tracked': v['inventoryItem']['tracked']
                })
        
        page_info = res['products']['pageInfo']
        has_next = page_info['hasNextPage']
        cursor = page_info['endCursor']

    print(f"Total variants fetched: {len(variants)}")
    return variants

def main():
    variants = fetch_all_variants()
    
    # Filter variants that need update
    to_update = [v for v in variants if v['currentQty'] != TARGET_STOCK]
    print(f"Variants needing stock update to {TARGET_STOCK}: {len(to_update)} / {len(variants)}")
    
    if not to_update:
        print("✔ All variants already have 1000 stock!")
        return

    # Process in batches of 50
    batch_size = 50
    for i in range(0, len(to_update), batch_size):
        batch = to_update[i:i+batch_size]
        quantities = []
        for item in batch:
            quantities.append({
                'inventoryItemId': item['inventoryItemId'],
                'locationId': LOCATION_ID,
                'quantity': TARGET_STOCK,
                'changeFromQuantity': item['currentQty']
            })

        # Format GraphQL input
        q_lines = []
        for q in quantities:
            q_lines.append(f'{{ inventoryItemId: "{q["inventoryItemId"]}", locationId: "{q["locationId"]}", quantity: {q["quantity"]}, changeFromQuantity: {q["changeFromQuantity"]} }}')

        mutation = f"""
        mutation {{
          inventorySetQuantities(
            input: {{
              reason: "correction"
              name: "available"
              quantities: [
                {','.join(q_lines)}
              ]
            }}
          ) @idempotent(key: "set-stock-{TARGET_STOCK}-batch-{i}-{int(time.time())}") {{
            userErrors {{
              field
              message
            }}
          }}
        }}
        """

        res = run_shopify_query(mutation)
        if res and 'inventorySetQuantities' in res:
            errs = res['inventorySetQuantities'].get('userErrors', [])
            if errs:
                print(f"  [WARN] Batch {i//batch_size + 1} errors: {errs}")
            else:
                print(f"  Progress: [{min(i+batch_size, len(to_update))}/{len(to_update)}] variants stock updated to {TARGET_STOCK}")
        else:
            print(f"  [ERROR] Batch {i//batch_size + 1} failed.")

    print("\n▶ Verifying stock levels across all variants...")
    variants_after = fetch_all_variants()
    not_1000 = [v for v in variants_after if v['currentQty'] != TARGET_STOCK]
    if not_1000:
        print(f"[WARN] {len(not_1000)} variants still not at {TARGET_STOCK}:")
        for v in not_1000[:5]:
            print(f"  - {v['productTitle']} ({v['variantTitle']}): {v['currentQty']}")
    else:
        print(f"✔ 100% OF ALL {len(variants_after)} VARIANTS NOW HAVE EXACTLY {TARGET_STOCK} STOCK LIVE!")

if __name__ == '__main__':
    main()
