import subprocess
import json
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
STORE = 'euzdfv-ur.myshopify.com'

COLLECTION_MAP = {
    'Handbag & Clutch': 'gid://shopify/Collection/324528504886',
    'Sling Bag': 'gid://shopify/Collection/324528537654',
    'Dompet & Wallet': 'gid://shopify/Collection/324528570422',
    'Aksesoris Kulit': 'gid://shopify/Collection/324528603190',
    'Ikat Pinggang / Belt': 'gid://shopify/Collection/324528635958',
    'Waist Bag': 'gid://shopify/Collection/324528668726',
    'Laptop Sleeve': 'gid://shopify/Collection/324528701494',
    'Backpack / Tas Ransel': 'gid://shopify/Collection/324528734262',
    'Totebag': 'gid://shopify/Collection/324528767030',
    'Layanan Kustom / Custom Service': 'gid://shopify/Collection/324528799798',
}

def to_graphql(obj, key=None):
    if obj is None:
        return 'null'
    if isinstance(obj, bool):
        return 'true' if obj else 'false'
    if isinstance(obj, (int, float)):
        return str(obj)
    if isinstance(obj, str):
        if key in ('status', 'unit', 'contentType', 'duplicateResolutionMode'):
            return obj
        return json.dumps(obj)
    if isinstance(obj, list):
        return '[' + ', '.join(to_graphql(x, key) for x in obj) + ']'
    if isinstance(obj, dict):
        entries = []
        for k, v in obj.items():
            if v is not None:
                entries.append(f'{k}: {to_graphql(v, k)}')
        return '{' + ', '.join(entries) + '}'

def upload_single_product(p, idx, total):
    col_id = COLLECTION_MAP.get(p['category'])
    collections = [col_id] if col_id else []

    # Options
    has_opt1 = p['variants'][0]['option1Name'] != 'Title'
    has_opt2 = bool(p['variants'][0].get('option2Name'))
    product_options = []
    
    if has_opt1:
        opt1_name = p['variants'][0]['option1Name']
        opt1_vals = list(dict.fromkeys(v['option1Value'] for v in p['variants'] if v.get('option1Value')))
        product_options.append({
            'name': opt1_name,
            'values': [{'name': v} for v in opt1_vals]
        })
    if has_opt2:
        opt2_name = p['variants'][0]['option2Name']
        opt2_vals = list(dict.fromkeys(v['option2Value'] for v in p['variants'] if v.get('option2Value')))
        product_options.append({
            'name': opt2_name,
            'values': [{'name': v} for v in opt2_vals]
        })
    if not has_opt1 and not has_opt2:
        product_options.append({
            'name': 'Title',
            'values': [{'name': 'Default Title'}]
        })

    # Variants
    variants_input = []
    for v in p['variants']:
        opt_values = []
        if has_opt1 and v.get('option1Value'):
            opt_values.append({'optionName': p['variants'][0]['option1Name'], 'name': v['option1Value']})
        if has_opt2 and v.get('option2Value'):
            opt_values.append({'optionName': p['variants'][0]['option2Name'], 'name': v['option2Value']})
        if not has_opt1 and not has_opt2:
            opt_values.append({'optionName': 'Title', 'name': 'Default Title'})

        var_dict = {
            'price': f"{v['price']:.2f}",
            'compareAtPrice': f"{v['compareAtPrice']:.2f}",
            'sku': v['sku'],
            'inventoryItem': {
                'measurement': {
                    'weight': {
                        'value': float(v['weightGrams']),
                        'unit': 'GRAMS'
                    }
                }
            }
        }
        if opt_values:
            var_dict['optionValues'] = opt_values
        variants_input.append(var_dict)

    # Gallery files (up to 12 images)
    files_input = []
    for f_idx, img_url in enumerate(p['images'][:12], 1):
        files_input.append({
            'originalSource': img_url,
            'alt': f"{p['title']} - Foto {f_idx}"
        })

    input_data = {
        'title': p['title'],
        'handle': p['handle'],
        'vendor': p['vendor'],
        'productType': p['type'],
        'descriptionHtml': p['descriptionHtml'],
        'tags': [t.strip() for t in p['tags'].split(', ') if t.strip()],
        'status': 'ACTIVE',
        'seo': {
            'title': p['seoTitle'],
            'description': p['seoDescription'][:320]
        },
        'collections': collections,
        'variants': variants_input,
        'files': files_input,
    }
    if product_options:
        input_data['productOptions'] = product_options

    mutation = '''
    mutation {
      productSet(synchronous: true, input: %s) {
        product {
          id
          title
          handle
          variants(first: 10) {
            edges {
              node {
                id
                title
                sku
                price
              }
            }
          }
        }
        userErrors {
          field
          message
        }
      }
    }
    ''' % to_graphql(input_data)

    temp_file = BASE_DIR / f'temp_upload_{p["handle"]}.graphql'
    temp_file.write_text(mutation, encoding='utf-8')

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
            print(f"[{idx}/{total}] [ERROR] {p['title']}: {proc.stderr[:200]}")
            return None
        data = json.loads(proc.stdout)
        res = data.get('productSet', {})
        errors = res.get('userErrors', [])
        if errors:
            print(f"[{idx}/{total}] [USER_ERROR] {p['title']}: {errors}")
            return None
        prod = res.get('product', {})
        print(f"[{idx}/{total}] ✔ Uploaded: {prod.get('title')} ({prod.get('id')})")
        return prod
    except Exception as e:
        temp_file.unlink(missing_ok=True)
        print(f"[{idx}/{total}] [EXCEPTION] {p['title']}: {e}")
        return None

def main():
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)

    total = len(products)
    print(f'Starting bulk upload of {total} products to {STORE} via Shopify CLI...')

    uploaded = []
    failed = []

    start_time = time.time()
    for i, p in enumerate(products, 1):
        res = upload_single_product(p, i, total)
        if res:
            uploaded.append(res)
        else:
            failed.append(p['slug'])
        # slight pause to respect rate limits
        time.sleep(0.3)

    duration = time.time() - start_time
    print(f'\nUpload completed in {duration:.1f}s!')
    print(f'Total Uploaded: {len(uploaded)} / {total}')
    print(f'Total Failed  : {len(failed)}')

    out_file = DATA_DIR / 'shopify_uploaded_products.json'
    with open(out_file, 'w', encoding='utf-8') as f:
        json.dump(uploaded, f, ensure_ascii=False, indent=2)
    print(f'Saved uploaded product registry to {out_file}')

if __name__ == '__main__':
    main()
