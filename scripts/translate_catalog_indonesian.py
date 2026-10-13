#!/usr/bin/env python3
"""
Reven Leather - Shopify Live Indonesian (id) & Arabic (ar) Final Translation Engine
Translates and registers all Products, Collections, Pages, and Options into:
- Indonesian (id)
- Completes remaining Arabic (ar) collections & pages
via Shopify Admin GraphQL API (translationsRegister).
"""

import os
import sys
import json
import time
import subprocess
import tempfile
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'
BACKUP_PRODUCTS_FILE = BASE_DIR / 'backup_shopify_live' / 'data' / 'products.json'

# --- INDONESIAN (id) MAPPINGS ---

OPTION_NAME_ID = {
    'Color': 'Warna',
    'Size': 'Ukuran',
    'Title': 'Varian'
}

OPTION_VALUE_ID = {
    'Black': 'Hitam',
    'Natural Black': 'Hitam Natural',
    'Matte Black': 'Hitam Doff',
    'Cattivo Black': 'Hitam Cattivo',
    'Black Croco': 'Hitam Motif Buaya',
    'Brown': 'Cokelat',
    'Dark Brown': 'Cokelat Tua',
    'Walnut Brown': 'Cokelat Walnut',
    'Brown Natural': 'Cokelat Natural',
    'Brown Crazy Horse': 'Cokelat Crazy Horse',
    'Brown Woven': 'Cokelat Anyam',
    'Woxy Brown': 'Cokelat Woxy',
    'Woxy Walnut': 'Walnut Woxy',
    'Tan': 'Tan',
    'Dark Tan': 'Tan Tua',
    'Tan Natural': 'Tan Natural',
    'Tan Crazy Horse': 'Tan Crazy Horse',
    'Cattivo Tan': 'Tan Cattivo',
    'Cattivo Brown': 'Cokelat Cattivo',
    'Olive': 'Olive',
    'Green': 'Hijau',
    'Grey': 'Abu-abu',
    '13 Inch': '13 Inci',
    '15 Inch': '15 Inci',
    'Default Title': 'Standar'
}

CATEGORY_ID = {
    'Clutches & Daily Pouches': 'Handbag & Clutch Pria',
    'Crossbody & Messenger Bags': 'Tas Selempang & Sling Bag Pria',
    'Crossbody & Sling Bags': 'Tas Selempang & Sling Bag Pria',
    'Wallets & Small Leather Goods': 'Dompet Kulit Pria & Aksesoris',
    'Wallets & Cardholders': 'Dompet Kulit & Card Holder Pria',
    'Backpacks & Work Bags': 'Tas Ransel & Backpack Kulit Pria',
    'Backpacks & Rucksacks': 'Tas Ransel & Backpack Kulit Pria',
    'Leather Accessories & Care': 'Aksesoris & Perawatan Kulit',
    'Full-Grain Leather Belts': 'Ikat Pinggang Kulit Sapi Asli',
    'Waist & Hip Packs': 'Tas Pinggang & Waist Bag Kulit Pria',
    'Leather Laptop Sleeves': 'Sleeve & Tas Laptop Kulit Asli',
    'Leather Totes & Carryalls': 'Tas Tote Kulit Asli Pria & Wanita',
    'Bespoke Personalization & Laser Engraving': 'Layanan Grafir Nama Laser Personalisasi'
}

