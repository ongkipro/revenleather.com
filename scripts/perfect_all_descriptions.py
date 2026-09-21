import json
import re
import sys
import time
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR))
from scripts.harmonize_pricing_and_descriptions import PERFECTED_DESCRIPTIONS

DATA_DIR = BASE_DIR / 'data'
CONTENT_PRODUCTS_DIR = BASE_DIR / 'content' / 'products'
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')

def clean_bullets(text):
    lines = text.split('\n')
    bullets = []
    for line in lines:
        line_clean = re.sub(r'^[●•\*\-\s\d\.]+', '', line).strip()
        if line_clean and not any(line_clean.lower().startswith(k) for k in [
            'features:', 'overview:', 'include:', 'size:', 'spesifikasi:', 'kelengkapan:'
        ]):
            # Remove marketplace noise
            line_clean = re.sub(r'(?i)\b(cod|ready stock|reseller|dropship|bintang 5|promo)\b', '', line_clean).strip()
            if len(line_clean) > 2:
                bullets.append(line_clean)
    return bullets

def detect_leather_type(combined_text):
    low = combined_text.lower()
    if 'crazy horse' in low:
        return 'Crazy Horse Leather'
    if 'nappa woven' in low or 'woven' in low:
        return 'Nappa Woven Leather'
    if 'nappa' in low:
        return 'Nappa Leather'
    if 'natural mill' in low:
        return 'Natural Mill Leather'
    if 'pull up' in low or 'pull-up' in low:
        return 'Pull-Up Leather'
    if 'cattivo' in low:
        return 'Cattivo Italian Inspired Leather'
    if 'nubuck' in low:
        return 'Nubuck Cowhide Leather'
    return 'Full Grain Cowhide Leather'

def clean_intro_text(text, title):
    t = re.sub(r'(?i)^[A-Z\s]+(by reven leather|original handmade)[:\s-]*', '', text).strip()
    t = re.sub(r'(?i)material:\s*[^\n]+', '', t).strip()
    t = re.sub(r'(?i)\b(gan|kak|sis|bro|boss)\b', 'Anda', t)
    t = re.sub(r'\s+', ' ', t).strip()
    return t

