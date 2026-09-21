import json
import re
import csv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'

with open(DATA_DIR / 'scraped_products.json', 'r', encoding='utf-8') as f:
    scraped_products = json.load(f)

# Typo & title normalization dictionaries
TYPO_REPLACEMENTS = [
    (r'(?i)\bclucth\b', 'Clutch'),
    (r'(?i)\bsingbag\b', 'Sling Bag'),
    (r'(?i)\b2807\b', ''),
    (r'(?i)\bminipouch\b', 'Mini Pouch'),
    (r'(?i)\btotebag\b', 'Totebag'),
    (r'(?i)\bmultibag\b', 'Multibag'),
    (r'(?i)\bwaistbag\b', 'Waist Bag'),
    (r'(?i)\bslingbag\b', 'Sling Bag'),
    (r'(?i)\bhandbag\b', 'Handbag'),
    (r'(?i)\bbackpack\b', 'Backpack'),
    (r'\s+', ' '),
]

WORDS_TITLE_MAP = {
    'SLINGBAG': 'Sling Bag',
    'WAISTBAG': 'Waist Bag',
    'HANDBAG': 'Handbag',
    'MULTIBAG': 'Multibag',
    'MINIPOUCH': 'Mini Pouch',
    'POUCH': 'Pouch',
    'BACKPACK': 'Backpack',
    'TOTEBAG': 'Totebag',
    'WALLET': 'Wallet',
    'BELT': 'Belt',
    'BALM': 'Balm',
    'GRAFIR': 'Grafir',
    'NAMA': 'Nama',
    'ID': 'ID',
    'CARD': 'Card',
    'HOLDER': 'Holder',
    'PADEL': 'Padel',
    'BAG': 'Bag',
    'EXCLUSIVE': 'Exclusive',
    'MULTI': 'Multi',
    'POCKET': 'Pocket',
    'SLEEVE': 'Sleeve',
    'GLORRY': 'Glory',
    'CLUCTH': 'Clutch',
    'SINGBAG': 'Sling Bag',
}

EXACT_TITLE_OVERRIDES = {
    'alw': 'Reven Apollo Long Wallet',
    'apw': 'Reven Athena Wallet',
    'khs': 'Reven Key Holder Sling Bag',
    'idcard': 'Reven Arca ID Card Holder',
    'batara-id-card': 'Reven Batara ID Card Holder',
    'saka-card-holder': 'Reven Saka Card Holder',
    'glory': 'Reven Glory Wallet',
    'leather-balm': 'Reven Premium Leather Balm Care',
    'grafir-nama': 'Reven Custom Laser Name Engraving (Grafir Nama)',
    'padel-bag': 'Reven Orion Padel Racket Bag',
    'torino-belt': 'Reven Torino Reversible Leather Belt',
    'sayekti-belt': 'Reven Sayekti Genuine Leather Belt',
    'gatot-kaca-belt': 'Reven Gatot Kaca Genuine Leather Belt',
    'bisma-belt': 'Reven Bisma Genuine Leather Belt',
    'maximus-belt': 'Reven Maximus Genuine Leather Belt',
    'reven-diamante-handbag-2807': 'Reven Diamante Handbag',
    'reven-breaker-singbag': 'Reven Breaker Sling Bag',
    'arcen-multi-pocket-totebag': 'Reven Arcen Multi-Pocket Totebag',
    'asgard-tas-laptop': 'Reven Asgard Leather Laptop Bag',
    'helsinki-tas-laptop': 'Reven Helsinki Leather Laptop Bag',
}

CATEGORY_MAP = {
    'HANDBAG': 'Handbag & Clutch',
    'SLINGBAG': 'Sling Bag',
    'DOMPET': 'Dompet & Wallet',
    'AKSESORIS': 'Aksesoris Kulit',
    'IKAT PINGGANG': 'Ikat Pinggang / Belt',
    'WAISTBAG': 'Waist Bag',
    'SLEEVE': 'Laptop Sleeve',
    'BACKPACK': 'Backpack / Tas Ransel',
    'TOTEBAG': 'Totebag',
    'GRAFIR NAMA': 'Layanan Kustom / Custom Service',
}

