import json
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'

COLLECTIONS_HERO = [
    {
        'id': 'gid://shopify/Collection/324528504886',
        'title': 'Handbag & Clutch',
        'handle': 'handbag-clutch',
        'heroDesc': 'Koleksi clutch dan handbag pria berbahan 100% kulit sapi asli premium. Dirancang berkarakter maskulin untuk esensial harian dan gaya formal bergaransi resmi 1 tahun.',
        'seoTitle': 'Handbag & Clutch Kulit Asli Pria Premium - Reven Leather',
        'seoDesc': 'Koleksi tas tangan, pouch, dan clutch bag pria berbahan 100% kulit sapi asli pilihan. Desain maskulin, kompartemen multifungsi, dan bergaransi resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528537654',
        'title': 'Sling Bag',
        'handle': 'sling-bag',
        'heroDesc': 'Tas selempang dan crossbody pria berbahan kulit sapi asli pilihan. Tangguh, fungsional, dan ergonomis untuk kenyamanan mobilitas harian dengan garansi 1 tahun.',
        'seoTitle': 'Tas Selempang Pria Kulit Sapi Asli - Reven Leather',
        'seoDesc': 'Koleksi tas selempang (sling bag), crossbody, dan multibag pria dari kulit sapi asli premium. Tahan lama, fungsional, dan bergaransi pemakaian resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528570422',
        'title': 'Dompet & Wallet',
        'handle': 'dompet-wallet',
        'heroDesc': 'Dompet pria bifold dan panjang dari 100% kulit sapi asli berkualitas. Presisi buatan tangan pengrajin lokal dengan patina alami yang elegan dan awet bertahun-tahun.',
        'seoTitle': 'Dompet Kulit Asli Pria Bifold & Panjang - Reven Leather',
        'seoDesc': 'Koleksi dompet pria kulit sapi asli model bifold klasik, long wallet, dan dompet kartu. Jahitan presisi handmade, bergaransi resmi 1 tahun keaslian kulit.',
    },
    {
        'id': 'gid://shopify/Collection/324528603190',
        'title': 'Aksesoris Kulit',
        'handle': 'aksesoris-kulit',
        'heroDesc': 'Aksesoris esensial pria berbahan kulit sapi asli: ID card holder kerja, dompet kartu, hingga leather balm alami untuk menjaga ketahanan produk kulit Anda.',
        'seoTitle': 'Aksesoris Kulit Asli ID Card & Perawatan - Reven Leather',
        'seoDesc': 'Aksesoris kulit asli original Reven Leather: ID card holder kerja, card case, gantungan kunci sling, dan leather balm perawatan kulit sapi bergaransi resmi.',
    },
    {
        'id': 'gid://shopify/Collection/324528635958',
        'title': 'Ikat Pinggang / Belt',
        'handle': 'ikat-pinggang-belt',
        'heroDesc': 'Ikat pinggang pria 100% kulit sapi asli satu lapis utuh tanpa sambungan. Dilengkapi kepala gesper logam solid anti karat yang tangguh dan tahan lama.',
        'seoTitle': 'Ikat Pinggang Kulit Sapi Asli Pria - Reven Leather',
        'seoDesc': 'Ikat pinggang dan sabuk pria berbahan 100% kulit sapi asli selapis utuh tanpa sambungan. Gesper logam solid antikarat, kuat dan awet bergaransi resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528668726',
        'title': 'Waist Bag',
        'handle': 'waist-bag',
        'heroDesc': 'Tas pinggang dan dada maskulin berbahan kulit sapi asli premium. Kompak, praktis, dan aman untuk menyimpan esensial berharga saat beraktivitas aktif.',
        'seoTitle': 'Tas Pinggang & Dada Waist Bag Kulit Asli - Reven Leather',
        'seoDesc': 'Tas pinggang (waist bag) dan tas dada pria berbahan 100% kulit sapi asli. Desain compact, fungsional untuk esensial harian, dan bergaransi resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528701494',
        'title': 'Laptop Sleeve',
        'handle': 'laptop-sleeve',
        'heroDesc': 'Sleeve laptop pelindung elegan berbahan kulit sapi asli dengan lapisan dalam lembut anti gores. Tersedia untuk ukuran 13 hingga 15 inci bergaransi resmi 1 tahun.',
        'seoTitle': 'Sleeve Laptop Kulit Asli 13-15 Inci - Reven Leather',
        'seoDesc': 'Tas pelindung dan sleeve laptop dari 100% kulit sapi asli untuk ukuran 13 hingga 15 inci. Lapisan dalam halus pencegah goresan dan bergaransi resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528734262',
        'title': 'Backpack / Tas Ransel',
        'handle': 'backpack-tas-ransel',
        'heroDesc': 'Tas ransel kulit sapi asli berkapasitas besar dengan kompartemen laptop khusus. Pilihan sempurna untuk kerja dinas, bisnis, maupun traveling harian.',
        'seoTitle': 'Tas Ransel Kulit Asli Pria Backpack - Reven Leather',
        'seoDesc': 'Tas ransel pria (backpack) berbahan 100% kulit sapi asli berkapasitas luas. Kompartemen laptop khusus, tali bahu empuk ergonomis, bergaransi resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528767030',
        'title': 'Totebag',
        'handle': 'totebag',
        'heroDesc': 'Tas tote bag kulit pria berdaya tampung luas dengan saku multifungsi. Menghadirkan siluet modern minimalis yang kokoh untuk berbagai aktivitas harian.',
        'seoTitle': 'Tas Totebag Kulit Asli Pria Multifungsi - Reven Leather',
        'seoDesc': 'Tas totebag pria berbahan kulit sapi asli dengan kompartemen multi-pocket luas. Tampilan elegan untuk kerja dan kasual, bergaransi resmi 1 tahun.',
    },
    {
        'id': 'gid://shopify/Collection/324528799798',
        'title': 'Layanan Kustom / Custom Service',
        'handle': 'layanan-kustom',
        'heroDesc': 'Layanan personalisasi grafir nama dan inisial menggunakan mesin laser presisi tinggi. Hadirkan sentuhan eksklusif permanen pada produk kulit asli Reven Leather.',
        'seoTitle': 'Layanan Grafir Nama Laser Produk Kulit - Reven Leather',
        'seoDesc': 'Layanan grafir nama dan inisial menggunakan mesin laser presisi tinggi pada produk kulit asli Reven Leather. Cocok untuk hadiah personal dan kado eksklusif.',
    },
    {
        'id': 'gid://shopify/Collection/324526407734',
        'title': 'Home page',
        'handle': 'frontpage',
        'heroDesc': 'Katalog resmi produk kulit sapi asli Reven Leather. Menghadirkan tas, dompet, dan aksesoris pria berdaya tahan tinggi buatan pengrajin Indonesia dengan garansi 1 tahun.',
        'seoTitle': 'Katalog Produk Kulit Sapi Asli Indonesia - Reven Leather',
        'seoDesc': 'Toko resmi produk kulit asli Reven Leather: tas selempang, clutch, dompet, ransel, sabuk, dan aksesoris kulit pria premium bergaransi resmi 1 tahun.',
    }
]