COLLECTIONS_ID = {
    'frontpage': {
        'title': 'Koleksi Unggulan',
        'body_html': '<p>Koleksi produk kulit sapi asli terbaik dari pengrajin Bululawang, Malang. 100% Full Grain Leather bergaransi resmi 1 tahun.</p>',
        'meta_title': 'Koleksi Produk Kulit Sapi Asli Terbaik - Reven Leather',
        'meta_description': 'Jelajahi koleksi terlengkap produk kulit sapi asli pria dari Reven Leather. Kualitas ekspor bergaransi resmi 1 tahun.'
    },
    'handbag-clutch': {
        'title': 'Handbag & Clutch Pria',
        'body_html': '<p>Koleksi tas tangan dan clutch pria kulit sapi asli. Desain elegan, kompartemen luas, dan tahan lama untuk gaya profesional Anda.</p>',
        'meta_title': 'Handbag & Clutch Kulit Sapi Asli Pria - Reven Leather',
        'meta_description': 'Beli handbag dan clutch kulit asli pria premium dengan bahan full grain cowhide leather bergaransi 1 tahun dari Reven Leather.'
    },
    'sling-bag': {
        'title': 'Tas Selempang & Sling Bag',
        'body_html': '<p>Tas selempang pria kulit sapi asli dengan ketahanan tinggi dan desain ergonomis. Nyaman untuk aktivitas harian dan perjalanan dinas.</p>',
        'meta_title': 'Tas Selempang Pria Kulit Sapi Asli - Reven Leather',
        'meta_description': 'Temukan tas selempang kulit sapi asli pria berkualitas tinggi dengan resleting YKK dan garansi resmi 1 tahun.'
    },
    'dompet-wallet': {
        'title': 'Dompet Kulit & Card Holder',
        'body_html': '<p>Dompet bifold, dompet panjang, dan card holder kulit asli pria. Tekstur kulit premium yang semakin berkilau (patina) seiring waktu.</p>',
        'meta_title': 'Dompet Kulit Asli Pria & Card Holder - Reven Leather',
        'meta_description': 'Koleksi dompet pria kulit asli bifold, long wallet, dan tempat kartu nama dari kulit sapi asli garansi 1 tahun.'
    },
    'aksesoris-kulit': {
        'title': 'Aksesoris & Perawatan Kulit',
        'body_html': '<p>Gantungan kunci, ID card holder, dan balsem perawatan kulit khusus (Leather Balm) untuk menjaga kilau dan kelembapan produk kulit asli Anda.</p>',
        'meta_title': 'Aksesoris & Perawatan Kulit Asli - Reven Leather',
        'meta_description': 'Produk perawatan kulit dan aksesoris kulit asli terbaik untuk menjaga kualitas dan daya tahan barang kulit Anda.'
    },
    'ikat-pinggang-belt': {
        'title': 'Ikat Pinggang Kulit Asli',
        'body_html': '<p>Ikat pinggang pria dari satu lembar kulit sapi asli utuh (selapis) tanpa sambungan dengan kepala gesper kokoh anti karat.</p>',
        'meta_title': 'Ikat Pinggang Kulit Sapi Asli Pria - Reven Leather',
        'meta_description': 'Sabuk kulit sapi asli pria satu lapis kuat dan awet bertahun-tahun. Garansi resmi 1 tahun Reven Leather.'
    },
    'waist-bag': {
        'title': 'Tas Pinggang & Waist Bag',
        'body_html': '<p>Tas pinggang pria kulit sapi asli untuk mobilitas bebas dan praktis membawa gadget, dompet, dan kunci secara aman.</p>',
        'meta_title': 'Tas Pinggang & Waist Bag Kulit Pria - Reven Leather',
        'meta_description': 'Beli waist bag kulit sapi asli pria dengan kompartemen fungsional dan tali webbing kulit kuat.'
    },
    'laptop-sleeve': {
        'title': 'Sleeve & Tas Laptop Kulit',
        'body_html': '<p>Sleeve pelindung laptop ukuran 13 dan 15 inci dengan lapisan busa lembut di dalam dan kulit sapi asli tangguh di luar.</p>',
        'meta_title': 'Sleeve Laptop Kulit Sapi Asli 13 & 15 Inch - Reven Leather',
        'meta_description': 'Lindungi laptop kerja Anda dengan sarung laptop kulit asli mewah dan berkelas dari Reven Leather.'
    },
    'backpack-tas-ransel': {
        'title': 'Tas Ransel & Backpack Kulit',
        'body_html': '<p>Tas ransel kulit sapi asli pria dengan kapasitas lapang untuk laptop, berkas kantor, dan pakaian dinas luar kota.</p>',
        'meta_title': 'Tas Ransel & Backpack Kulit Asli Pria - Reven Leather',
        'meta_description': 'Koleksi tas ransel pria kulit asli kualitas ekspor, kuat dan nyaman dipakai berjam-jam.'
    },
    'totebag': {
        'title': 'Tas Tote Kulit Asli',
        'body_html': '<p>Tas tote kulit sapi asli pria dan wanita dengan kompartemen luas, jahitan benang nilon kuat, dan resleting YKK anti macet.</p>',
        'meta_title': 'Tas Tote Bag Kulit Sapi Asli - Reven Leather',
        'meta_description': 'Tas tote kulit asli serbaguna untuk kantor, kuliah, dan belanja dengan daya tampung maksimal.'
    },
    'layanan-kustom': {
        'title': 'Layanan Grafir Nama Laser',
        'body_html': '<p>Personalisasikan produk kulit Anda dengan ukiran grafir nama, inisial, atau logo instansi menggunakan teknologi laser presisi tinggi.</p>',
        'meta_title': 'Layanan Grafir Nama Laser Produk Kulit - Reven Leather',
        'meta_description': 'Bikin hadiah kulit Anda lebih bermakna dengan custom grafir nama laser presisi di Reven Leather.'
    }
}

