import json
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')
HOMEPAGE_COLLECTION_ID = 'gid://shopify/Collection/324526407734'

# Selected 12 flagship products representing the entire Quiet Luxury Leathercraft catalog
FLAGSHIP_HANDLES = [
    ('abimana-mini-pouch', 'Mini Pouch & Handbag'),
    ('adam-clutch-bag', 'Executive Clutch Bag'),
    ('bima-slingbag', 'Bestseller Sling Bag'),
    ('alden-multibag', 'Versatile Multibag'),
    ('bilfold-wallet', 'Classic Bifold Wallet'),
    ('alw', 'Apollo Long Wallet'),
    ('gatot-kaca-belt', 'Full Grain Solid Brass Belt'),
    ('broto-waistbag', 'Ergonomic Waist & Chest Bag'),
    ('osiris-backpack', 'Flagship Travel & Work Backpack'),
    ('helsinki-tas-laptop', 'Executive Leather Laptop Bag'),
    ('arcen-multi-pocket-totebag', 'Signature Multi-Pocket Totebag'),
    ('batara-id-card', 'Artisan ID Card Holder'),
    ('leather-balm', 'Natural Leather Care Balm'),
    ('grafir-nama', 'Laser Name Engraving Service')
]

def get_access_token():
    with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
        cfg = json.load(f)
    session = cfg['7e9cb568cfd431c538f36d1ad3f2b4f6::euzdfv-ur.myshopify.com']['sessionsByUserId']['104152989750']
    return session['accessToken']

def graphql_request(token, query):
    req = urllib.request.Request(
        'https://euzdfv-ur.myshopify.com/admin/api/2025-01/graphql.json',
        data=json.dumps({'query': query}).encode('utf-8'),
        headers={
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': token
        }
    )
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode('utf-8'))

def main():
    token = get_access_token()
    
    # 1. Fetch live products by handle
    print("Fetching live products from Shopify...")
    q = """
    {
      products(first: 100) {
        nodes {
          id
          title
          handle
          productType
          priceRangeV2 {
            minVariantPrice {
              amount
            }
          }
        }
      }
    }
    """
    res = graphql_request(token, q)
    all_products = res['data']['products']['nodes']
    handle_map = {p['handle']: p for p in all_products}

    print(f"\n--- Curating Flagship Products into Home Page Collection ({HOMEPAGE_COLLECTION_ID}) ---")
    joined_count = 0
    for handle, role in FLAGSHIP_HANDLES:
        p = handle_map.get(handle)
        if not p:
            print(f"✖ [NOT FOUND] {handle}")
            continue
            
        # Update product to join Home page collection
        mut = f"""
        mutation {{
          productUpdate(input: {{
            id: "{p['id']}",
            collectionsToJoin: ["{HOMEPAGE_COLLECTION_ID}"]
          }}) {{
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
        u_res = graphql_request(token, mut)
        p_data = u_res.get('data', {}).get('productUpdate', {})
        errs = p_data.get('userErrors', [])
        if errs:
            print(f"✖ [ERROR] {p['title']}: {errs}")
        else:
            joined_count += 1
            price_val = float(p['priceRangeV2']['minVariantPrice']['amount'])
            print(f"✔ [{joined_count:02d}] {p['title']} ({role}) - Rp {price_val:,.0f}")

    # 2. Verify Home page collection status
    print("\n--- Verifying Home Page Collection Products ---")
    v_query = f"""
    {{
      collection(id: "{HOMEPAGE_COLLECTION_ID}") {{
        id
        title
        handle
        productsCount {{
          count
        }}
        products(first: 20) {{
          nodes {{
            id
            title
            productType
          }}
        }}
      }}
    }}
    """
    v_res = graphql_request(token, v_query)
    col = v_res['data']['collection']
    print(f"Collection: {col['title']} ({col['handle']})")
    print(f"Total Products Curated: {col['productsCount']['count']}")
    for idx, p in enumerate(col['products']['nodes'], 1):
        print(f"  {idx:02d}. {p['title']} [{p['productType']}]")

if __name__ == '__main__':
    main()
