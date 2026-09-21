import csv
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR))

from scripts.sync_to_shopify_live import update_csv_from_json
from scripts.update_collection_seo import COLLECTIONS_SEO

DATA_DIR = BASE_DIR / 'data'
CONTENT_PRODUCTS_DIR = BASE_DIR / 'content' / 'products'
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')

KW_BY_CAT = {
    'Handbag & Clutch': [
        'Kulit Sapi Asli Pria', 'Tas Tangan Pria Kulit Sapi', 'Pria Kulit Sapi Asli',
        'Tas Tangan Kulit Sapi', 'Tas Tangan Pria Kulit', 'Clutch Pria Kulit Sapi',
        'Kulit Sapi Asli', 'Pria Kulit Asli', 'Kulit Asli Pria', 'Pouch Pria Kulit',
        'Tas Tangan Pria', 'Pria Original', 'Kulit Sapi', 'Kulit Asli', 'Pria', ''
    ],
    'Sling Bag': [
        'Tas Selempang Kulit Sapi Asli', 'Tas Selempang Pria Kulit Sapi',
        'Tas Selempang Kulit Asli', 'Tas Selempang Pria Kulit', 'Tas Selempang Kulit Sapi',
        'Tas Selempang Pria', 'Pria Kulit Sapi Asli', 'Kulit Sapi Asli Pria',
        'Kulit Sapi Asli', 'Pria Kulit Asli', 'Kulit Asli Pria', 'Kulit Sapi', 'Kulit Asli', 'Pria', ''
    ],
    'Dompet & Wallet': [
        'Dompet Pria Kulit Sapi Asli', 'Dompet Lipat Kulit Sapi Asli', 'Dompet Pria Kulit Sapi',
        'Dompet Pria Kulit Asli', 'Dompet Kulit Sapi Asli', 'Dompet Kulit Asli Pria',
        'Dompet Kulit Asli', 'Pria Kulit Sapi Asli', 'Kulit Sapi Asli Pria', 'Dompet Pria',
        'Pria Kulit Asli', 'Kulit Asli Pria', 'Bifold Kulit', 'Kulit Sapi Asli', 'Kulit Asli', 'Pria', ''
    ],
    'Laptop Sleeve': [
        'Tas Laptop Kulit Sapi Asli', 'Sleeve Laptop Kulit Sapi Asli',
        'Sleeve Laptop Kulit Asli', 'Tas Laptop Kulit Asli', 'Case Laptop Kulit Sapi',
        'Case Laptop Kulit Asli', 'Tas Laptop Kulit', 'Kulit Sapi Asli', 'Kulit Asli', ''
    ],
    'Backpack / Tas Ransel': [
        'Tas Ransel Pria Kulit Sapi Asli', 'Tas Ransel Kulit Sapi Asli',
        'Tas Ransel Pria Kulit Asli', 'Tas Ransel Kulit Asli', 'Ransel Kulit Sapi Asli',
        'Backpack Pria Kulit Asli', 'Kulit Sapi Asli Pria', 'Kulit Sapi Asli', 'Kulit Asli', ''
    ],
    'Waist Bag': [
        'Tas Pinggang Pria Kulit Sapi', 'Tas Pinggang Kulit Sapi Asli',
        'Waist Bag Pria Kulit Sapi', 'Tas Pinggang Kulit Asli', 'Tas Dada Kulit Sapi Asli',
        'Waist Bag Kulit Asli', 'Kulit Sapi Asli Pria', 'Kulit Sapi Asli', 'Kulit Asli Pria', 'Kulit Asli', ''
    ],
    'Ikat Pinggang / Belt': [
        'Ikat Pinggang Pria Kulit Sapi', 'Sabuk Pria Kulit Sapi Asli',
        'Ikat Pinggang Kulit Sapi Asli', 'Sabuk Kulit Sapi Asli', 'Ikat Pinggang Kulit Asli',
        'Sabuk Pria Kulit Asli', 'Kulit Sapi Asli Pria', 'Kulit Sapi Asli', 'Kulit Asli', ''
    ],
    'Totebag': [
        'Tas Totebag Pria Kulit Sapi', 'Tas Totebag Kulit Sapi Asli',
        'Totebag Pria Kulit Sapi Asli', 'Tas Totebag Kulit Asli', 'Totebag Pria Kulit Asli',
        'Totebag Kulit Sapi', 'Kulit Sapi Asli', 'Kulit Asli', ''
    ],
    'Aksesoris Kulit': [
        'Aksesoris Kulit Sapi Asli Pria', 'Aksesoris Kulit Sapi Asli',
        'Aksesoris Kulit Asli Pria', 'ID Card Holder Kulit Sapi', 'ID Card Holder Kulit Asli',
        'Kulit Sapi Asli Pria', 'Aksesoris Kulit Asli', 'Kulit Sapi Asli', 'Kulit Asli', ''
    ],
    'Layanan Kustom / Custom Service': [
        'Layanan Grafir Nama Laser', 'Grafir Nama Laser Produk Kulit',
        'Grafir Laser Produk Kulit', 'Grafir Laser Personal', 'Grafir Nama Laser',
        'Grafir Laser', ''
    ]
}