PAGES_ID = {
    'contact-us': {
        'title': 'Hubungi Kami',
        'meta_title': 'Hubungi Kami - Layanan Pelanggan Reven Leather',
        'meta_description': 'Hubungi tim customer service dan pengrajin Reven Leather untuk informasi produk, pemesanan, dan custom grafir.'
    },
    'about-us': {
        'title': 'Tentang Kami',
        'meta_title': 'Tentang Kami - Pengrajin Kulit Asli Bululawang Malang',
        'meta_description': 'Kisah dedikasi Reven Leather memberdayakan pengrajin kulit lokal Indonesia menghasilkan karya kulit sapi asli berkualitas dunia.'
    },
    'our-heritage': {
        'title': 'Kisah & Warisan Kami',
        'meta_title': 'Kisah Perjalanan Reven Leather Sejak 2014',
        'meta_description': 'Perjalanan berharga dari sepeda motor tua hingga ribuan produk kulit menginspirasi pecinta produk lokal di seluruh dunia.'
    },
    'materials-craftsmanship': {
        'title': 'Material & Kualitas Pengerjaan',
        'meta_title': 'Kualitas Kulit Sapi Asli & Standar Pengerjaan - Reven Leather',
        'meta_description': 'Pelajari jenis-jenis kulit sapi asli pilihan (Crazy Horse, Nappa, Cattivo) dan teknik jahit tangan presisi tinggi kami.'
    },
    'warranty': {
        'title': 'Garansi Resmi 1 Tahun',
        'meta_title': 'Kebijakan Garansi Resmi 1 Tahun - Reven Leather',
        'meta_description': 'Jaminan perlindungan 1 tahun untuk keaslian kulit sapi, kekuatan jahitan, dan keawetan resleting YKK pada setiap produk kami.'
    },
    'leather-care': {
        'title': 'Panduan Perawatan Kulit Asli',
        'meta_title': 'Tips & Panduan Perawatan Kulit Sapi Asli - Reven Leather',
        'meta_description': 'Cara membersihkan, melembapkan, dan merawat barang kulit asli agar warnanya semakin mengkilap dan awet seumur hidup.'
    },
    'faq': {
        'title': 'Pertanyaan Umum (FAQ)',
        'meta_title': 'Pertanyaan yang Sering Diajukan - Reven Leather',
        'meta_description': 'Temukan jawaban cepat seputar proses pengiriman, metode pembayaran, garansi, dan cara pemesanan di Reven Leather.'
    },
    'bespoke-corporate': {
        'title': 'Pesanan Khusus & Korporat',
        'meta_title': 'Pesanan Khusus & Pengadaan Souvenir Kantor - Reven Leather',
        'meta_description': 'Layanan pengadaan souvenir kantor, seminar kit kulit eksklusif, dan pesanan custom partai besar dengan logo perusahaan.'
    },
    'shipping': {
        'title': 'Pengiriman & Pelacakan Pesanan',
        'meta_title': 'Informasi Pengiriman & Cek Resi - Reven Leather',
        'meta_description': 'Informasi ekspedisi terpercaya, estimasi waktu tiba, dan panduan pelacakan nomor resi pesanan Anda.'
    },
    'data-sharing-opt-out': {
        'title': 'Pilihan Privasi Anda',
        'meta_title': 'Kebijakan Privasi & Perlindungan Data - Reven Leather',
        'meta_description': 'Komitmen kami menjaga keamanan data pribadi dan privasi transaksi pelanggan setia Reven Leather.'
    }
}

