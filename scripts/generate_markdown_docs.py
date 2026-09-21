import json
import re
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
CONTENT_DIR = BASE_DIR / 'content'
PRODUCTS_MD_DIR = CONTENT_DIR / 'products'
CATEGORIES_MD_DIR = CONTENT_DIR / 'categories'

PRODUCTS_MD_DIR.mkdir(parents=True, exist_ok=True)
CATEGORIES_MD_DIR.mkdir(parents=True, exist_ok=True)

with open(DATA_DIR / 'scraped_products.json', 'r', encoding='utf-8') as f:
    scraped_products = {p['slug']: p for p in json.load(f)}

with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
    clean_products = json.load(f)

SECTION_HEADERS = {
    'features': 'Features',
    'overview': 'Overview',
    'include': 'Include / Kelengkapan',
    'size': 'Spesifikasi Ukuran',
    'spesifikasi': 'Spesifikasi',
    'keunggulan': 'Keunggulan Utama',
    'kelengkapan': 'Include / Kelengkapan',
    'dimensi': 'Spesifikasi Ukuran',
    'detail': 'Detail Produk',
    'material': 'Material Bahan',
    'cara order': 'Cara Pemesanan',
    'cara order grafir nama': 'Cara Pemesanan Grafir Nama',
}

def strip_all_html(text):
    if not text:
        return ''
    # Convert <br> or <br/> to newline
    text = re.sub(r'(?i)<br\s*/?>', '\n', text)
    # Remove all remaining HTML tags
    text = re.sub(r'<[^>]+>', '', text)
    # Unescape HTML entities
    text = text.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"')
    return text

def parse_draftjs_to_markdown(raw_desc, product_title):
    if not isinstance(raw_desc, dict) or 'blocks' not in raw_desc:
        clean = strip_all_html(str(raw_desc or ''))
        return clean.strip()

    blocks = raw_desc.get('blocks', [])
    parsed_items = []
    
    for b in blocks:
        raw_text = b.get('text', '')
        text = strip_all_html(raw_text).strip()
        b_type = b.get('type', 'unstyled')
        
        if not text:
            continue
            
        if b_type == 'header-one':
            # Skip if it's identical or redundant with product title
            if text.lower() == product_title.lower():
                continue
            parsed_items.append(('heading_2', f'## {text}'))
            continue
        elif b_type in ('header-two', 'header-three'):
            token = text.lstrip('● -*').rstrip(':').strip().lower()
            header_name = SECTION_HEADERS.get(token, text.rstrip(':'))
            parsed_items.append(('heading_3', f'### {header_name}'))
            continue
            
        # Check multiline
        lines = text.split('\n')
        for line in lines:
            line_str = line.strip()
            if not line_str:
                continue
                
            token = line_str.lstrip('● -*').rstrip(':').strip().lower()
            if token in SECTION_HEADERS:
                header_name = SECTION_HEADERS[token]
                parsed_items.append(('heading_3', f'### {header_name}'))
                continue
                
            if line_str.startswith(('● ', '- ', '* ', '• ')) or b_type == 'unordered-list-item':
                clean_bullet = line_str.lstrip('● •-*').strip()
                parsed_items.append(('list', f'- {clean_bullet}'))
            elif re.match(r'^\d+\.\s+', line_str):
                parsed_items.append(('list', line_str))
            else:
                parsed_items.append(('paragraph', line_str))

    # Assemble blocks cleanly
    blocks_out = []
    current_list = []
    
    for kind, content in parsed_items:
        if kind == 'list':
            current_list.append(content)
        else:
            if current_list:
                blocks_out.append('\n'.join(current_list))
                current_list = []
            blocks_out.append(content)
            
    if current_list:
        blocks_out.append('\n'.join(current_list))
        
    return '\n\n'.join(blocks_out).strip()

