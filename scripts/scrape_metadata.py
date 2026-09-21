import urllib.request
import re
import json
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
DATA_DIR.mkdir(exist_ok=True)

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
}

def get_product_slugs():
    url = 'https://reven.id/sitemap.xml'
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        content = resp.read().decode('utf-8')
    root = ET.fromstring(content)
    urls = [loc.text for loc in root.findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
    slugs = [u.split('/product/')[-1] for u in urls if '/product/' in u and '/product/category/' not in u]
    return slugs

def cdn_to_url(cdn_str, size=1200):
    if not cdn_str or not isinstance(cdn_str, str):
        return None
    # cdn://img/_/uxm9lsluyiyk8jep/filename.jpg#...
    match = re.search(r'cdn://img/_/([a-zA-Z0-9]+)/([a-zA-Z0-9_-]+\.[a-zA-Z0-9]+)', cdn_str)
    if match:
        camp_id, filename = match.groups()
        return f'https://img.berdu.my.id/img/{size}/{camp_id}/{filename}'
    # if already http
    if cdn_str.startswith('http'):
        return cdn_str
    return None

def draftjs_to_html_and_text(desc_obj):
    if not isinstance(desc_obj, dict) or 'blocks' not in desc_obj:
        raw = str(desc_obj or '')
        return raw, raw
    
    html_parts = []
    text_parts = []
    in_list = False
    
    for b in desc_obj.get('blocks', []):
        raw_text = b.get('text', '')
        text = raw_text.strip()
        b_type = b.get('type', 'unstyled')
        
        if not text:
            if in_list:
                html_parts.append('</ul>')
                in_list = False
            continue
        
        text_parts.append(text)
        
        if b_type == 'header-one':
            if in_list: html_parts.append('</ul>'); in_list = False
            html_parts.append(f'<h2>{text}</h2>')
        elif b_type in ('header-two', 'header-three', 'header-four'):
            if in_list: html_parts.append('</ul>'); in_list = False
            html_parts.append(f'<h3>{text}</h3>')
        elif b_type == 'unordered-list-item' or text.startswith('● ') or text.startswith('- '):
            if not in_list:
                html_parts.append('<ul>')
                in_list = True
            for item in text.split('\n'):
                clean_t = item.lstrip('● -*').strip()
                if clean_t:
                    html_parts.append(f'  <li>{clean_t}</li>')
        else:
            if in_list: html_parts.append('</ul>'); in_list = False
            if '\n● ' in text or text.startswith('● '):
                html_parts.append('<ul>')
                for item in text.split('\n'):
                    clean_t = item.lstrip('● -*').strip()
                    if clean_t:
                        html_parts.append(f'  <li>{clean_t}</li>')
                html_parts.append('</ul>')
            else:
                html_parts.append(f'<p>{text}</p>')
                
    if in_list:
        html_parts.append('</ul>')
        
    return '\n'.join(html_parts), '\n\n'.join(text_parts)

def fetch_single_product(slug):
    url = f'https://reven.id/product/{slug}'
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
    except Exception as e:
        print(f'[ERROR] Failed to fetch {slug}: {e}')
        return None

    matches = re.findall(r'JSON\.parse\((\".*?\")\)', html)
    if not matches:
        print(f'[WARN] No JSON.parse found in {slug}')
        return None

    try:
        data = json.loads(json.loads(matches[0]))
    except Exception as e:
        print(f'[ERROR] JSON decode error in {slug}: {e}')
        return None

    product_data = None
    camp_currency = None
    for item in data:
        camp = item.get('result', {}).get('camp', {})
        if 'currency' in camp:
            camp_currency = camp['currency']
        for k, v in camp.items():
            if k.lower().startswith(('_productbyslug', 'productbyslug')) and isinstance(v, dict) and v.get('name'):
                product_data = v
                break
        if product_data:
            break

    if not product_data:
        print(f'[WARN] Product object not found in {slug}')
        return None

    # Parse images
    raw_pictures = product_data.get('pictures', [])
    images = [cdn_to_url(p, size=1200) for p in raw_pictures if cdn_to_url(p)]

    # Parse variations
    variations = product_data.get('variations', [])
    # Parse prices
    prices_raw = []
    for pk in product_data:
        if 'price' in pk.lower() and isinstance(product_data[pk], list):
            prices_raw = product_data[pk]
            break

    # Parse stocks
    stocks_raw = product_data.get('stocks', [])
    # Parse weights
    weights_raw = product_data.get('weights', [])

    # Convert description
    desc_html, desc_text = draftjs_to_html_and_text(product_data.get('description'))

    return {
        'id': product_data.get('id'),
        'slug': slug,
        'url': url,
        'name': product_data.get('name', '').strip(),
        'category': product_data.get('category', {}).get('name') if isinstance(product_data.get('category'), dict) else None,
        'categoryId': product_data.get('category', {}).get('id') if isinstance(product_data.get('category'), dict) else None,
        'sku': product_data.get('sku'),
        'seoTitle': product_data.get('seoTitle'),
        'seoDescription': product_data.get('seoDescription'),
        'descriptionHtml': desc_html,
        'descriptionText': desc_text,
        'rawDescription': product_data.get('description'),
        'images': images,
        'rawPictures': raw_pictures,
        'variations': variations,
        'prices': prices_raw,
        'stocks': stocks_raw,
        'weights': weights_raw,
        'ratingStats': product_data.get('ratingStats'),
    }

def main():
    slugs = get_product_slugs()
    print(f'Discovered {len(slugs)} product slugs.')
    
    results = []
    with ThreadPoolExecutor(max_workers=8) as executor:
        for res in executor.map(fetch_single_product, slugs):
            if res:
                results.append(res)
                name = res['name']
                slug = res['slug']
                n_imgs = len(res['images'])
                n_vars = len(res['variations'])
                print(f'Scraped: {name} ({slug}) - {n_imgs} imgs - {n_vars} vars')

    results.sort(key=lambda x: x['slug'])
    print(f'\nTotal scraped products: {len(results)} / {len(slugs)}')

    out_file = DATA_DIR / 'scraped_products.json'
    with open(out_file, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f'Saved raw scraped products to {out_file}')

if __name__ == '__main__':
    main()