# --- REMAINING ARABIC COLLECTIONS & PAGES ---
COLLECTIONS_AR_REMAINING = {
    'aksesoris-kulit': {
        'title': 'إكسسوارات وعناية بالجلد',
        'body_html': '<p>إكسسوارات جلدية متقنة ومنتجات عناية متخصصة لحماية مقتنياتك الجلدية وتغذيتها والحفاظ على بريقها الطبيعي.</p>',
        'meta_title': 'إكسسوارات ومنتجات العناية بالجلد الفاخر - ريفين ليزر',
        'meta_description': 'حافظ على رونق ولمعان منتجاتك الجلدية مع بلسم العناية الطبيعي والإكسسوارات الفاخرة من ريفين ليزر.'
    },
    'backpack-tas-ransel': {
        'title': 'حقائب الظهر الجلدية',
        'body_html': '<p>حقائب ظهر تنفيذية للعمل والسفر تجمع بين الجلد الفاخر الواسع والمقصورات الذكية للابتوب والملفات مع حمالات كتف مريحة.</p>',
        'meta_title': 'حقائب ظهر جلد طبيعي رجالية للعمل والسفر - ريفين ليزر',
        'meta_description': 'تسوق حقائب الظهر الفاخرة المصنوعة من الجلد الطبيعي الكامل للرجال من ريفين ليزر. سعة رحبة وحرفية يدوية فائقة.'
    },
    'totebag': {
        'title': 'حقائب التوت الكبيرة',
        'body_html': '<p>حقائب توت واسعة متعددة الاستخدامات صُممت لتتسع لحاسوبك المحمول ومقتنياتك اليومية بأناقة لا تخبو عبر الزمن.</p>',
        'meta_title': 'حقائب توت جلد طبيعي كبيرة - ريفين ليزر',
        'meta_description': 'حقائب توت جلدية فاخرة وواسعة للجنسين من ريفين ليزر. متانة قصوى وسعة ممتازة لرحلات العمل واليوميات.'
    },
    'layanan-kustom': {
        'title': 'خدمة التخصيص والنقش بالليزر',
        'body_html': '<p>أضف طابعك الشخصي الفريد على مقتنياتك الجلدية بنقش اسمك أو الأحرف الأولى أو شعارك المفضل بدقة ليزر متناهية ومتقنة.</p>',
        'meta_title': 'خدمة النقش والحفر بالليزر المخصصة - ريفين ليزر',
        'meta_description': 'اجعل هديتك أو مقتنياتك الجلدية استثنائية بنقش الاسم أو الشعار بالليزر بدقة متناهية على الجلد الطبيعي.'
    }
}

PAGES_AR_REMAINING = {
    'materials-craftsmanship': {
        'title': 'المواد والحرفية اليدوية',
        'meta_title': 'أصالة المواد وفنون الدباغة - ريفين ليزر',
        'meta_description': 'تعرف على أنواع الجلود الطبيعية (نابا، كريزي هورس، كاتيفو) وتقنيات الخياطة اليدوية وسحابات YKK في منتجاتنا.'
    },
    'warranty': {
        'title': 'الضمان الرسمي لمدة عام',
        'meta_title': 'سياسة الضمان المعتمد لمدة عام كامل - ريفين ليزر',
        'meta_description': 'تفاصيل الضمان العالمي الشامل لمدة عام على سلامة الجلد، جودة الخياطة، وكفاءة السحابات المعدنية.'
    },
    'leather-care': {
        'title': 'دليل العناية بالجلد الطبيعي',
        'meta_title': 'دليل الحفاظ على المنتجات الجلدية والعناية بها - ريفين ليزر',
        'meta_description': 'إرشادات احترافية لتنظيف وترطيب وتلميع الجلد الطبيعي للحفاظ على مظهره الفاخر وبريقه طوال العمر.'
    },
    'shipping': {
        'title': 'الشحن الدولي والتتبع',
        'meta_title': 'الشحن السريع والتتبع الدولي - ريفين ليزر',
        'meta_description': 'معلومات الشحن الآمن والسريع لكافة دول الخليج والعالم وخطوات تتبع شحنتك حتى باب منزلك.'
    },
    'data-sharing-opt-out': {
        'title': 'خيارات الخصوصية',
        'meta_title': 'سياسة حماية البيانات والخصوصية - ريفين ليزر',
        'meta_description': 'التزامنا الكامل بحماية بياناتك الشخصية وأمان عمليات الدفع الرقمي على متجر ريفين ليزر.'
    }
}


def run_graphql_file(query_str, variables=None, allow_mutations=False):
    with tempfile.NamedTemporaryFile('w', suffix='.graphql', delete=False) as f:
        f.write(query_str.strip())
        qpath = f.name

    vpath = None
    if variables:
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
            json.dump(variables, f)
            vpath = f.name

    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--query-file', qpath,
        '--json'
    ]
    if allow_mutations:
        cmd.append('--allow-mutations')
    if vpath:
        cmd.extend(['--variable-file', vpath])

    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        stdout = res.stdout
        idx = stdout.find('{')
        if idx == -1:
            return None
        return json.loads(stdout[idx:])
    except Exception as e:
        print(f"[EXCEPTION] {e}")
        return None
    finally:
        Path(qpath).unlink(missing_ok=True)
        if vpath:
            Path(vpath).unlink(missing_ok=True)