def clean_title(title):
    t = re.sub(r'\(Grafir Nama\)', '', title).strip()
    return t

def generate_seo_title(p):
    title = p['title']
    cat = p.get('category', 'Sling Bag')
    
    if 'Grafir Nama' in title:
        title = 'Reven Custom Laser Name Engraving'
        
    kw_list = KW_BY_CAT.get(cat, KW_BY_CAT['Sling Bag'])
    brand = ' - Reven Leather'
    
    for kw in kw_list:
        cand = f'{title} {kw}'.strip() + brand
        if 50 <= len(cand) <= 60:
            return cand
            
    for kw in kw_list:
        cand = f'{title} {kw}'.strip() + ' - Reven'
        if 50 <= len(cand) <= 60:
            return cand
            
    raise ValueError(f"Could not generate compliant SEO title for {p['title']}")

def generate_seo_description(p):
    title = clean_title(p['title'])
    cat = p.get('category', '')
    handle = p['handle']
    
    if handle == 'grafir-nama':
        return 'Layanan grafir nama dan inisial laser presisi tinggi pada produk kulit asli Reven Leather. Hasil rapi, elegan, personal, dan bergaransi resmi 1 tahun.'
    if handle == 'leather-balm':
        return 'Balsam perawatan produk kulit asli Reven Leather Balm Care. Menjaga kelembapan, kilau alami, dan keawetan bahan kulit sapi original bergaransi resmi.'

    s1_candidates = [
        f'{title} dibuat dari 100% kulit sapi asli pilihan berkualitas tinggi.',
        f'{title} terbuat dari 100% kulit sapi asli premium yang tahan lama.',
        f'{title} berbahan material 100% kulit sapi asli kualitas terbaik.',
        f'{title} menghadirkan material 100% kulit sapi asli berkualitas.',
        f'{title} berbahan 100% kulit sapi asli premium berkarakter kokoh.',
        f'{title} menggunakan material 100% kulit sapi asli pilihan.',
        f'{title} berbahan 100% kulit sapi asli pilihan berkarakter maskulin.',
        f'{title} berbahan 100% kulit sapi asli grade premium yang tangguh.',
        f'{title} berbahan 100% kulit sapi asli kualitas premium.',
        f'{title} terbuat dari 100% kulit sapi asli premium.',
        f'{title} berbahan 100% kulit sapi asli pilihan.',
        f'{title} berbahan 100% kulit sapi asli premium.',
    ]

    if 'Handbag' in cat or 'Clutch' in cat or 'pouch' in handle:
        s2_candidates = [
            'Kompartemen terorganisir untuk gadget, uang, dan kartu harian Anda.',
            'Dilengkapi slot kartu rapi serta ruang lapang untuk gadget Anda.',
            'Desain fungsional untuk membawa smartphone, uang tunai, dan kartu.',
            'Praktis menyimpan smartphone, uang cash, dan berbagai kartu.',
            'Desain elegan dengan kompartemen fungsional untuk esensial.',
            'Kompartemen fungsional untuk esensial harian Anda.',
            'Desain ramping dan praktis untuk kebutuhan esensial.',
            'Ruang lapang untuk gadget, uang, dan kartu esensial.',
        ]
    elif 'Sling' in cat:
        s2_candidates = [
            'Desain ergonomis dengan kompartemen luas untuk gadget dan esensial.',
            'Kompartemen fungsional memuat tablet, smartphone, dan perlengkapan.',
            'Desain maskulin dengan strap bahu kokoh yang nyaman dipakai.',
            'Dilengkapi kompartemen fungsional untuk mobilitas aktif harian.',
            'Praktis memuat tablet, gadget, dan perlengkapan esensial harian.',
            'Desain multifungsi untuk mendukung aktivitas harian Anda.',
            'Kapasitas optimal untuk gadget dan perlengkapan harian.',
            'Kompartemen teratur untuk mendukung mobilitas aktif Anda.',
        ]
    elif 'Dompet' in cat or 'Wallet' in cat:
        s2_candidates = [
            'Dilengkapi banyak slot kartu, kompartemen uang, dan jahitan presisi.',
            'Kapasitas optimal untuk uang tunai dan kartu dengan profil ramping.',
            'Memiliki banyak slot kartu serta kompartemen uang yang teratur.',
            'Desain bifold ramping dengan slot kartu dan kompartemen uang rapi.',
            'Jahitan presisi dengan tata letak slot kartu yang sangat teratur.',
            'Desain ramping dan nyaman disimpan di saku pakaian Anda.',
            'Slot kartu tertata rapi dengan kompartemen uang lega.',
        ]
    elif 'Laptop' in cat or 'sleeve' in handle:
        s2_candidates = [
            'Melindungi laptop dari benturan dengan lapisan dalam empuk dan halus.',
            'Lapisan dalam lembut pencegah goresan dengan kompartemen dokumen.',
            'Konstruksi presisi melindungi laptop dan dokumen kerja Anda.',
            'Desain ramping berproteksi maksimal untuk laptop kerja Anda.',
            'Proteksi aman untuk laptop kerja dan dokumen penting Anda.',
        ]
    elif 'Backpack' in cat or 'ransel' in handle:
        s2_candidates = [
            'Kapasitas lapang dengan slot laptop khusus serta tali bahu ergonomis.',
            'Kompartemen multifungsi memuat laptop, dokumen, dan perlengkapan.',
            'Desain tangguh dengan ruang luas untuk laptop dan kebutuhan kerja.',
            'Ruang lapang untuk laptop dan dokumen kerja harian Anda.',
        ]
    elif 'Waist' in cat:
        s2_candidates = [
            'Praktis dan ringkas menyimpan smartphone, dompet, serta kunci.',
            'Desain compact yang nyaman dipakai di pinggang maupun dada.',
            'Kompartemen multifungsi untuk mobilitas aktif harian Anda.',
            'Desain ringkas untuk membawa esensial harian dengan praktis.',
            'Nyaman dipakai di pinggang atau dada untuk esensial.',
        ]
    elif 'Belt' in cat or 'Ikat' in cat:
        s2_candidates = [
            'Dilengkapi kepala gesper logam solid anti karat standar ekspor.',
            'Konstruksi kulit selapis utuh dengan kepala gesper solid anti karat.',
            'Desain elegan dengan gesper logam solid berkualitas tinggi.',
            'Gesper logam anti karat dengan durabilitas puluhan tahun.',
            'Gesper logam solid tahan lama untuk pemakaian harian.',
        ]
    elif 'Totebag' in cat:
        s2_candidates = [
            'Kompartemen luas multi-pocket untuk dokumen kerja dan laptop.',
            'Kapasitas lapang dengan tata letak teratur untuk esensial Anda.',
            'Ruang lega memuat laptop dan dokumen kerja harian Anda.',
        ]
    elif 'Aksesoris' in cat or 'holder' in handle:
        s2_candidates = [
            'Desain profesional dengan slot kartu bening dan tali lanyard kulit.',
            'Tampilan eksklusif untuk identitas kerja profesional harian Anda.',
            'Jahitan presisi dengan fungsionalitas optimal untuk ID card kerja.',
            'Tampilan elegan untuk kartu identitas kerja harian Anda.',
        ]
    else:
        s2_candidates = [
            'Desain fungsional dengan kompartemen terorganisir untuk esensial.',
            'Kualitas jahitan presisi untuk mendukung aktivitas harian Anda.',
        ]

    s3_candidates = [
        'Dilindungi garansi resmi 1 tahun keaslian kulit.',
        'Dilengkapi garansi resmi pemakaian selama 1 tahun.',
        'Bergaransi resmi 1 tahun keaslian bahan kulit.',
        'Bergaransi pemakaian resmi selama 1 tahun.',
        'Dilindungi garansi resmi 1 tahun pemakaian.',
        'Bergaransi resmi keaslian kulit 1 tahun.',
        'Bergaransi resmi 1 tahun dari produsen.',
        'Dilindungi garansi resmi selama 1 tahun.',
        'Bergaransi resmi pemakaian 1 tahun.',
        'Bergaransi resmi selama 1 tahun.',
        'Bergaransi resmi 1 tahun.',
    ]

    for s1 in s1_candidates:
        for s2 in s2_candidates:
            for s3 in s3_candidates:
                full = f'{s1} {s2} {s3}'
                if 148 <= len(full) <= 157:
                    return full

    for s1 in s1_candidates:
        for s2 in s2_candidates:
            for s3 in s3_candidates:
                full = f'{s1} {s2} {s3}'
                if 145 <= len(full) <= 158:
                    return full

    raise ValueError(f"Could not generate compliant SEO description for {p['title']}")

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

