#!/usr/bin/env python3
"""
Translate all product options (Warna -> Color, Ukuran -> Size)
and option values (13 inci -> 13 Inch, Hitam Natural -> Natural Black, etc.)
across all products in Shopify Live.
"""

import sys
import json
import time
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_opt_{int(time.time() * 1000)}.graphql'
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
            print(f"[ERROR] Mutation error:\n{res.stderr[-800:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Failed: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def main():
    print("Fetching all live products and options...")
    query = """
    query {
      products(first: 100) {
        nodes {
          id
          title
          options {
            id
            name
            optionValues {
              id
              name
            }
          }
        }
      }
    }
    """
    res = run_shopify_query(query)
    if not res or 'products' not in res:
        print("Failed to fetch products.")
        sys.exit(1)

    products = res['products']['nodes']
    print(f"Total products fetched: {len(products)}")

    tasks = []
    for p in products:
        for opt in p['options']:
            name = opt['name']
            needs_name = name.lower() in ['warna', 'ukuran']
            new_name = 'Color' if name.lower() == 'warna' else ('Size' if name.lower() == 'ukuran' else name)
            
            val_updates = []
            for val in opt['optionValues']:
                vn = val['name']
                new_vn = vn
                if vn.lower() == '13 inci':
                    new_vn = '13 Inch'
                elif vn.lower() == '15 inci':
                    new_vn = '15 Inch'
                elif vn.lower() == 'hitam natural':
                    new_vn = 'Natural Black'
                elif vn.lower() == 'black doff':
                    new_vn = 'Matte Black'
                
                if new_vn != vn:
                    val_updates.append({'id': val['id'], 'name': new_vn})

            if needs_name or val_updates:
                tasks.append({
                    'productId': p['id'],
                    'productTitle': p['title'],
                    'optionId': opt['id'],
                    'newName': new_name,
                    'valUpdates': val_updates
                })

    print(f"Found {len(tasks)} options needing updates.")
    if not tasks:
        print("All options are already in English!")
        return

    # Process in batches of 5
    batch_size = 5
    for i in range(0, len(tasks), batch_size):
        batch = tasks[i:i+batch_size]
        mutations = []
        for idx, item in enumerate(batch):
            alias = f"m{idx}"
            val_clause = ""
            if item['valUpdates']:
                inner = [f'{{ id: "{v["id"]}", name: "{v["name"]}" }}' for v in item['valUpdates']]
                val_clause = f'optionValuesToUpdate: [{", ".join(inner)}]'
            
            mutations.append(f"""
            {alias}: productOptionUpdate(
              productId: "{item['productId']}"
              option: {{
                id: "{item['optionId']}"
                name: "{item['newName']}"
              }}
              {val_clause}
            ) {{
              userErrors {{
                field
                message
              }}
            }}
            """)
        
        batch_query = f"mutation {{\n{''.join(mutations)}\n}}"
        res_m = run_shopify_query(batch_query)
        if res_m:
            errs = []
            for alias, out in res_m.items():
                if out.get('userErrors'):
                    errs.extend(out['userErrors'])
            if errs:
                print(f"  [WARN] Batch {i//batch_size + 1} errors: {errs}")
            else:
                print(f"  Progress: [{min(i+batch_size, len(tasks))}/{len(tasks)}] options updated.")
        else:
            print(f"  [ERROR] Batch {i//batch_size + 1} failed.")

    print("\nVerifying all options are now English...")
    res_v = run_shopify_query(query)
    remaining_id = []
    for p in res_v['products']['nodes']:
        for opt in p['options']:
            if opt['name'].lower() in ['warna', 'ukuran']:
                remaining_id.append(f"{p['title']} -> {opt['name']}")
            for val in opt['optionValues']:
                if any(x in val['name'].lower() for x in ['inci', 'hitam natural', 'black doff']):
                    remaining_id.append(f"{p['title']} -> {val['name']}")
    
    if remaining_id:
        print(f"[WARN] Remaining non-English items ({len(remaining_id)}):", remaining_id)
    else:
        print("✔ ALL PRODUCT OPTIONS AND VALUES ARE 100% ENGLISH!")

if __name__ == '__main__':
    main()
