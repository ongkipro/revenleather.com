import json
import time
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')

def get_access_token():
    with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
        cfg = json.load(f)
    session = cfg['7e9cb568cfd431c538f36d1ad3f2b4f6::euzdfv-ur.myshopify.com']['sessionsByUserId']['104152989750']
    return session['accessToken']

def graphql_request(token, query, variables=None):
    payload = {'query': query}
    if variables:
        payload['variables'] = variables
    req = urllib.request.Request(
        'https://euzdfv-ur.myshopify.com/admin/api/2025-01/graphql.json',
        data=json.dumps(payload).encode('utf-8'),
        headers={
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': token
        }
    )
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode('utf-8'))

def fetch_all_products(token):
    cursor = None
    all_products = []
    while True:
        after = f', after: "{cursor}"' if cursor else ''
        q = f'''
        {{
          products(first: 50{after}) {{
            pageInfo {{ hasNextPage endCursor }}
            edges {{
              node {{
                id
                title
                handle
                status
                variants(first: 50) {{
                  edges {{
                    node {{
                      id
                      title
                      sku
                      inventoryPolicy
                      inventoryQuantity
                      inventoryItem {{
                        id
                        tracked
                      }}
                      selectedOptions {{
                        name
                        value
                      }}
                    }}
                  }}
                }}
              }}
            }}
          }}
        }}
        '''
        res = graphql_request(token, q)
        edges = res['data']['products']['edges']
        all_products.extend([e['node'] for e in edges])
        if not res['data']['products']['pageInfo']['hasNextPage']:
            break
        cursor = res['data']['products']['pageInfo']['endCursor']
    return all_products

# Specific SKU mappings for duplicate resolution
SKU_FIXES = {
    # Apollo Long Wallet
    ("Reven Apollo Long Wallet", "Brown Woven"): "RVN-ALW-WOV-BRO",
    
    # Amba Sleeve L
    ("Reven Amba Sleeve L", "Black"): "RVN-AMBASLEE-L-BLA",
    ("Reven Amba Sleeve L", "Tan"): "RVN-AMBASLEE-L-TAN",
    ("Reven Amba Sleeve L", "Brown"): "RVN-AMBASLEE-L-BRO",
    
    # Amba Sleeve M
    ("Reven Amba Sleeve M", "Black"): "RVN-AMBASLEE-M-BLA",
    ("Reven Amba Sleeve M", "Tan"): "RVN-AMBASLEE-M-TAN",
    ("Reven Amba Sleeve M", "Brown"): "RVN-AMBASLEE-M-BRO",
    
    # Amba Sleeve S
    ("Reven Amba Sleeve S", "Black"): "RVN-AMBASLEE-S-BLA",
    ("Reven Amba Sleeve S", "Tan"): "RVN-AMBASLEE-S-TAN",
    ("Reven Amba Sleeve S", "Brown"): "RVN-AMBASLEE-S-BRO",
    
    # Aslan Wallet
    ("Reven Aslan Wallet", "Woxy Walnut"): "RVN-ASLANWAL-WOX-WAL",
    ("Reven Aslan Wallet", "Woxy Brown"): "RVN-ASLANWAL-WOX-BRO",
    
    # Bilfold Wallet
    ("Reven Bilfold Wallet", "Cattivo Brown"): "RVN-BILFOLDW-CAT-BRO",
    ("Reven Bilfold Wallet", "Cattivo Black"): "RVN-BILFOLDW-CAT-BLA",
    ("Reven Bilfold Wallet", "Cattivo Tan"): "RVN-BILFOLDW-CAT-TAN",
    
    # Gatot Kaca Belt
    ("Reven Gatot Kaca Genuine Leather Belt", "Brown Crazy Horse"): "RVN-GATOTKAC-CH-BRO",
    ("Reven Gatot Kaca Genuine Leather Belt", "Brown Natural"): "RVN-GATOTKAC-NAT-BRO",
    
    # Glory Wallet
    ("Reven Glory Wallet", "Woxy Walnut"): "RVN-GLORY-WOX-WAL",
    ("Reven Glory Wallet", "Woxy Brown"): "RVN-GLORY-WOX-BRO",
    
    # Arca ID Card Holder
    ("Reven Arca ID Card Holder", "Tan Natural"): "RVN-IDCARD-NAT-TAN",
    ("Reven Arca ID Card Holder", "Tan Crazy Horse"): "RVN-IDCARD-CH-TAN",
    
    # Marque Sling Bag
    ("Reven Marque Sling Bag", "Green"): "RVN-MARQUESL-GRN",
    ("Reven Marque Sling Bag", "Grey"): "RVN-MARQUESL-GRY",
    
    # Orion Padel Racket Bag
    ("Reven Orion Padel Racket Bag", "Black Croco"): "RVN-PADELBAG-BLA-CRO"
}