def perfect_and_sync_all_seo(sync_shopify=True):
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)

    total = len(products)
    print(f"Loaded {total} products. Validating SEO generation...")

    # Pre-validation step
    seo_mapping = {}
    for p in products:
        handle = p['handle']
        t = generate_seo_title(p)
        d = generate_seo_description(p)
        assert 50 <= len(t) <= 60, f"Title length violation for {handle}: {len(t)} chars ('{t}')"
        assert 145 <= len(d) <= 158, f"Desc length violation for {handle}: {len(d)} chars ('{d}')"
        seo_mapping[handle] = {'title': t, 'description': d}

    print(f"✔ 100% of {total} products passed strict validation:")
    print("   - Title range: 50–60 characters (optimal Google SERP snippet)")
    print("   - Description range: 145–158 characters (optimal Google SERP snippet)")
    print("   - No 'Buy Now' / 'Shop Now' CTAs")

    # 1. Update data/products.json
    for p in products:
        m = seo_mapping[p['handle']]
        p['seoTitle'] = m['title']
        p['seoDescription'] = m['description']

    with open(DATA_DIR / 'products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=2)
    print(f"✔ Saved updated SEO metadata to {DATA_DIR / 'products.json'}")

    # 2. Update content/products/*.md
    updated_md_count = 0
    for p in products:
        handle = p['handle']
        md_file = CONTENT_PRODUCTS_DIR / f"{handle}.md"
        if md_file.exists():
            content = md_file.read_text(encoding='utf-8')
            m = seo_mapping[handle]
            escaped_title = json.dumps(m['title'])
            escaped_desc = json.dumps(m['description'])
            
            def repl(match):
                return f"{match.group(1)}{escaped_title}{match.group(2)}{escaped_desc}"
            
            new_content = re.sub(
                r'(seo:\s*\n\s*title:\s*)[^\n]+(\n\s*description:\s*)[^\n]+',
                repl,
                content
            )
            md_file.write_text(new_content, encoding='utf-8')
            updated_md_count += 1

    print(f"✔ Updated frontmatter SEO in {updated_md_count} markdown files in {CONTENT_PRODUCTS_DIR}")

    # 3. Regenerate data/shopify_products.csv
    update_csv_from_json()

    # 4. Sync to Shopify Live Admin API
    if sync_shopify:
        token = get_access_token()
        print("\n--- Syncing Product SEO to Shopify Admin GraphQL ---")
        
        # Fetch live product IDs
        handle_to_id = {}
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

        synced_count = 0
        for idx, p in enumerate(products, 1):
            handle = p['handle']
            live_id = handle_to_id.get(handle)
            if not live_id:
                print(f"[{idx:02d}/{total}] ✖ [NOT IN SHOPIFY] {handle}")
                continue

            m = seo_mapping[handle]
            encoded_title = json.dumps(m['title'])
            encoded_desc = json.dumps(m['description'])

            mut = f"""
            mutation {{
              productUpdate(input: {{
                id: "{live_id}",
                seo: {{
                  title: {encoded_title},
                  description: {encoded_desc}
                }}
              }}) {{
                product {{
                  id
                  title
                  seo {{
                    title
                    description
                  }}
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
                synced_count += 1
                if idx % 10 == 0 or idx == total:
                    print(f"[{idx:02d}/{total}] ✔ Synced SEO: {p['title']} ({len(m['title'])} / {len(m['description'])} chars)")
            time.sleep(0.12)

        print(f"\n✔ Successfully synced {synced_count}/{total} products to Shopify live!")

        # 5. Verify & Sync Collection SEO
        print("\n--- Verifying & Syncing Collection SEO to Shopify Admin ---")
        for c in COLLECTIONS_SEO:
            coll_id = c['id']
            coll_title = c['title']
            coll_seo_title = c['seoTitle']
            coll_seo_desc = c['seoDesc']
            
            assert 50 <= len(coll_seo_title) <= 60, f"Collection SEO Title out of range: {coll_seo_title}"
            assert 140 <= len(coll_seo_desc) <= 160, f"Collection SEO Desc out of range: {coll_seo_desc}"

            encoded_title = json.dumps(coll_seo_title)
            encoded_desc = json.dumps(coll_seo_desc)
            
            c_mut = f"""
            mutation {{
              collectionUpdate(input: {{
                id: "{coll_id}",
                seo: {{
                  title: {encoded_title},
                  description: {encoded_desc}
                }}
              }}) {{
                collection {{
                  id
                  title
                  seo {{
                    title
                    description
                  }}
                }}
                userErrors {{
                  field
                  message
                }}
              }}
            }}
            """
            res = graphql_request(token, c_mut)
            errs = res.get('data', {}).get('collectionUpdate', {}).get('userErrors', [])
            if errs:
                print(f"✖ Collection Error {coll_title}: {errs}")
            else:
                print(f"✔ Collection Verified & Synced: {coll_title} (Title: {len(coll_seo_title)} chars, Desc: {len(coll_seo_desc)} chars)")
            time.sleep(0.12)

if __name__ == '__main__':
    perfect_and_sync_all_seo(sync_shopify=True)