def generate_perfected_description(p, scraped_p):
    handle = p['handle']
    
    # 1. Use handcrafted if present
    if handle in PERFECTED_DESCRIPTIONS:
        handcrafted = PERFECTED_DESCRIPTIONS[handle]
        return handcrafted['html'], handcrafted['markdown']

    title = p['title']
    cat = p['type']
    raw = scraped_p.get('rawDescription', {})
    blocks = raw.get('blocks', []) if isinstance(raw, dict) else []
    desc_text = scraped_p.get('descriptionText', '')

    material_raw = ''
    features = []
    overview = {}
    includes = []
    intro_paras = []
    size_raw = ''

    for b in blocks:
        t = b.get('text', '').strip()
        if not t:
            continue
            
        t_lower = t.lower()
        if t_lower.startswith('material:'):
            material_raw = t.split(':', 1)[1].strip()
        elif t_lower.startswith(('features:', 'keunggulan:')):
            features.extend(clean_bullets(t))
        elif t_lower.startswith(('overview:', 'spesifikasi:')):
            for item in clean_bullets(t):
                if ':' in item:
                    k, v = item.split(':', 1)
                    overview[k.strip().lower()] = v.strip()
                else:
                    features.append(item)
        elif t_lower.startswith(('include:', 'kelengkapan:')):
            includes.extend(clean_bullets(t))
        elif t_lower.startswith(('size:', 'dimensi:', 'ukuran:')):
            size_val = t.split(':', 1)[1].strip()
            size_clean = re.sub(r'^[●•\*\-\s]+', '', size_val).strip()
            if size_clean:
                size_raw = size_clean
        elif any(t.startswith(b_char) for b_char in ['●', '•', '-']):
            for item in clean_bullets(t):
                if any(x in item.lower() for x in ['box', 'sertifikat', 'garansi', 'gift', 'dustbag']):
                    includes.append(item)
                else:
                    features.append(item)
        elif len(t) > 50 and not t.lower().endswith('by reven leather'):
            cleaned_p = clean_intro_text(t, title)
            if cleaned_p and len(cleaned_p) > 30:
                if not features:
                    intro_paras.append(cleaned_p)

    leather_type = detect_leather_type(f"{material_raw} {p.get('tags', '')} {title} {desc_text}")
    
    # Dimensions
    dim = overview.get('ukuran') or size_raw or overview.get('dimensi') or ''
    dim = re.sub(r'^[●•\*\-\s]+', '', dim).strip()
    
    # Colors
    colors = overview.get('warna') or ', '.join([v['title'] for v in p['variants'] if v['title'] != 'Default Title'])
    if not colors or colors.lower() == 'default title':
        colors = 'Hitam & Cokelat'
        
    # Model
    model = overview.get('model') or cat

    # Lining
    lining = overview.get('bahan furing') or overview.get('furing') or 'Furing Suede Poliester Halus & Lembut'

    # Fallback intro if empty
    if not intro_paras:
        intro_paras.append(
            f"{title} adalah karya autentik dari Reven Leather yang memadukan keanggunan maskulin, "
            f"fungsionalitas modern, dan daya tahan material kulit sapi asli grade premium. "
            f"Dibuat presisi oleh pengrajin lokal berpengalaman untuk menemani esensial harian Anda."
        )

    # Clean Features
    dedup_features = []
    for f in features:
        f_clean = re.sub(r'^[●•\*\-\s]+', '', f).strip()
        if f_clean and f_clean not in dedup_features and len(f_clean) > 4:
            dedup_features.append(f_clean)

    # --- HTML BUILDER (Shopify Live) ---
    html = []
    html.append(f'<h3>{title} by Reven Leather</h3>')
    html.append(f'<p><strong>Material: 100% Full Grain Genuine Cowhide Leather ({leather_type})</strong></p>')
    
    for ip in intro_paras[:2]:
        html.append(f'<p>{ip}</p>')

    if dedup_features:
        html.append('<h3>Fitur &amp; Keunggulan Utama</h3>')
        html.append('<ul>')
        for f in dedup_features:
            if ':' in f:
                fk, fv = f.split(':', 1)
                html.append(f'  <li><strong>{fk.strip()}:</strong> {fv.strip()}</li>')
            else:
                html.append(f'  <li>{f}</li>')
        html.append('</ul>')

    html.append('<h3>Spesifikasi &amp; Dimensi</h3>')
    html.append('<ul>')
    html.append(f'  <li><strong>Bahan Luar:</strong> 100% Kulit Sapi Asli ({leather_type})</li>')
    html.append(f'  <li><strong>Bahan Dalam:</strong> {lining}</li>')
    if dim:
        html.append(f'  <li><strong>Dimensi:</strong> {dim}</li>')
    if colors:
        html.append(f'  <li><strong>Pilihan Warna:</strong> {colors}</li>')
    html.append(f'  <li><strong>Model Penggunaan:</strong> {model}</li>')
    html.append('</ul>')

    html.append('<h3>Paket Pembelian &amp; Kelengkapan</h3>')
    html.append('<ul>')
    html.append(f'  <li>1x {title} Original</li>')
    html.append('  <li>1x Box Kemasan Eksklusif Reven Leather</li>')
    html.append('  <li>1x Sertifikat Keaslian 100% Kulit Sapi Asli</li>')
    html.append('  <li>1x Kartu Garansi Resmi 1 Tahun Reven Leather</li>')
    for inc in includes:
        if any(w in inc.lower() for w in ['gift', 'dompet stnk', 'card holder', 'pouch', 'bonus']):
            clean_inc = re.sub(r'^[●•\*\-\s]+', '', inc).strip()
            html.append(f'  <li>1x Bonus {clean_inc}</li>')
            break
    html.append('</ul>')

    html.append('<h3>Jaminan Garansi Resmi 1 Tahun</h3>')
    html.append('<p>Setiap produk Reven Leather dilindungi garansi resmi selama 1 tahun mencakup keaslian 100% kulit sapi alami, ketahanan jahitan nilon presisi, dan kelancaran ritsleting. Produk mendukung layanan grafir nama laser personal.</p>')

    full_html = '\n'.join(html)

    # --- MARKDOWN BUILDER (Local Content) ---
    md = []
    md.append(f'# {title}')
    md.append(f'### {title} by Reven Leather')
    md.append(f'**Material: 100% Full Grain Genuine Cowhide Leather ({leather_type})**\n')
    for ip in intro_paras[:2]:
        md.append(ip)
    md.append('\n### Fitur & Keunggulan Utama')
    for f in dedup_features:
        if ':' in f:
            fk, fv = f.split(':', 1)
            md.append(f'- **{fk.strip()}**: {fv.strip()}')
        else:
            md.append(f'- {f}')
    md.append('\n### Spesifikasi & Dimensi')
    md.append(f'- **Bahan Luar**: 100% Kulit Sapi Asli ({leather_type})')
    md.append(f'- **Bahan Dalam**: {lining}')
    if dim:
        md.append(f'- **Dimensi**: {dim}')
    if colors:
        md.append(f'- **Pilihan Warna**: {colors}')
    md.append(f'- **Model Penggunaan**: {model}')
    md.append('\n### Paket Pembelian & Kelengkapan')
    md.append(f'- 1x {title} Original')
    md.append('- 1x Box Kemasan Eksklusif Reven Leather')
    md.append('- 1x Sertifikat Keaslian 100% Kulit Sapi Asli')
    md.append('- 1x Kartu Garansi Resmi 1 Tahun Reven Leather')
    for inc in includes:
        if any(w in inc.lower() for w in ['gift', 'dompet stnk', 'card holder', 'pouch', 'bonus']):
            clean_inc = re.sub(r'^[●•\*\-\s]+', '', inc).strip()
            md.append(f'- 1x Bonus {clean_inc}')
            break
    md.append('\n### Jaminan Garansi Resmi 1 Tahun')
    md.append('Setiap produk Reven Leather dilindungi garansi resmi selama 1 tahun mencakup keaslian 100% kulit sapi alami, ketahanan jahitan nilon presisi, dan kelancaran ritsleting. Produk mendukung layanan grafir nama laser personal.')

    full_md = '\n'.join(md)

    return full_html, full_md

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