def main():
    print(f'Updating hero descriptions and SEO for {len(COLLECTIONS_HERO)} collections on {STORE}...')
    mut_parts = []
    for i, col in enumerate(COLLECTIONS_HERO):
        desc_html = f"<p>{col['heroDesc']}</p>"
        desc_json = json.dumps(desc_html)
        seo_title_json = json.dumps(col['seoTitle'])
        seo_desc_json = json.dumps(col['seoDesc'])

        mut_parts.append(f'''
  c_{i}: collectionUpdate(input: {{
    id: "{col['id']}",
    descriptionHtml: {desc_json},
    seo: {{
      title: {seo_title_json},
      description: {seo_desc_json}
    }}
  }}) {{
    collection {{
      id
      title
      descriptionHtml
      seo {{
        title
        description
      }}
    }}
    userErrors {{
      field
      message
    }}
  }}''')

    full_mutation = 'mutation {\n' + '\n'.join(mut_parts) + '\n}'
    temp_file = BASE_DIR / 'temp_col_hero.graphql'
    temp_file.write_text(full_mutation, encoding='utf-8')

    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--query-file', str(temp_file)
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    temp_file.unlink(missing_ok=True)

    if proc.returncode != 0:
        print('[ERROR]', proc.stderr)
        return

    data = json.loads(proc.stdout)
    has_errors = False
    for i, col in enumerate(COLLECTIONS_HERO):
        res = data.get(f'c_{i}', {})
        errs = res.get('userErrors', [])
        if errs:
            print(f"❌ {col['title']}: {errs}")
            has_errors = True
        else:
            c = res.get('collection', {})
            print(f"✔ {col['title']} -> Hero Desc: \"{col['heroDesc'][:60]}...\"")

    if not has_errors:
        print('\nAll collections updated with punchy hero descriptions!')

if __name__ == '__main__':
    main()