def format_yaml_value(val):
    if val is None:
        return 'null'
    if isinstance(val, (int, float)):
        return str(val)
    if isinstance(val, bool):
        return 'true' if val else 'false'
    s = str(val)
    if any(c in s for c in [':', '{', '}', '[', ']', ',', '&', '*', '#', '?', '|', '-', '<', '>', '=', '!', '%', '@', '`', '"', "'"]):
        escaped = s.replace('\\', '\\\\').replace('"', '\\"')
        return f'"{escaped}"'
    return s

def build_product_md(p):
    slug = p['slug']
    scraped = scraped_products.get(slug, {})
    raw_desc = scraped.get('rawDescription')
    
    # Pure Markdown Body
    md_body = parse_draftjs_to_markdown(raw_desc, p['title'])
    
    # Guarantee no HTML
    md_body = strip_all_html(md_body)
    
    # Build YAML frontmatter
    fm = []
    fm.append('---')
    fm.append(f'id: {format_yaml_value(p["id"])}')
    fm.append(f'title: {format_yaml_value(p["title"])}')
    fm.append(f'handle: {format_yaml_value(p["handle"])}')
    fm.append(f'original_name: {format_yaml_value(p["originalName"])}')
    fm.append(f'vendor: {format_yaml_value(p["vendor"])}')
    fm.append(f'category: {format_yaml_value(p["category"])}')
    fm.append(f'product_type: {format_yaml_value(p["type"])}')
    fm.append(f'price_min: {p["priceMin"]}')
    fm.append(f'price_max: {p["priceMax"]}')
    fm.append(f'compare_at_price_min: {p["compareAtPriceMin"]}')
    fm.append(f'compare_at_price_max: {p["compareAtPriceMax"]}')
    fm.append('currency: "IDR"')
    
    # Tags
    tag_list = [t.strip() for t in p['tags'].split(', ') if t.strip()]
    fm.append('tags:')
    for t in tag_list:
        fm.append(f'  - {format_yaml_value(t)}')
        
    # Options
    has_opt1 = p['variants'][0]['option1Name'] != 'Title'
    has_opt2 = bool(p['variants'][0].get('option2Name'))
    fm.append('options:')
    if has_opt1:
        opt1_name = p['variants'][0]['option1Name']
        opt1_vals = list(dict.fromkeys(v['option1Value'] for v in p['variants'] if v.get('option1Value')))
        fm.append(f'  - name: {format_yaml_value(opt1_name)}')
        fm.append('    values:')
        for ov in opt1_vals:
            fm.append(f'      - {format_yaml_value(ov)}')
    if has_opt2:
        opt2_name = p['variants'][0]['option2Name']
        opt2_vals = list(dict.fromkeys(v['option2Value'] for v in p['variants'] if v.get('option2Value')))
        fm.append(f'  - name: {format_yaml_value(opt2_name)}')
        fm.append('    values:')
        for ov in opt2_vals:
            fm.append(f'      - {format_yaml_value(ov)}')
    if not has_opt1 and not has_opt2:
        fm.append('  - name: "Title"')
        fm.append('    values:')
        fm.append('      - "Default Title"')

    # Variants
    fm.append('variants:')
    for v in p['variants']:
        fm.append(f'  - title: {format_yaml_value(v["title"])}')
        fm.append(f'    sku: {format_yaml_value(v["sku"])}')
        fm.append(f'    option1: {format_yaml_value(v["option1Value"])}')
        fm.append(f'    option2: {format_yaml_value(v.get("option2Value"))}')
        fm.append(f'    price: {v["price"]}')
        fm.append(f'    compare_at_price: {v["compareAtPrice"]}')
        fm.append(f'    stock: {v["inventoryQty"]}')
        fm.append(f'    weight_grams: {v["weightGrams"]}')
        fm.append(f'    image: {format_yaml_value(v.get("imageUrl"))}')

    # Images
    fm.append('images:')
    for img in p['images']:
        fm.append(f'  - {format_yaml_value(img)}')

    # SEO
    fm.append('seo:')
    fm.append(f'  title: {format_yaml_value(p["seoTitle"])}')
    fm.append(f'  description: {format_yaml_value(strip_all_html(p["seoDescription"]))}')
    fm.append('---\n')
    
    content = '\n'.join(fm)
    content += f'# {p["title"]}\n\n'
    content += md_body + '\n'
    return content, md_body