def run_bulk_update():
    token = get_access_token()
    print("=== Fetching all products from Shopify Live ===")
    products = fetch_all_products(token)
    print(f"Total products fetched: {len(products)}")

    total_variants = sum(len(p['variants']['edges']) for p in products)
    print(f"Total variants across all products: {total_variants}")

    bulk_mutation = """
    mutation BulkUpdateVariants($productId: ID!, $variants: [ProductVariantsBulkInput!]!) {
      productVariantsBulkUpdate(productId: $productId, variants: $variants) {
        productVariants {
          id
          title
          sku
          inventoryPolicy
          inventoryItem {
            id
            tracked
          }
        }
        userErrors {
          field
          message
        }
      }
    }
    """

    updated_products_count = 0
    updated_variants_count = 0
    sku_updates_count = 0

    for idx, p in enumerate(products, 1):
        p_id = p['id']
        p_title = p['title']
        variants_input = []

        for v in p['variants']['edges']:
            vn = v['node']
            v_id = vn['id']
            v_title = vn['title']
            current_sku = vn['sku']
            
            # Check if this variant has a specific SKU fix
            new_sku = SKU_FIXES.get((p_title, v_title), current_sku)
            if new_sku != current_sku:
                sku_updates_count += 1
                print(f"  [SKU Fix] {p_title} - {v_title}: {current_sku} -> {new_sku}")

            var_input = {
                "id": v_id,
                "inventoryPolicy": "CONTINUE",
                "inventoryItem": {
                    "tracked": True,
                    "sku": new_sku
                }
            }
            variants_input.append(var_input)

        if not variants_input:
            continue

        res = graphql_request(token, bulk_mutation, {
            "productId": p_id,
            "variants": variants_input
        })

        errs = res.get('data', {}).get('productVariantsBulkUpdate', {}).get('userErrors', [])
        if errs:
            print(f"[{idx}/{len(products)}] ✖ Error updating {p_title}: {errs}")
        else:
            updated_variants = res['data']['productVariantsBulkUpdate']['productVariants']
            updated_products_count += 1
            updated_variants_count += len(updated_variants)
            print(f"[{idx:2d}/{len(products)}] ✔ {p_title} ({len(updated_variants)} variants set to CONTINUE & Tracked)")

        time.sleep(0.08)

    print("\n=== BULK UPDATE SUMMARY ===")
    print(f"Products updated: {updated_products_count} of {len(products)}")
    print(f"Variants updated: {updated_variants_count} of {total_variants}")
    print(f"SKUs standardized: {sku_updates_count}")

def verify_all():
    token = get_access_token()
    print("\n=== VERIFYING FINAL CATALOG STATE ===")
    products = fetch_all_products(token)
    
    total_variants = 0
    deny_count = 0
    continue_count = 0
    untracked_count = 0
    skus = {}
    
    for p in products:
        for v in p['variants']['edges']:
            vn = v['node']
            total_variants += 1
            pol = vn['inventoryPolicy']
            tracked = vn['inventoryItem']['tracked'] if vn['inventoryItem'] else False
            sku = vn['sku']
            
            if pol == 'CONTINUE':
                continue_count += 1
            else:
                deny_count += 1
                
            if not tracked:
                untracked_count += 1
                
            if sku:
                if sku not in skus:
                    skus[sku] = []
                skus[sku].append((p['title'], vn['title']))

    dups = {k: v for k, v in skus.items() if len(v) > 1}

    print(f"Total Products: {len(products)}")
    print(f"Total Variants: {total_variants}")
    print(f"Variants with CONTINUE (Continue selling when out of stock): {continue_count}/{total_variants}")
    print(f"Variants with DENY: {deny_count}/{total_variants}")
    print(f"Variants Tracked: {total_variants - untracked_count}/{total_variants}")
    print(f"Total Unique SKUs: {len(skus)}")
    print(f"Duplicate SKUs remaining: {len(dups)}")
    if dups:
        for k, v in dups.items():
            print(f"  ✖ Duplicate: {k} -> {v}")
    else:
        print("  ✔ 100% Unique SKUs across entire catalog!")

    success = (continue_count == total_variants and deny_count == 0 and untracked_count == 0 and len(dups) == 0)
    print(f"\nCATALOG PERFECTION STATUS: {'100% PERFECT' if success else 'INCOMPLETE'}")

if __name__ == '__main__':
    run_bulk_update()
    verify_all()