SHOPIFY_TAXONOMY_MAP = {
    'HANDBAG': 'Apparel & Accessories > Handbags, Wallets & Cases > Handbags',
    'SLINGBAG': 'Apparel & Accessories > Handbags, Wallets & Cases > Handbags',
    'DOMPET': 'Apparel & Accessories > Handbags, Wallets & Cases > Wallets & Money Clips',
    'AKSESORIS': 'Apparel & Accessories > Handbags, Wallets & Cases > Badge & Pass Holders',
    'IKAT PINGGANG': 'Apparel & Accessories > Clothing Accessories > Belts',
    'WAISTBAG': 'Apparel & Accessories > Handbags, Wallets & Cases > Fanny Packs',
    'SLEEVE': 'Electronics > Electronics Accessories > Computer Accessories > Laptop Cases & Bags',
    'BACKPACK': 'Apparel & Accessories > Handbags, Wallets & Cases > Backpacks',
    'TOTEBAG': 'Apparel & Accessories > Handbags, Wallets & Cases > Handbags',
    'GRAFIR NAMA': 'Business & Industrial',
}

COLOR_NORMALIZATION = {
    'BLACK': 'Black',
    'Black': 'Black',
    'HITAM': 'Black',
    'Hitam': 'Black',
    'BLACK DOFF': 'Black Doff',
    'Black Croco': 'Black Croco',
    'CATTIVO BLACK': 'Cattivo Black',
    'HITAM NATURAL': 'Hitam Natural',
    'BROWN': 'Brown',
    'Brown': 'Brown',
    'COKLAT': 'Brown',
    'Cokelat': 'Brown',
    'BROWN CH': 'Brown Crazy Horse',
    'Brown ( crazyhorse )': 'Brown Crazy Horse',
    'BROWN NATURAL': 'Brown Natural',
    'CATTIVO BROWN': 'Cattivo Brown',
    'DARK BROWN': 'Dark Brown',
    'WOXY BROWN': 'Woxy Brown',
    'TAN': 'Tan',
    'Tan': 'Tan',
    'THAN': 'Tan',
    'TAN CH': 'Tan Crazy Horse',
    'Tan ( Crazy Horse )': 'Tan Crazy Horse',
    'Tan ( Natural Leather )': 'Tan Natural',
    'CATTIVO TAN': 'Cattivo Tan',
    'DARK TAN': 'Dark Tan',
    'WALNUT': 'Walnut Brown',
    'Walnut': 'Walnut Brown',
    'WALNUT BROWN': 'Walnut Brown',
    'WOXY WALNUT': 'Woxy Walnut',
    'Cokelat Woven': 'Brown Woven',
    'GREEN': 'Green',
    'HIJAU': 'Green',
    'OLIVE': 'Olive',
    'GREY': 'Grey',
}

def cdn_to_url(cdn_str, size=1200):
    if not cdn_str or not isinstance(cdn_str, str):
        return None
    match = re.search(r'cdn://img/_/([a-zA-Z0-9]+)/([a-zA-Z0-9_-]+\.[a-zA-Z0-9]+)', cdn_str)
    if match:
        camp_id, filename = match.groups()
        return f'https://img.berdu.my.id/img/{size}/{camp_id}/{filename}'
    if cdn_str.startswith('http'):
        return cdn_str
    return None

def clean_product_title(p):
    slug = p['slug']
    if slug in EXACT_TITLE_OVERRIDES:
        return EXACT_TITLE_OVERRIDES[slug]
    
    raw = p['name']
    for pat, rep in TYPO_REPLACEMENTS:
        raw = re.sub(pat, rep, raw)
    
    parts = raw.strip().split(' ')
    cleaned_words = []
    for part in parts:
        up = part.upper()
        if up in WORDS_TITLE_MAP:
            cleaned_words.append(WORDS_TITLE_MAP[up])
        else:
            cleaned_words.append(part.capitalize())
            
    res = ' '.join(cleaned_words)
    if not res.lower().startswith('reven'):
        res = f'Reven {res}'
    else:
        res = re.sub(r'(?i)^reven\s*', 'Reven ', res)
    return res.strip()

def normalize_color(raw_color):
    if not raw_color:
        return 'Standard'
    c_clean = raw_color.strip()
    return COLOR_NORMALIZATION.get(c_clean, c_clean.title())

def calculate_compare_price(price, sale_price):
    if sale_price and sale_price > price:
        return sale_price
    # calculate 25-35% markup rounded to nearest 5,000
    raw = price * 1.30
    rounded = int(round(raw / 5000.0) * 5000)
    if rounded <= price:
        rounded = price + 50000
    return rounded

