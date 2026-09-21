import json
import subprocess
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
STORE = 'euzdfv-ur.myshopify.com'

PUBLICATIONS = [
    'gid://shopify/Publication/208301588534',  # Online Store
    'gid://shopify/Publication/208301621302',  # Point of Sale
    'gid://shopify/Publication/208303259702',  # Reven Leather Headless
]

COLLECTION_IDS = [
    'gid://shopify/Collection/324528504886',  # Handbag & Clutch
    'gid://shopify/Collection/324528537654',  # Sling Bag
    'gid://shopify/Collection/324528570422',  # Dompet & Wallet
    'gid://shopify/Collection/324528603190',  # Aksesoris Kulit
    'gid://shopify/Collection/324528635958',  # Ikat Pinggang / Belt
    'gid://shopify/Collection/324528668726',  # Waist Bag
    'gid://shopify/Collection/324528701494',  # Laptop Sleeve
    'gid://shopify/Collection/324528734262',  # Backpack / Tas Ransel
    'gid://shopify/Collection/324528767030',  # Totebag
    'gid://shopify/Collection/324528799798',  # Layanan Kustom / Custom Service
]

def get_taxonomy_category(p):
    slug = p.get('slug') or p.get('handle')
    title = p['title'].lower()
    cat = p.get('category', '')

    if slug == 'grafir-nama':
        return 'gid://shopify/TaxonomyCategory/aa-4', 'Handbag & Wallet Accessories'
    if slug == 'leather-balm':
        return 'gid://shopify/TaxonomyCategory/hg-10-14', 'Shoe Care & Tools'
    if slug in ('idcard', 'batara-id-card'):
        return 'gid://shopify/TaxonomyCategory/aa-5-1-3', 'ID Card Holders'
    if 'card' in slug or 'card' in title:
        return 'gid://shopify/TaxonomyCategory/aa-5-5-2', 'Card Cases'
    if 'key-holder' in slug:
        return 'gid://shopify/TaxonomyCategory/aa-4-1', 'Keychains'
    if slug == 'padel-bag':
        return 'gid://shopify/TaxonomyCategory/sg-1-20-6-2', 'Tennis Racket Bags'
    if 'laptop' in slug or 'laptop' in title:
        if 'sleeve' in slug or 'sleeve' in title:
            return 'gid://shopify/TaxonomyCategory/el-7-8-2-4', 'Laptop Sleeves'
        return 'gid://shopify/TaxonomyCategory/lb-15', 'Laptop Bags'
    if cat == 'Ikat Pinggang / Belt' or 'belt' in slug:
        return 'gid://shopify/TaxonomyCategory/aa-2-6', 'Belts'
    if cat == 'Waist Bag' or 'waist' in slug:
        return 'gid://shopify/TaxonomyCategory/lb-7', 'Fanny Packs'
    if cat == 'Backpack / Tas Ransel' or 'backpack' in slug:
        return 'gid://shopify/TaxonomyCategory/lb-1', 'Backpacks'
    if cat == 'Totebag' or 'tote' in slug:
        return 'gid://shopify/TaxonomyCategory/lb-13', 'Tote Bags'
    if cat == 'Dompet & Wallet' or 'wallet' in slug:
        return 'gid://shopify/TaxonomyCategory/aa-5-5-7', 'Wallets'
    if 'clutch' in slug or 'clutch' in title:
        return 'gid://shopify/TaxonomyCategory/aa-5-4-5', 'Clutch Bags'
    if 'pouch' in slug or 'pouch' in title:
        return 'gid://shopify/TaxonomyCategory/aa-5-4-5', 'Clutch Bags'
    if cat == 'Handbag & Clutch' or 'handbag' in slug:
        return 'gid://shopify/TaxonomyCategory/aa-5-4', 'Handbags'
    if cat == 'Sling Bag' or 'sling' in slug or 'multibag' in slug:
        return 'gid://shopify/TaxonomyCategory/aa-5-4-7', 'Cross Body Bags'
    if cat == 'Laptop Sleeve':
        return 'gid://shopify/TaxonomyCategory/el-7-8-2-4', 'Laptop Sleeves'

    return 'gid://shopify/TaxonomyCategory/aa-5-4-7', 'Cross Body Bags'

def execute_graphql(query):
    temp_file = BASE_DIR / 'temp_pub_exec.graphql'
    temp_file.write_text(query, encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--query-file', str(temp_file)
    ]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        temp_file.unlink(missing_ok=True)
        if proc.returncode != 0:
            print('[ERROR]', proc.stderr[:300])
            return None
        return json.loads(proc.stdout)
    except Exception as e:
        temp_file.unlink(missing_ok=True)
        print('[EXCEPTION]', e)
        return None

def main():
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)

    with open(DATA_DIR / 'shopify_uploaded_products.json', 'r', encoding='utf-8') as f:
        uploaded_products = json.load(f)

    # Map by handle
    handle_to_id = {p['handle']: p['id'] for p in uploaded_products}

    # Match each product
    matched = []
    for p in products:
        p_id = handle_to_id.get(p['handle'])
        if p_id:
            tax_id, tax_name = get_taxonomy_category(p)
            matched.append({
                'id': p_id,
                'handle': p['handle'],
                'title': p['title'],
                'tax_id': tax_id,
                'tax_name': tax_name,
            })

    print(f'Total matched products to update & publish: {len(matched)}')

    # 1. Update and publish products in batches of 5
    batch_size = 5
    pub_input_str = ',\n'.join(f'{{ publicationId: "{pub}" }}' for pub in PUBLICATIONS)
    
    total_batches = (len(matched) + batch_size - 1) // batch_size
    print(f'Processing {len(matched)} products in {total_batches} batches...')

    for b_idx in range(total_batches):
        batch = matched[b_idx * batch_size : (b_idx + 1) * batch_size]
        mut_parts = []
        for i, item in enumerate(batch):
            mut_parts.append(f'''
  u_{i}: productUpdate(input: {{
    id: "{item['id']}",
    category: "{item['tax_id']}"
  }}) {{
    userErrors {{ field message }}
  }}
  p_{i}: publishablePublish(
    id: "{item['id']}",
    input: [
{pub_input_str}
    ]
  ) {{
    userErrors {{ field message }}
  }}''')

        full_mutation = 'mutation {\n' + '\n'.join(mut_parts) + '\n}'
        res = execute_graphql(full_mutation)
        if res:
            print(f'[{b_idx+1}/{total_batches}] ✔ Processed batch {b_idx+1}: {[x["handle"] for x in batch]}')
        else:
            print(f'[{b_idx+1}/{total_batches}] ❌ Failed batch {b_idx+1}')
        time.sleep(0.3)

    # 2. Publish all collections to all channels
    print('\nPublishing all 10 collections to all sales channels...')
    col_mut_parts = []
    for i, col_id in enumerate(COLLECTION_IDS):
        col_mut_parts.append(f'''
  cp_{i}: publishablePublish(
    id: "{col_id}",
    input: [
{pub_input_str}
    ]
  ) {{
    userErrors {{ field message }}
  }}''')

    col_mutation = 'mutation {\n' + '\n'.join(col_mut_parts) + '\n}'
    col_res = execute_graphql(col_mutation)
    if col_res:
        print('✔ All 10 collections published to all channels successfully!')
    else:
        print('❌ Failed to publish collections')

    print('\nAll updates complete! Proceeding to verification...')

if __name__ == '__main__':
    main()
