import json
import csv
import subprocess
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
STORE = 'euzdfv-ur.myshopify.com'

def update_csv_from_json():
    print("Regenerating data/shopify_products.csv from data/products.json...")
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)

    headers = [
        'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Product Category', 'Type', 'Tags',
        'Published', 'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value',
        'Option3 Name', 'Option3 Value', 'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker',
        'Variant Inventory Qty', 'Variant Inventory Policy', 'Variant Fulfillment Service',
        'Variant Price', 'Variant Compare At Price', 'Variant Requires Shipping', 'Variant Taxable',
        'Variant Barcode', 'Image Src', 'Image Position', 'Image Alt Text', 'Gift Card',
        'SEO Title', 'SEO Description', 'Google Shopping / Google Product Category',
        'Google Shopping / Gender', 'Google Shopping / Age Group', 'Google Shopping / MPN',
        'Google Shopping / Condition', 'Google Shopping / Custom Product',
        'Google Shopping / Custom Label 0', 'Google Shopping / Custom Label 1',
        'Google Shopping / Custom Label 2', 'Google Shopping / Custom Label 3',
        'Google Shopping / Custom Label 4', 'Variant Image', 'Variant Weight Unit',
        'Variant Tax Code', 'Cost per item', 'Status'
    ]

    rows = []
    for p in products:
        variants = p.get('variants', [])
        images = p.get('images', [])
        max_len = max(len(variants), len(images), 1)
        
        for i in range(max_len):
            is_first = (i == 0)
            v = variants[i] if i < len(variants) else None
            img_url = images[i] if i < len(images) else None
            img_pos = str(i + 1) if img_url else ''
            
            row = [
                p['handle'],
                p['title'] if is_first else '',
                p['descriptionHtml'] if is_first else '',
                p['vendor'] if is_first else '',
                p['productCategory'] if is_first else '',
                p['type'] if is_first else '',
                p['tags'] if is_first else '',
                'TRUE' if is_first else '',
                variants[0]['option1Name'] if (is_first and variants[0]['option1Name'] != 'Title') else '',
                v['option1Value'] if (v and v['option1Value'] != 'Default Title') else '',
                variants[0]['option2Name'] if (is_first and variants[0].get('option2Name')) else '',
                v['option2Value'] if (v and v.get('option2Value')) else '',
                '', '',
                v['sku'] if v else '',
                str(v['weightGrams']) if v else '',
                'shopify' if v else '',
                str(v.get('inventoryQty', 20)) if v else '',
                'continue' if v else '',
                'manual' if v else '',
                f"{v['price']:.2f}" if v else '',
                f"{v['compareAtPrice']:.2f}" if v else '',
                'TRUE' if v else '',
                'FALSE' if v else '',
                '',
                img_url or '',
                img_pos,
                f"{p['title']} - Foto {img_pos}" if img_url else '',
                'FALSE' if is_first else '',
                p['seoTitle'] if is_first else '',
                p['seoDescription'] if is_first else '',
                '', '', '', '', 'new', 'FALSE', '', '', '', '', '',
                v['imageUrl'] if (v and v.get('imageUrl')) else '',
                'g' if v else '',
                '', '',
                'active' if is_first else '',
            ]
            rows.append(row)

    csv_path = DATA_DIR / 'shopify_products.csv'
    with open(csv_path, 'w', encoding='utf-8', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"✔ Generated {len(rows)} CSV rows to {csv_path}")