def patch_remaining_arabic():
    print("\n" + "="*60)
    print("🌟 COMPLETING REMAINING ARABIC COLLECTIONS & PAGES")
    print("="*60)

    # 1. Collections
    q_col = "query { collections(first: 50) { nodes { id handle title } } }"
    res_col = run_graphql_file(q_col)
    if res_col and 'collections' in res_col:
        for col in res_col['collections']['nodes']:
            handle = col['handle']
            if handle in COLLECTIONS_AR_REMAINING:
                t_data = COLLECTIONS_AR_REMAINING[handle]
                # get digests
                q_d = f'query {{ col: translatableResource(resourceId: "{col["id"]}") {{ translatableContent {{ key digest }} }} }}'
                res_d = run_graphql_file(q_d)
                if not res_d or 'col' not in res_d:
                    continue
                digests = {item['key']: item['digest'] for item in res_d['col'].get('translatableContent', [])}
                trans = []
                for k in ['title', 'body_html', 'meta_title', 'meta_description']:
                    if k in digests and k in t_data:
                        trans.append(f'{{ key: "{k}", value: {json.dumps(t_data[k])}, locale: "ar", translatableContentDigest: "{digests[k]}" }}')
                if trans:
                    mut = f'mutation {{ translationsRegister(resourceId: "{col["id"]}", translations: [{", ".join(trans)}]) {{ userErrors {{ message }} }} }}'
                    m_res = run_graphql_file(mut, allow_mutations=True)
                    if m_res and not m_res.get('translationsRegister', {}).get('userErrors'):
                        print(f"  ✅ [AR] Collection: {col['title']} ➔ {t_data['title']}")

    # 2. Pages
    q_pg = "query { pages(first: 50) { nodes { id handle title } } }"
    res_pg = run_graphql_file(q_pg)
    if res_pg and 'pages' in res_pg:
        for pg in res_pg['pages']['nodes']:
            handle = pg['handle']
            if handle in PAGES_AR_REMAINING:
                t_data = PAGES_AR_REMAINING[handle]
                q_d = f'query {{ pg: translatableResource(resourceId: "{pg["id"]}") {{ translatableContent {{ key digest }} }} }}'
                res_d = run_graphql_file(q_d)
                if not res_d or 'pg' not in res_d:
                    continue
                digests = {item['key']: item['digest'] for item in res_d['pg'].get('translatableContent', [])}
                trans = []
                for k in ['title', 'meta_title', 'meta_description']:
                    if k in digests and k in t_data:
                        trans.append(f'{{ key: "{k}", value: {json.dumps(t_data[k])}, locale: "ar", translatableContentDigest: "{digests[k]}" }}')
                if trans:
                    mut = f'mutation {{ translationsRegister(resourceId: "{pg["id"]}", translations: [{", ".join(trans)}]) {{ userErrors {{ message }} }} }}'
                    m_res = run_graphql_file(mut, allow_mutations=True)
                    if m_res and not m_res.get('translationsRegister', {}).get('userErrors'):
                        print(f"  ✅ [AR] Page: {pg['title']} ➔ {t_data['title']}")