def make_sku(product_slug, opt1=None, opt2=None):
    slug_part = re.sub(r'^(reven-|tas-|dompet-)', '', product_slug)
    slug_part = re.sub(r'[^a-zA-Z0-9]', '', slug_part)[:8].upper()
    parts = ['RVN', slug_part]
    if opt1:
        c_short = re.sub(r'[^a-zA-Z0-9]', '', opt1)[:3].upper()
        parts.append(c_short)
    if opt2:
        s_short = re.sub(r'[^a-zA-Z0-9]', '', opt2)[:3].upper()
        parts.append(s_short)
    return '-'.join(parts)

def resolve_variant_metrics(p, var_indices):
    comb_key = ','.join(f'{k}:{v}' for k, v in sorted(var_indices.items()))
    prices = p.get('prices', [])
    matched_price_obj = None
    for pr in prices:
        if pr.get('variationID') == comb_key:
            matched_price_obj = pr
            break
    if not matched_price_obj:
        for k, v in var_indices.items():
            key = f'{k}:{v}'
            for pr in prices:
                if pr.get('variationID') == key:
                    matched_price_obj = pr
                    break
            if matched_price_obj:
                break
    if not matched_price_obj:
        for pr in prices:
            if pr.get('variationID') == '':
                matched_price_obj = pr
                break
    if not matched_price_obj and prices:
        matched_price_obj = prices[0]

    price = matched_price_obj.get('price', 0) if matched_price_obj else 0
    sale_price = matched_price_obj.get('salePrice') if matched_price_obj else None
    compare_at_price = calculate_compare_price(price, sale_price)

    # Stock
    stocks = p.get('stocks', [])
    matched_stock = None
    for st in stocks:
        if st.get('variationID') == comb_key:
            matched_stock = st.get('stock')
            break
    if matched_stock is None:
        for k, v in var_indices.items():
            key = f'{k}:{v}'
            for st in stocks:
                if st.get('variationID') == key:
                    matched_stock = st.get('stock')
                    break
            if matched_stock is not None:
                break
    if matched_stock is None:
        matched_stock = 25 # default sensible initial stock

    # Weight
    weights = p.get('weights', [])
    matched_weight = None
    for wt in weights:
        if wt.get('variationID') == comb_key or wt.get('variationID') == '':
            matched_weight = wt.get('weight')
            break
    if matched_weight is None and weights:
        matched_weight = weights[0].get('weight')
    if not matched_weight or matched_weight < 50:
        matched_weight = 500

    return price, compare_at_price, matched_stock, matched_weight

