import json
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'

COLLECTIONS_SEO = [
    {
        'id': 'gid://shopify/Collection/324528504886',
        'title': 'Handbag & Clutch',
        'handle': 'handbag-clutch',
        'seoTitle': 'Handbag & Clutch Kulit Asli Pria Premium - Reven Leather',
        'seoDesc': 'Koleksi tas tangan, pouch, dan clutch bag pria berbahan 100% kulit sapi asli pilihan. Desain maskulin, kompartemen multifungsi, dan bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Koleksi handbag, clutch bag, dan pouch pria dari Reven Leather menghadirkan perpaduan estetika maskulin dan ketahanan material 100% kulit sapi asli grade premium. Dirancang khusus untuk pria modern yang mengutamakan kerapian dokumen, gadget, dan esensial harian dalam setiap kesempatan formal maupun kasual.</p>
<h3>Keunggulan Handbag & Clutch Reven Leather:</h3>
<ul>
  <li><strong>100% Genuine Cowhide Leather:</strong> Material kulit sapi asli berkarakter unik dengan durabilitas puluhan tahun.</li>
  <li><strong>Kompartemen Terorganisir:</strong> Slot kartu, kantong beritsleting khusus smartphone, dan interior lapang.</li>
  <li><strong>Aksen Logam Premium:</strong> Ritsleting dan ring logam solid anti karat standar kualitas ekspor.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Jaminan perlindungan kualitas kulit dan jahitan langsung dari produsen.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528537654',
        'title': 'Sling Bag',
        'handle': 'sling-bag',
        'seoTitle': 'Tas Selempang Pria Kulit Sapi Asli - Reven Leather',
        'seoDesc': 'Koleksi tas selempang (sling bag), crossbody, dan multibag pria dari kulit sapi asli premium. Tahan lama, fungsional, dan bergaransi pemakaian resmi 1 tahun.',
        'descHtml': '''<p>Tas selempang dan crossbody bag Reven Leather memberikan kenyamanan maksimal untuk mobilitas aktif harian. Setiap tas dirancang presisi dengan strap selempang ergonomis, struktur material kulit sapi asli yang kokoh, serta ketahanan tinggi terhadap cuaca dan gesekan.</p>
<h3>Keunggulan Sling Bag Reven Leather:</h3>
<ul>
  <li><strong>Material Kulit Asli Berkualitas:</strong> Kulit sapi asli pilihan tipe Crazy Horse dan Nappa Leather dengan aroma khas alami.</li>
  <li><strong>Desain Ergonomis & Praktis:</strong> Distribusi bobot seimbang dengan strap bahu yang dapat disesuaikan.</li>
  <li><strong>Kapasitas Optimal:</strong> Memuat tablet, smartphone, powerbank, dompet, dan perlengkapan harian tanpa menggembung.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Jaminan kualitas jahitan dan ketahanan kulit asli.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528570422',
        'title': 'Dompet & Wallet',
        'handle': 'dompet-wallet',
        'seoTitle': 'Dompet Kulit Asli Pria Bifold & Panjang - Reven Leather',
        'seoDesc': 'Koleksi dompet pria kulit sapi asli model bifold klasik, long wallet, dan dompet kartu. Jahitan presisi handmade, bergaransi resmi 1 tahun keaslian kulit.',
        'descHtml': '''<p>Dompet pria Reven Leather memadukan keahlian perajin kulit tradisional dengan fungsionalitas modern. Dibuat secara teliti dari lembaran kulit sapi asli berkualitas tinggi yang semakin lama digunakan akan membentuk patina alami yang elegan dan autentik.</p>
<h3>Keunggulan Dompet Reven Leather:</h3>
<ul>
  <li><strong>100% Kulit Sapi Asli:</strong> Tidak mudah mengelupas atau robek, tahan panas dan penggunaan jangka panjang.</li>
  <li><strong>Tata Letak Presisi:</strong> Slot kartu terukur pas, kompartemen uang kertas berkapasitas lega, dan saku koin beritsleting.</li>
  <li><strong>Profil Ramping:</strong> Tetap nyaman dan tidak mengganjal saat disimpan di saku celana maupun jas.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Menjamin keaslian bahan kulit dan kerapian konstruksi jahitan.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528603190',
        'title': 'Aksesoris Kulit',
        'handle': 'aksesoris-kulit',
        'seoTitle': 'Aksesoris Kulit Asli ID Card & Perawatan - Reven Leather',
        'seoDesc': 'Aksesoris kulit asli original Reven Leather: ID card holder kerja, card case, gantungan kunci sling, dan leather balm perawatan kulit sapi bergaransi resmi.',
        'descHtml': '''<p>Lengkapi kebutuhan gaya kerja dan perawatan produk kulit Anda dengan koleksi aksesoris resmi Reven Leather. Mulai dari ID card holder elegan untuk profesional kantor, dompet kartu ramping, hingga leather balm alami perawat kelembapan material kulit.</p>
<h3>Keunggulan Aksesoris Kulit Reven Leather:</h3>
<ul>
  <li><strong>Standar Material Asli:</strong> Terbuat dari potongan kulit sapi asli terbaik senada dengan koleksi tas dan dompet.</li>
  <li><strong>Desain Profesional:</strong> Tampilan rapi yang menyempurnakan penampilan kerja eksekutif harian.</li>
  <li><strong>Perawatan Kulit Alami:</strong> Leather balm diformulasikan khusus untuk menjaga kelembutan kulit dan mencegah retak.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528635958',
        'title': 'Ikat Pinggang / Belt',
        'handle': 'ikat-pinggang-belt',
        'seoTitle': 'Ikat Pinggang Kulit Sapi Asli Pria - Reven Leather',
        'seoDesc': 'Ikat pinggang dan sabuk pria berbahan 100% kulit sapi asli selapis utuh tanpa sambungan. Gesper logam solid antikarat, kuat dan awet bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Ikat pinggang pria Reven Leather dibuat dari potongan kulit sapi asli solid satu lapis (one-piece full grain leather) tanpa lapisan sintetis atau perekat di dalamnya. Menghadirkan kekuatan maksimal yang tidak akan merekah, pecah, atau patah meski digunakan setiap hari.</p>
<h3>Keunggulan Ikat Pinggang Reven Leather:</h3>
<ul>
  <li><strong>Kulit Sapi Asli Satu Lapis:</strong> Ketebalan solid 3.5mm – 4.0mm yang tangguh dan tidak melar.</li>
  <li><strong>Buckle Logam Solid:</strong> Gesper logam tebal berlapis anti karat dengan finishing vintage yang kokoh.</li>
  <li><strong>Fleksibilitas Ukuran:</strong> Dilengkapi pelubang sabuk tambahan untuk penyesuaian lingkar pinggang yang mudah.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Perlindungan keaslian bahan kulit dan konstruksi kepala gesper.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528668726',
        'title': 'Waist Bag',
        'handle': 'waist-bag',
        'seoTitle': 'Tas Pinggang & Dada Waist Bag Kulit Asli - Reven Leather',
        'seoDesc': 'Tas pinggang (waist bag) dan tas dada pria berbahan 100% kulit sapi asli. Desain compact, fungsional untuk esensial harian, dan bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Waist bag pria Reven Leather menawarkan gaya kasual maskulin yang praktis untuk berkendara, traveling, maupun aktivitas santai harian. Material kulit sapi asli memberikan perlindungan optimal bagi barang bawaan dari cuaca dan benturan ringan.</p>
<h3>Keunggulan Waist Bag Reven Leather:</h3>
<ul>
  <li><strong>Material Kulit Asli Premium:</strong> Tekstur alami lembut dengan ketahanan abrasi tinggi.</li>
  <li><strong>Multi-Carry Style:</strong> Dapat dikenakan di pinggang, selempang melintang dada, maupun punggung.</li>
  <li><strong>Kunci Gesper & Ritsleting Kokoh:</strong> Akses cepat dengan mekanisme pengunci kuat dan ritsleting lancar.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Jaminan kualitas bahan kulit dan ketahanan komponen aksesoris.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528701494',
        'title': 'Laptop Sleeve',
        'handle': 'laptop-sleeve',
        'seoTitle': 'Sleeve Laptop Kulit Asli 13-15 Inci - Reven Leather',
        'seoDesc': 'Tas pelindung dan sleeve laptop dari 100% kulit sapi asli untuk ukuran 13 hingga 15 inci. Lapisan dalam halus pencegah goresan dan bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Lindungi laptop dan notebook kerja berharga Anda dengan kemewahan fungsional sleeve laptop Reven Leather. Dibuat dengan presisi tinggi menggunakan kulit sapi asli pilihan dan lapisan dalam lembut pelindung casing laptop dari gesekan.</p>
<h3>Keunggulan Laptop Sleeve Reven Leather:</h3>
<ul>
  <li><strong>Perlindungan Menyeluruh:</strong> Struktur kulit tebal mampu meredam benturan ringan saat mobilitas kerja.</li>
  <li><strong>Lapisan Dalam Lembut:</strong> Menggunakan kain suede lembut yang menjaga permukaan laptop bebas baret.</li>
  <li><strong>Ukuran Presisi:</strong> Tersedia dalam varian ukuran pas untuk laptop 13 inci, 14 inci, hingga 15.6 inci.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Jaminan keaslian material kulit dan kerapian jahitan keliling.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528734262',
        'title': 'Backpack / Tas Ransel',
        'handle': 'backpack-tas-ransel',
        'seoTitle': 'Tas Ransel Kulit Asli Pria Backpack - Reven Leather',
        'seoDesc': 'Tas ransel pria (backpack) berbahan 100% kulit sapi asli berkapasitas luas. Kompartemen laptop khusus, tali bahu empuk ergonomis, bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Backpack kulit asli Reven Leather dirancang untuk pria berintegritas yang membutuhkan kapasitas besar tanpa mengorbankan estetika profesional. Ideal untuk perjalanan dinas bisnis, kerja kantoran, maupun perjalanan akhir pekan.</p>
<h3>Keunggulan Backpack Reven Leather:</h3>
<ul>
  <li><strong>Kulit Sapi Asli Berkualitas Tinggi:</strong> Daya tahan ekstrem terhadap beban berat dan cuaca luar ruangan.</li>
  <li><strong>Kompartemen Laptop Berbusa:</strong> Ruang khusus berbusa tebal untuk laptop hingga ukuran 15.6 inci.</li>
  <li><strong>Kenyamanan Punggung & Bahu:</strong> Bantalan strap ergonomis yang mengurangi tekanan pada pundak saat membawa beban.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Perlindungan penuh atas keaslian kulit, kekuatan jahitan, dan kelengkapan ritsleting.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528767030',
        'title': 'Totebag',
        'handle': 'totebag',
        'seoTitle': 'Tas Totebag Kulit Asli Pria Multifungsi - Reven Leather',
        'seoDesc': 'Tas totebag pria berbahan kulit sapi asli dengan kompartemen multi-pocket luas. Tampilan elegan untuk kerja dan kasual, bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Totebag pria Reven Leather menggabungkan kapasitas penyimpanan ekstra leluasa dengan siluet elegan modern. Dibuat dari kulit sapi asli pilihan bertekstur alami yang tangguh untuk membawa berkas, buku, gadget, dan perlengkapan harian.</p>
<h3>Keunggulan Totebag Reven Leather:</h3>
<ul>
  <li><strong>Kapasitas Lapang Multi-Pocket:</strong> Saku luar beritsleting dan kompartemen utama lapang untuk pengaturan barang yang rapi.</li>
  <li><strong>Handle Kulit Diperkuat:</strong> Tali jinjing kulit ganda yang diperkuat jahitan bartack anti putus.</li>
  <li><strong>Estetika Minimalis Maskulin:</strong> Sangat fleksibel dipadukan dengan gaya kerja kasual maupun pakaian santai.</li>
  <li><strong>Garansi Resmi 1 Tahun:</strong> Jaminan kualitas kulit asli dan keandalan pengerjaan.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324528799798',
        'title': 'Layanan Kustom / Custom Service',
        'handle': 'layanan-kustom',
        'seoTitle': 'Layanan Grafir Nama Laser Produk Kulit - Reven Leather',
        'seoDesc': 'Layanan grafir nama dan inisial menggunakan mesin laser presisi tinggi pada produk kulit asli Reven Leather. Cocok untuk hadiah personal dan kado eksklusif.',
        'descHtml': '''<p>Personalisasikan dompet, tas, ID card holder, atau gantungan kunci kulit Reven Leather Anda dengan layanan laser engraving presisi. Menghasilkan tulisan nama, inisial, nomor telepon, atau ucapan khusus yang elegan dan permanen pada permukaan kulit sapi asli.</p>
<h3>Keunggulan Layanan Grafir Laser Reven Leather:</h3>
<ul>
  <li><strong>Presisi Laser Mutakhir:</strong> Garis tulisan tajam, detail, dan rapi tanpa merusak struktur serat kulit.</li>
  <li><strong>Permanen & Tahan Lama:</strong> Ukiran terpatri menyatu dengan lapisan kulit, tidak luntur atau terhapus seiring waktu.</li>
  <li><strong>Pilihan Font Eksklusif:</strong> Beragam pilihan gaya huruf mulai dari serif klasik hingga modern sans-serif.</li>
  <li><strong>Sentuhan Personal Istimewa:</strong> Menjadikan produk Reven Leather sebagai hadiah berkesan bagi kolega atau orang terdekat.</li>
</ul>''',
    },
    {
        'id': 'gid://shopify/Collection/324526407734',
        'title': 'Home page',
        'handle': 'frontpage',
        'seoTitle': 'Katalog Produk Kulit Sapi Asli Indonesia - Reven Leather',
        'seoDesc': 'Toko resmi produk kulit asli Reven Leather: tas selempang, clutch, dompet, ransel, sabuk, dan aksesoris kulit pria premium bergaransi resmi 1 tahun.',
        'descHtml': '''<p>Selamat datang di toko resmi Reven Leather. Menyediakan aneka pilihan tas selempang, clutch, dompet, ikat pinggang, dan aksesoris berbahan 100% kulit sapi asli buatan tangan pengrajin Indonesia terbaik dengan garansi pemakaian resmi 1 tahun.</p>''',
    }
]

def main():
    print(f'Updating SEO and Descriptions for {len(COLLECTIONS_SEO)} collections on {STORE}...')
    mut_parts = []
    for i, col in enumerate(COLLECTIONS_SEO):
        title_json = json.dumps(col['title'])
        desc_json = json.dumps(col['descHtml'])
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
    temp_file = BASE_DIR / 'temp_col_seo.graphql'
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
    for i, col in enumerate(COLLECTIONS_SEO):
        res = data.get(f'c_{i}', {})
        errs = res.get('userErrors', [])
        if errs:
            print(f"❌ {col['title']}: {errs}")
            has_errors = True
        else:
            c = res.get('collection', {})
            print(f"✔ {col['title']} -> SEO Title: \"{c.get('seo', {}).get('title')}\"")

    if not has_errors:
        print('\nAll collections updated with high-converting, policy-compliant SEO!')

if __name__ == '__main__':
    main()