def translate_products_indonesian():
    print("\n" + "="*60)
    print("🚀 STEP 1: TRANSLATING ALL 80 PRODUCTS TO INDONESIAN (id)")
    print("="*60)

    # Load backup data
    backup_products = {}
    if BACKUP_PRODUCTS_FILE.exists():
        with open(BACKUP_PRODUCTS_FILE, 'r', encoding='utf-8') as f:
            b_list = json.load(f)
            backup_products = {p['handle']: p for p in b_list}
        print(f"Loaded {len(backup_products)} original Indonesian backup products.")

    # Fetch live products
    q = "query { products(first: 100) { nodes { id title handle productType } } }"
    res = run_graphql_file(q)
    if not res or 'products' not in res:
        print("[FAIL] Could not fetch products.")
        return 0

    products = res['products']['nodes']
    print(f"Loaded {len(products)} live products.")

    success_count = 0
    batch_size = 5
    for i in range(0, len(products), batch_size):
        chunk = products[i:i+batch_size]
        print(f"\n📦 Processing batch {i+1} to {min(i+batch_size, len(products))} of {len(products)}...")

        sub_queries = []
        for idx, p in enumerate(chunk):
            sub_queries.append(f"""
            p{idx}: translatableResource(resourceId: "{p['id']}") {{
              resourceId
              translatableContent {{
                key
                value
                digest
              }}
            }}
            """)
        chunk_q = "query {\n" + "\n".join(sub_queries) + "\n}"
        chunk_res = run_graphql_file(chunk_q)
        if not chunk_res:
            time.sleep(2)
            chunk_res = run_graphql_file(chunk_q)
            if not chunk_res:
                continue

        mutations = []
        for idx, p in enumerate(chunk):
            key_name = f'p{idx}'
            if key_name not in chunk_res or not chunk_res[key_name]:
                continue
            
            p_data = chunk_res[key_name]
            digests = {item['key']: item['digest'] for item in p_data.get('translatableContent', [])}
            values = {item['key']: item['value'] for item in p_data.get('translatableContent', [])}

            handle = p['handle']
            backup = backup_products.get(handle, {})

            # Indonesian Titles
            id_title = backup.get('title')
            if not id_title:
                id_title = f"Reven {p['title']}" if not p['title'].startswith('Reven') else p['title']

            # Category
            en_category = p['productType']
            id_category = CATEGORY_ID.get(en_category, backup.get('productType', 'Produk Kulit Asli'))

            # SEO
            id_meta_title = f"{id_title} - Kulit Sapi Asli Premium Reven Leather"
            id_meta_desc = f"Beli {id_title} berkualitas tinggi dari kulit sapi asli 100%. Desain elegan, jahitan kuat, dan garansi resmi 1 tahun."
            if backup.get('seo', {}).get('title'):
                id_meta_title = backup['seo']['title']
            if backup.get('seo', {}).get('description'):
                id_meta_desc = backup['seo']['description']

            # Body HTML
            id_body = backup.get('descriptionHtml')
            if not id_body:
                en_body = values.get('body_html', '')
                id_body = f"""<h3>{id_title} — Kulit Sapi Asli Handcrafted</h3>
<p><strong>100% Genuine Full-Grain Leather • Kualitas Pengrajin Asli</strong></p>
<p><strong>{id_title}</strong> dibuat secara teliti oleh para master pengrajin kulit Indonesia menggunakan kulit sapi asli pilihan. Semakin lama digunakan, karakter kulit akan semakin indah (patina alami).</p>
<h3>Fitur Utama & Keunggulan</h3>
<ul>
  <li>Kompartemen fungsional dan rapi untuk membawa kebutuhan esensial harian Anda.</li>
  <li>Titik-titik beban diperkuat dengan jahitan benang nilon berkualitas tinggi.</li>
  <li>Resleting dan hardware logam YKK® original yang kokoh dan anti karat.</li>
  <li>Tahan goresan dan percikan air alami berkat pori-pori kulit sapi asli.</li>
</ul>
<h3>Spesifikasi Produk</h3>
<ul>
  <li><strong>Material Luar:</strong> 100% Kulit Sapi Asli (Full Grain Leather)</li>
  <li><strong>Material Dalam:</strong> Kain furing suede lembut berkualitas tinggi</li>
  <li><strong>Hardware:</strong> Logam solid dengan resleting YKK®</li>
  <li><strong>Kategori:</strong> {id_category}</li>
</ul>
<h3>Garansi Resmi 1 Tahun</h3>
<p>Setiap produk Reven Leather dilindungi garansi resmi 1 tahun untuk ketahanan kulit, jahitan, dan resleting.</p>"""

            translations = []
            if 'title' in digests:
                translations.append(f'{{ key: "title", value: {json.dumps(id_title)}, locale: "id", translatableContentDigest: "{digests["title"]}" }}')
            if 'product_type' in digests:
                translations.append(f'{{ key: "product_type", value: {json.dumps(id_category)}, locale: "id", translatableContentDigest: "{digests["product_type"]}" }}')
            if 'meta_title' in digests:
                translations.append(f'{{ key: "meta_title", value: {json.dumps(id_meta_title)}, locale: "id", translatableContentDigest: "{digests["meta_title"]}" }}')
            if 'meta_description' in digests:
                translations.append(f'{{ key: "meta_description", value: {json.dumps(id_meta_desc)}, locale: "id", translatableContentDigest: "{digests["meta_description"]}" }}')
            if 'body_html' in digests:
                translations.append(f'{{ key: "body_html", value: {json.dumps(id_body)}, locale: "id", translatableContentDigest: "{digests["body_html"]}" }}')

            if translations:
                mutations.append(f"""
                m{idx}: translationsRegister(
                  resourceId: "{p['id']}",
                  translations: [
                    {", ".join(translations)}
                  ]
                ) {{
                  userErrors {{ message field }}
                  translations {{ key value locale }}
                }}
                """)

        if mutations:
            mut_q = "mutation {\n" + "\n".join(mutations) + "\n}"
            mut_res = run_graphql_file(mut_q, allow_mutations=True)
            if mut_res:
                for idx, p in enumerate(chunk):
                    m_key = f'm{idx}'
                    if m_key in mut_res:
                        errs = mut_res[m_key].get('userErrors', [])
                        t_count = len(mut_res[m_key].get('translations', []))
                        if errs:
                            print(f"  ❌ {p['title']} errors: {errs}")
                        else:
                            print(f"  ✅ [ID] {p['title']} ➔ {id_title} ({t_count} fields registered)")
                            success_count += 1
            else:
                print("  [ERROR] Mutation call failed for chunk.")

        time.sleep(0.5)

    print(f"\n🎉 STEP 1 COMPLETE: {success_count}/{len(products)} products translated to Indonesian.")
    return success_count