def run_shopify_query(query_str):
    temp_file = BASE_DIR / 'temp_exec.graphql'
    temp_file.write_text(query_str, encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--query-file', str(temp_file)
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    temp_file.unlink(missing_ok=True)
    if res.returncode != 0:
        print("Shopify Execute Error:", res.stderr[:300])
        return None
    try:
        return json.loads(res.stdout)
    except Exception as e:
        print("JSON parse error:", e, res.stdout[:200])
        return None

def sync_all_to_shopify():
    print("\n--- SYNCING TO SHOPIFY euzdfv-ur.myshopify.com ---")
    
    # 1. Load local clean data
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        local_products = json.load(f)
    local_map = {p['handle']: p for p in local_products}
    
    # 2. Fetch all products and variants from Shopify
    print("Fetching live products from Shopify...")
    query = '''
    query {
      products(first: 100) {
        nodes {
          id
          title
          handle
          variants(first: 50) {
            nodes {
              id
              title
              sku
              price
              compareAtPrice
            }
          }
        }
      }
    }
    '''
    res = run_shopify_query(query)
    if not res or 'products' not in res:
        print("Failed to fetch products from Shopify!")
        return
        
    remote_products = res['products']['nodes']
    print(f"Fetched {len(remote_products)} live products from Shopify.")
    
    updated_products_count = 0
    updated_variants_count = 0
    
    for idx, rp in enumerate(remote_products, 1):
        handle = rp['handle']
        prod_id = rp['id']
        lp = local_map.get(handle)
        if not lp:
            print(f"[{idx}/80] Skipping {handle}: not in local map")
            continue
            
        # Check if description/seo needs updating (for key products)
        if handle in ['pentador', 'mirage-bag', 'osiris-backpack', 'torino-belt', 'gatot-kaca-belt', 'leather-balm', 'grafir-nama']:
            print(f"[{idx}/80] Updating description & SEO for: {lp['title']} ({handle})...")
            # Escape for GraphQL string
            desc_json = json.dumps(lp['descriptionHtml'])
            seo_title_json = json.dumps(lp['seoTitle'])
            seo_desc_json = json.dumps(lp['seoDescription'])
            
            mut = f'''
            mutation {{
              productUpdate(
                input: {{
                  id: "{prod_id}",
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
            '''
            ures = run_shopify_query(mut)
            if ures and not ures.get('productUpdate', {}).get('userErrors'):
                updated_products_count += 1
            else:
                print(f"Error updating product {handle}:", ures)
                
        # Update variants compareAtPrice
        r_variants = rp['variants']['nodes']
        l_variants = lp['variants']
        
        # Build bulk variant input
        var_inputs = []
        for r_v in r_variants:
            # Find matching local variant by sku, then by index
            matched_lv = None
            if r_v.get('sku'):
                for lv in l_variants:
                    if lv.get('sku') == r_v.get('sku'):
                        matched_lv = lv
                        break
            if not matched_lv and len(l_variants) == 1:
                matched_lv = l_variants[0]
                
            if matched_lv:
                new_cap = f"{matched_lv['compareAtPrice']:.2f}"
                cur_cap = r_v.get('compareAtPrice')
                # Always update to ensure exact harmonized compare at price
                var_inputs.append(f'''{{
                  id: "{r_v['id']}",
                  compareAtPrice: "{new_cap}"
                }}''')
                
        if var_inputs:
            bulk_mut = f'''
            mutation {{
              productVariantsBulkUpdate(
                productId: "{prod_id}",
                variants: [
                  {', '.join(var_inputs)}
                ]
              ) {{
                productVariants {{
                  id
                  compareAtPrice
                }}
                userErrors {{
                  field
                  message
                }}
              }}
            }}
            '''
            b_res = run_shopify_query(bulk_mut)
            if b_res and not b_res.get('productVariantsBulkUpdate', {}).get('userErrors'):
                v_count = len(b_res['productVariantsBulkUpdate']['productVariants'])
                updated_variants_count += v_count
                print(f"[{idx}/80] ✔ Harmonized {v_count} variants compare-at price for: {lp['title']}")
            else:
                print(f"[{idx}/80] [ERROR] Variant update error on {handle}:", b_res)
        
        time.sleep(0.15) # respect rate limit

    print(f"\n==========================================")
    print(f"✔ Completed Shopify Sync!")
    print(f"Total Products with Refined Descriptions/SEO: {updated_products_count}")
    print(f"Total Variants Harmonized with Optimal Compare-At Price: {updated_variants_count}/209")
    print(f"==========================================")

if __name__ == '__main__':
    update_csv_from_json()
    sync_all_to_shopify()