def generate_catalog_index(products):
    categories = {}
    for p in products:
        cat = p['category']
        categories.setdefault(cat, []).append(p)
        
    lines = []
    lines.append('# Katalog Resmi Produk Reven Leather\n')
    lines.append('> Dokumentasi produk bersih untuk integrasi **Shopify + Hydrogen** storefront.\n')
    lines.append('## Ringkasan Katalog\n')
    lines.append(f'- **Total Produk**: {len(products)}')
    total_vars = sum(len(p['variants']) for p in products)
    lines.append(f'- **Total Varian**: {total_vars}')
    lines.append(f'- **Total Kategori**: {len(categories)}')
    lines.append('- **Vendor**: Reven Leather\n')
    
    lines.append('## Daftar Kategori Produk\n')
    for cat, prods in sorted(categories.items()):
        slug = cat.lower().replace(' & ', '-').replace(' / ', '-').replace(' ', '-')
        lines.append(f'- [{cat}](#{slug}) ({len(prods)} produk)')
    lines.append('')
    
    for cat, prods in sorted(categories.items()):
        slug = cat.lower().replace(' & ', '-').replace(' / ', '-').replace(' ', '-')
        lines.append(f'## {cat}\n')
        lines.append(f'Total: {len(prods)} produk\n')
        lines.append('| No | Nama Produk | Varian | Rentang Harga | Detail MD |')
        lines.append('| :--- | :--- | :--- | :--- | :--- |')
        for i, p in enumerate(prods, 1):
            var_names = ', '.join(v['title'] for v in p['variants'][:3])
            if len(p['variants']) > 3:
                var_names += f' (+{len(p["variants"]) - 3} lainnya)'
            pr_min = f'Rp {p["priceMin"]:,}'.replace(',', '.')
            pr_max = f'Rp {p["priceMax"]:,}'.replace(',', '.')
            price_str = pr_min if pr_min == pr_max else f'{pr_min} - {pr_max}'
            lines.append(f'| {i} | **{p["title"]}** | {var_names} | {price_str} | [Lihat Doc](products/{p["handle"]}.md) |')
        lines.append('')
        
    return '\n'.join(lines)

def main():
    print('Generating clean Markdown documents for all products...')
    
    for p in clean_products:
        md_content, clean_desc = build_product_md(p)
        
        # Double check no HTML tag exists
        assert not re.search(r'<[^>]+>', md_content), f'HTML tag found in {p["handle"]}.md!'
        
        # Save product MD
        out_path = PRODUCTS_MD_DIR / f'{p["handle"]}.md'
        with open(out_path, 'w', encoding='utf-8') as f:
            f.write(md_content)
            
        # Update JSON record with pure markdown
        p['descriptionMarkdown'] = clean_desc

    print(f'Successfully created 80 individual Markdown files in {PRODUCTS_MD_DIR}')
    
    # Save updated JSON
    with open(DATA_DIR / 'products.json', 'w', encoding='utf-8') as f:
        json.dump(clean_products, f, ensure_ascii=False, indent=2)
    print('Updated data/products.json with descriptionMarkdown')

    # Generate CATALOG.md
    catalog_md = generate_catalog_index(clean_products)
    with open(CONTENT_DIR / 'CATALOG.md', 'w', encoding='utf-8') as f:
        f.write(catalog_md)
    print(f'Generated master catalog index at {CONTENT_DIR / "CATALOG.md"}')

if __name__ == '__main__':
    main()