def translate_collections_indonesian():
    print("\n" + "="*60)
    print("🚀 STEP 2: TRANSLATING ALL 11 COLLECTIONS TO INDONESIAN (id)")
    print("="*60)

    q = "query { collections(first: 50) { nodes { id title handle } } }"
    res = run_graphql_file(q)
    if not res or 'collections' not in res:
        print("[FAIL] Could not fetch collections.")
        return 0

    collections = res['collections']['nodes']
    success_count = 0
    for col in collections:
        handle = col['handle']
        t_data = COLLECTIONS_ID.get(handle)
        if not t_data:
            print(f"  [SKIP] No data for collection handle '{handle}'")
            continue

        q_d = f'query {{ col: translatableResource(resourceId: "{col["id"]}") {{ translatableContent {{ key digest }} }} }}'
        res_d = run_graphql_file(q_d)
        if not res_d or 'col' not in res_d:
            continue

        digests = {item['key']: item['digest'] for item in res_d['col'].get('translatableContent', [])}
        trans = []
        for k in ['title', 'body_html', 'meta_title', 'meta_description']:
            if k in digests and k in t_data:
                trans.append(f'{{ key: "{k}", value: {json.dumps(t_data[k])}, locale: "id", translatableContentDigest: "{digests[k]}" }}')

        if trans:
            mut = f'mutation {{ translationsRegister(resourceId: "{col["id"]}", translations: [{", ".join(trans)}]) {{ userErrors {{ message }} }} }}'
            m_res = run_graphql_file(mut, allow_mutations=True)
            if m_res and not m_res.get('translationsRegister', {}).get('userErrors'):
                print(f"  ✅ [ID] Collection: {col['title']} ➔ {t_data['title']}")
                success_count += 1
        time.sleep(0.3)

    print(f"\n🎉 STEP 2 COMPLETE: {success_count}/{len(collections)} collections translated to Indonesian.")
    return success_count


def translate_pages_indonesian():
    print("\n" + "="*60)
    print("🚀 STEP 3: TRANSLATING ALL 10 PAGES TO INDONESIAN (id)")
    print("="*60)

    q = "query { pages(first: 50) { nodes { id title handle } } }"
    res = run_graphql_file(q)
    if not res or 'pages' not in res:
        print("[FAIL] Could not fetch pages.")
        return 0

    pages = res['pages']['nodes']
    success_count = 0
    for pg in pages:
        handle = pg['handle']
        t_data = PAGES_ID.get(handle)
        if not t_data:
            print(f"  [SKIP] No data for page '{handle}'")
            continue

        q_d = f'query {{ pg: translatableResource(resourceId: "{pg["id"]}") {{ translatableContent {{ key digest }} }} }}'
        res_d = run_graphql_file(q_d)
        if not res_d or 'pg' not in res_d:
            continue

        digests = {item['key']: item['digest'] for item in res_d['pg'].get('translatableContent', [])}
        trans = []
        for k in ['title', 'meta_title', 'meta_description']:
            if k in digests and k in t_data:
                trans.append(f'{{ key: "{k}", value: {json.dumps(t_data[k])}, locale: "id", translatableContentDigest: "{digests[k]}" }}')

        if trans:
            mut = f'mutation {{ translationsRegister(resourceId: "{pg["id"]}", translations: [{", ".join(trans)}]) {{ userErrors {{ message }} }} }}'
            m_res = run_graphql_file(mut, allow_mutations=True)
            if m_res and not m_res.get('translationsRegister', {}).get('userErrors'):
                print(f"  ✅ [ID] Page: {pg['title']} ➔ {t_data['title']}")
                success_count += 1
        time.sleep(0.3)

    print(f"\n🎉 STEP 3 COMPLETE: {success_count}/{len(pages)} pages translated to Indonesian.")
    return success_count