def update_local_and_shopify(sync_shopify=True):
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)
    with open(DATA_DIR / 'scraped_products.json', 'r', encoding='utf-8') as f:
        scraped_products = {p['slug']: p for p in json.load(f)}

    token = get_access_token() if sync_shopify else None
    total = len(products)

    # 1. Fetch live products from Shopify to map handle -> live ID
    handle_to_id = {}
    if sync_shopify:
        print("Fetching live product IDs from Shopify...")
        q = """
        {
          products(first: 100) {
            nodes {
              id
              handle
              title
            }
          }
        }
        """
        r = graphql_request(token, q)
        for n in r['data']['products']['nodes']:
            handle_to_id[n['handle']] = n['id']
        print(f"Found {len(handle_to_id)} live products on Shopify.")

    print(f"\n--- Processing & Perfecting Descriptions for {total} Products ---")
    
    updated_local = 0
    updated_shopify = 0

    for idx, p in enumerate(products, 1):
        handle = p['handle']
        scraped_p = scraped_products.get(handle, {})
        html_desc, md_desc = generate_perfected_description(p, scraped_p)

        # Update local product dictionary
        p['descriptionHtml'] = html_desc
        p['descriptionMarkdown'] = md_desc
        updated_local += 1

        # Update local Markdown file
        md_file = CONTENT_PRODUCTS_DIR / f"{handle}.md"
        if md_file.exists():
            existing_content = md_file.read_text(encoding='utf-8')
            if '---' in existing_content:
                parts = existing_content.split('---', 2)
                if len(parts) >= 3:
                    fm = parts[1]
                    new_file_content = f"---{fm}---\n{md_desc}\n"
                    md_file.write_text(new_file_content, encoding='utf-8')

        # Sync to Shopify
        if sync_shopify:
            live_id = handle_to_id.get(handle)
            if not live_id:
                print(f"[{idx:02d}/{total}] ✖ [NOT FOUND IN SHOPIFY] {handle}")
                continue

            encoded_desc = json.dumps(html_desc)
            mut = f"""
            mutation {{
              productUpdate(input: {{
                id: "{live_id}",
                descriptionHtml: {encoded_desc}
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
            res = graphql_request(token, mut)
            p_update = res.get('data', {}).get('productUpdate', {})
            errs = p_update.get('userErrors', [])
            if errs:
                print(f"[{idx:02d}/{total}] ✖ [ERROR] {p['title']}: {errs}")
            else:
                updated_shopify += 1
                print(f"[{idx:02d}/{total}] ✔ Perfected & Synced: {p['title']}")
            
            time.sleep(0.12)  # Respect API limits

    # Save data/products.json
    with open(DATA_DIR / 'products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=2)
    print(f"\n✔ Saved {updated_local} updated products to data/products.json")

    if sync_shopify:
        print(f"✔ Successfully synced {updated_shopify}/{total} products to Shopify Live Admin!")

if __name__ == '__main__':
    update_local_and_shopify(sync_shopify=True)