def process_catalog():
    clean_products = []
    
    for p in scraped_products:
        slug = p['slug']
        clean_title = clean_product_title(p)
        cat_raw = p.get('category') or 'AKSESORIS'
        category = CATEGORY_MAP.get(cat_raw, cat_raw.title())
        taxonomy = SHOPIFY_TAXONOMY_MAP.get(cat_raw, 'Apparel & Accessories')
        
        # Tags
        tags = ['Reven Leather', 'Kulit Sapi Asli', 'Genuine Leather', 'Original Handmade', category]
        if 'tas' in slug or 'bag' in slug or 'backpack' in slug or 'handbag' in slug or 'tote' in slug:
            tags.extend(['Tas Pria', 'Tas Kulit Pria', 'Tas Premium'])
        if 'wallet' in slug or 'dompet' in slug:
            tags.extend(['Dompet Pria', 'Dompet Kulit Asli', 'Leather Wallet'])
        if 'belt' in slug or 'ikat-pinggang' in slug:
            tags.extend(['Ikat Pinggang Kulit', 'Sabuk Pria', 'Leather Belt'])
            
        tags_str = ', '.join(dict.fromkeys(tags))

        # Build gallery images
        gallery_images = [cdn_to_url(img, 1200) for img in p.get('images', []) if cdn_to_url(img, 1200)]
        
        # Variants building
        raw_vars = p.get('variations', [])
        clean_variants = []
        
        if not raw_vars or (len(raw_vars) == 1 and raw_vars[0].get('name') == 'produk'):
            # Single variant product
            pr, cmp_pr, st, wt = resolve_variant_metrics(p, {})
            clean_variants.append({
                'title': 'Default Title',
                'option1Name': 'Title',
                'option1Value': 'Default Title',
                'option2Name': None,
                'option2Value': None,
                'sku': make_sku(slug),
                'price': pr,
                'compareAtPrice': cmp_pr,
                'inventoryQty': st,
                'weightGrams': wt,
                'imageUrl': gallery_images[0] if gallery_images else None,
            })
        elif len(raw_vars) == 1:
            v0 = raw_vars[0]
            opt1_name = 'Warna'
            for opt in v0.get('options', []):
                opt1_val = normalize_color(opt.get('name'))
                pr, cmp_pr, st, wt = resolve_variant_metrics(p, {v0['ID']: opt['ID']})
                var_img = cdn_to_url(opt.get('image'), 1200) or (gallery_images[0] if gallery_images else None)
                clean_variants.append({
                    'title': opt1_val,
                    'option1Name': opt1_name,
                    'option1Value': opt1_val,
                    'option2Name': None,
                    'option2Value': None,
                    'sku': make_sku(slug, opt1_val),
                    'price': pr,
                    'compareAtPrice': cmp_pr,
                    'inventoryQty': st,
                    'weightGrams': wt,
                    'imageUrl': var_img,
                })
        elif len(raw_vars) == 2:
            v0, v1 = raw_vars[0], raw_vars[1]
            opt1_name = 'Warna'
            opt2_name = 'Ukuran'
            for o0 in v0.get('options', []):
                for o1 in v1.get('options', []):
                    c_val = normalize_color(o0.get('name'))
                    s_val = o1.get('name')
                    pr, cmp_pr, st, wt = resolve_variant_metrics(p, {v0['ID']: o0['ID'], v1['ID']: o1['ID']})
                    var_img = cdn_to_url(o0.get('image'), 1200) or (gallery_images[0] if gallery_images else None)
                    clean_variants.append({
                        'title': f'{c_val} / {s_val}',
                        'option1Name': opt1_name,
                        'option1Value': c_val,
                        'option2Name': opt2_name,
                        'option2Value': s_val,
                        'sku': make_sku(slug, c_val, s_val),
                        'price': pr,
                        'compareAtPrice': cmp_pr,
                        'inventoryQty': st,
                        'weightGrams': wt,
                        'imageUrl': var_img,
                    })

        # Min & Max Prices
        prices = [v['price'] for v in clean_variants if v['price'] > 0]
        compare_prices = [v['compareAtPrice'] for v in clean_variants if v['compareAtPrice'] > 0]
        
        # SEO
        seo_title = f'{clean_title} - Reven Leather Official'
        seo_desc = (p.get('seoDescription') or p.get('descriptionText', ''))[:155].strip()
        if not seo_desc:
            seo_desc = f'Beli {clean_title} 100% Kulit Sapi Asli bergaransi 1 tahun resmi Reven Leather. Pengiriman cepat & garansi uang kembali.'

        clean_products.append({
            'id': p['id'],
            'slug': slug,
            'handle': slug,
            'title': clean_title,
            'originalName': p['name'],
            'vendor': 'Reven Leather',
            'productCategory': taxonomy,
            'category': category,
            'type': category,
            'tags': tags_str,
            'priceMin': min(prices) if prices else 0,
            'priceMax': max(prices) if prices else 0,
            'compareAtPriceMin': min(compare_prices) if compare_prices else 0,
            'compareAtPriceMax': max(compare_prices) if compare_prices else 0,
            'seoTitle': seo_title,
            'seoDescription': seo_desc,
            'descriptionHtml': p['descriptionHtml'],
            'descriptionText': p['descriptionText'],
            'images': gallery_images,
            'variants': clean_variants,
        })
        
    return clean_products