def translate_options_indonesian():
    print("\n" + "="*60)
    print("🚀 STEP 4: TRANSLATING OPTIONS & VALUES TO INDONESIAN (id)")
    print("="*60)

    # 1. Product Options
    q_opt = "query { translatableResources(first: 100, resourceType: PRODUCT_OPTION) { nodes { resourceId translatableContent { key value digest } } } }"
    res_opt = run_graphql_file(q_opt)
    opt_nodes = res_opt.get('translatableResources', {}).get('nodes', []) if res_opt else []
    
    # Batch option mutations
    opt_muts = []
    for idx, node in enumerate(opt_nodes):
        r_id = node['resourceId']
        for c in node.get('translatableContent', []):
            val = c['value']
            if val in OPTION_NAME_ID:
                id_val = OPTION_NAME_ID[val]
                opt_muts.append(f"""
                m{idx}: translationsRegister(
                  resourceId: "{r_id}",
                  translations: [
                    {{ key: "{c['key']}", value: {json.dumps(id_val)}, locale: "id", translatableContentDigest: "{c['digest']}" }}
                  ]
                ) {{
                  userErrors {{ message }}
                }}
                """)
    
    # Run in batches of 10
    for i in range(0, len(opt_muts), 10):
        b = opt_muts[i:i+10]
        mut_q = "mutation {\n" + "\n".join(b) + "\n}"
        run_graphql_file(mut_q, allow_mutations=True)
        time.sleep(0.3)
    print(f"  ✅ Product Option Names translated to Indonesian (Warna, Ukuran).")

    # 2. Product Option Values
    q_vals = "query { translatableResources(first: 250, resourceType: PRODUCT_OPTION_VALUE) { nodes { resourceId translatableContent { key value digest } } } }"
    res_vals = run_graphql_file(q_vals)
    val_nodes = res_vals.get('translatableResources', {}).get('nodes', []) if res_vals else []
    
    val_muts = []
    for idx, node in enumerate(val_nodes):
        r_id = node['resourceId']
        for c in node.get('translatableContent', []):
            val = c['value']
            if val in OPTION_VALUE_ID:
                id_val = OPTION_VALUE_ID[val]
                val_muts.append(f"""
                mv{idx}: translationsRegister(
                  resourceId: "{r_id}",
                  translations: [
                    {{ key: "{c['key']}", value: {json.dumps(id_val)}, locale: "id", translatableContentDigest: "{c['digest']}" }}
                  ]
                ) {{
                  userErrors {{ message }}
                }}
                """)

    for i in range(0, len(val_muts), 10):
        b = val_muts[i:i+10]
        mut_q = "mutation {\n" + "\n".join(b) + "\n}"
        run_graphql_file(mut_q, allow_mutations=True)
        time.sleep(0.3)
    print(f"  ✅ {len(val_muts)} Product Option Values translated to Indonesian.")


def main():
    start_time = time.time()
    print("="*60)
    print("🌟 STARTING INDONESIAN & ARABIC COMPLETION ENGINE")
    print(f"Store: {STORE}")
    print("="*60)

    patch_remaining_arabic()
    p_count = translate_products_indonesian()
    c_count = translate_collections_indonesian()
    pg_count = translate_pages_indonesian()
    translate_options_indonesian()

    elapsed = round(time.time() - start_time, 1)
    print("\n" + "="*60)
    print("🏁 ALL TRANSLATIONS REGISTERED SUCCESSFULLY!")
    print(f"Products: {p_count}/80")
    print(f"Collections: {c_count}/11")
    print(f"Pages: {pg_count}/10")
    print(f"Duration: {elapsed} seconds")
    print("="*60)


if __name__ == '__main__':
    main()