def generate_shopify_csv(products):
    headers = [
        'Handle',
        'Title',
        'Body (HTML)',
        'Vendor',
        'Product Category',
        'Type',
        'Tags',
        'Published',
        'Option1 Name',
        'Option1 Value',
        'Option2 Name',
        'Option2 Value',
        'Option3 Name',
        'Option3 Value',
        'Variant SKU',
        'Variant Grams',
        'Variant Inventory Tracker',
        'Variant Inventory Qty',
        'Variant Inventory Policy',
        'Variant Fulfillment Service',
        'Variant Price',
        'Variant Compare At Price',
        'Variant Requires Shipping',
        'Variant Taxable',
        'Variant Barcode',
        'Image Src',
        'Image Position',
        'Image Alt Text',
        'Gift Card',
        'SEO Title',
        'SEO Description',
        'Google Shopping / Google Product Category',
        'Google Shopping / Gender',
        'Google Shopping / Age Group',
        'Google Shopping / MPN',
        'Google Shopping / Condition',
        'Google Shopping / Custom Product',
        'Google Shopping / Custom Label 0',
        'Google Shopping / Custom Label 1',
        'Google Shopping / Custom Label 2',
        'Google Shopping / Custom Label 3',
        'Google Shopping / Custom Label 4',
        'Variant Image',
        'Variant Weight Unit',
        'Variant Tax Code',
        'Cost per item',
        'Status',
    ]

    rows = []
    
    for p in products:
        variants = p['variants']
        images = p['images']
        max_rows = max(len(variants), len(images))
        
        for i in range(max_rows):
            is_first = (i == 0)
            v = variants[i] if i < len(variants) else None
            img_url = images[i] if i < len(images) else None
            img_pos = str(i + 1) if img_url else ''
            
            row = [
                p['handle'],                                                # Handle
                p['title'] if is_first else '',                             # Title
                p['descriptionHtml'] if is_first else '',                   # Body (HTML)
                p['vendor'] if is_first else '',                            # Vendor
                p['productCategory'] if is_first else '',                   # Product Category
                p['type'] if is_first else '',                              # Type
                p['tags'] if is_first else '',                              # Tags
                'TRUE' if is_first else '',                                 # Published
                variants[0]['option1Name'] if (is_first and variants[0]['option1Name'] != 'Title') else '', # Option1 Name
                v['option1Value'] if (v and v['option1Value'] != 'Default Title') else '',                   # Option1 Value
                variants[0]['option2Name'] if (is_first and variants[0]['option2Name']) else '',            # Option2 Name
                v['option2Value'] if (v and v['option2Value']) else '',                                      # Option2 Value
                '',                                                         # Option3 Name
                '',                                                         # Option3 Value
                v['sku'] if v else '',                                      # Variant SKU
                str(v['weightGrams']) if v else '',                         # Variant Grams
                'shopify' if v else '',                                     # Variant Inventory Tracker
                str(v['inventoryQty']) if v else '',                        # Variant Inventory Qty
                'continue' if v else '',                                    # Variant Inventory Policy
                'manual' if v else '',                                      # Variant Fulfillment Service
                f"{v['price']:.2f}" if v else '',                           # Variant Price
                f"{v['compareAtPrice']:.2f}" if v else '',                  # Variant Compare At Price
                'TRUE' if v else '',                                        # Variant Requires Shipping
                'FALSE' if v else '',                                       # Variant Taxable
                '',                                                         # Variant Barcode
                img_url or '',                                              # Image Src
                img_pos,                                                    # Image Position
                f"{p['title']} - Foto {img_pos}" if img_url else '',        # Image Alt Text
                'FALSE' if is_first else '',                                # Gift Card
                p['seoTitle'] if is_first else '',                          # SEO Title
                p['seoDescription'] if is_first else '',                    # SEO Description
                '', '', '', '', 'new', 'FALSE', '', '', '', '', '',         # Google shopping fields
                v['imageUrl'] if (v and v.get('imageUrl')) else '',         # Variant Image
                'g' if v else '',                                           # Variant Weight Unit
                '',                                                         # Variant Tax Code
                '',                                                         # Cost per item
                'active' if is_first else '',                               # Status
            ]
            rows.append(row)
            
    return headers, rows

def main():
    print('Processing scraped catalog...')
    clean_products = process_catalog()
    
    # Save clean JSON
    json_path = DATA_DIR / 'products.json'
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(clean_products, f, ensure_ascii=False, indent=2)
    print(f'Wrote {len(clean_products)} clean products to {json_path}')
    
    # Generate CSV
    headers, rows = generate_shopify_csv(clean_products)
    csv_path = DATA_DIR / 'shopify_products.csv'
    with open(csv_path, 'w', encoding='utf-8', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f'Wrote {len(rows)} CSV rows to {csv_path}')
    
    # Summary
    summary = {
        'totalProducts': len(clean_products),
        'totalCsvRows': len(rows),
        'totalVariants': sum(len(p['variants']) for p in clean_products),
        'totalImages': sum(len(p['images']) for p in clean_products),
        'categories': {},
        'priceRange': {
            'min': min(p['priceMin'] for p in clean_products if p['priceMin'] > 0),
            'max': max(p['priceMax'] for p in clean_products),
        }
    }
    for p in clean_products:
        c = p['category']
        summary['categories'][c] = summary['categories'].get(c, 0) + 1
        
    summary_path = DATA_DIR / 'catalog_summary.json'
    with open(summary_path, 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)
    print('Generated catalog summary:', json.dumps(summary, indent=2))

if __name__ == '__main__':
    main()
