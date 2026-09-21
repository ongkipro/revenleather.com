import json
import math
import subprocess
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
CONTENT_PRODUCTS_DIR = BASE_DIR / 'content' / 'products'
STORE = 'euzdfv-ur.myshopify.com'

def calculate_harmonized_compare_at(price):
    if price <= 20000:
        return 30000  # Grafir: 15.000 coret 30.000 (50%)
    
    if price < 200000:
        # e.g. 140k -> 195k (28.2%), 170k -> 245k (30.6%), 180k -> 255k (29.4%), 190k -> 270k (29.6%)
        raw = price / 0.705
        return int(round(raw / 5000.0) * 5000)
    elif price < 400000:
        # e.g. 200k -> 285k (29.8%), 250k -> 355k (29.5%), 340k -> 485k (29.9%), 370k -> 525k (29.5%)
        raw = price / 0.702
        return int(round(raw / 5000.0) * 5000)
    elif price < 700000:
        # e.g. 410k -> 585k (29.9%), 510.100 -> 725k (29.6%), 600.100 -> 855k (29.8%), 690.100 -> 980k (29.6%)
        raw = price / 0.703
        return int(round(raw / 5000.0) * 5000)
    elif price < 1000000:
        # e.g. 720k -> 1.025k (29.7%), 850k -> 1.200k (29.2%), 860k -> 1.225k (29.8%), 890k -> 1.275k (30.2%)
        raw = price / 0.702
        return int(round(raw / 25000.0) * 25000)
    else:
        # e.g. 1.020k -> 1.450k (29.6%), 1.380k -> 1.950k (29.2%), 2.370k -> 3.350k (29.2%)
        raw = price / 0.705
        return int(round(raw / 50000.0) * 50000)

def get_realistic_weight_grams(category, title):
    title_lower = title.lower()
    cat_lower = category.lower()
    
    if 'grafir' in title_lower:
        return 100
    if 'balm' in title_lower:
        return 150
    if 'id card' in title_lower or 'card holder' in title_lower:
        return 150
    if 'phone bag' in title_lower:
        return 250
    if 'dompet' in cat_lower or 'wallet' in title_lower:
        return 250
    if 'ikat pinggang' in cat_lower or 'belt' in title_lower:
        return 350
    if 'sleeve' in title_lower:
        return 500
    if 'tas laptop' in title_lower or 'laptop bag' in title_lower:
        return 900
    if 'backpack' in cat_lower or 'ransel' in cat_lower:
        return 1200
    if 'totebag' in cat_lower or 'totebag' in title_lower:
        return 850
    if 'waist bag' in cat_lower or 'waist' in title_lower:
        return 450
    if 'clutch' in title_lower or 'pouch' in title_lower:
        return 500
    if 'handbag' in cat_lower or 'handbag' in title_lower:
        return 650
    if 'sling bag' in cat_lower or 'sling' in title_lower or 'multibag' in title_lower:
        return 750
        
    return 600

# Refined descriptions for key products
PERFECTED_DESCRIPTIONS = {
    'pentador': {
        'title': 'Reven Pentador Phone Bag',
        'seoTitle': 'Reven Pentador Phone Bag - Reven Leather',
        'seoDescription': 'Tas smartphone pria kulit sapi asli Crazy Horse premium. Desain compact multifungsi dengan kompartemen anti-gores dan garansi resmi 1 tahun.',
        'markdown': '''# Reven Pentador Phone Bag

### Pentador Smartphone Leather Bag by Reven Leather
**Material: 100% Full Grain Genuine Cowhide Leather (Crazy Horse)**

Reven Pentador Phone Bag adalah tas smartphone pria bergaya rugged maskulin yang dirancang khusus untuk mobilitas tinggi. Menggunakan 100% kulit sapi asli jenis Crazy Horse grade premium yang memiliki karakteristik unik: seiring pemakaian harian, goresan alaminya akan menyatu membentuk guratan patina vintage yang semakin mewah dan berkarakter. Desainnya compact, kokoh, dan multifungsi—dapat dipasang pada sabuk pinggang (waist bag) maupun dikaitkan pada ransel atau celana menggunakan karabiner logam solid. Solusi sempurna untuk membawa gadget dan esensial harian tanpa membuat kantong celana penuh.

### Fitur & Keunggulan
- **100% Genuine Crazy Horse Cowhide**: Terbuat dari kulit sapi asli grade teratas dengan aroma khas kulit autentik dan ketahanan pakai bertahun-tahun.
- **Kompartemen Utama Berfuring Lembut**: Ruang utama lapang dilapisi furing suede halus untuk melindungi layar smartphone dari gesekan dan baret.
- **Front Quick-Access Flap Pocket**: Saku depan berpenutup magnetik presisi untuk akses cepat kartu debit/e-toll, kunci kendaraan, atau karcis parkir.
- **Dual Wear Ergonomics**: Dilengkapi slot sabuk kokoh di bagian belakang untuk dipakai di pinggang, serta pengait karabiner logam solid antikarat.
- **Hardware & Resleting Tangguh**: Menggunakan ritsleting premium dengan puller kulit asli yang meluncur halus dan tidak mudah macet.
- **Detail Jahitan Nilon Presisi**: Dirakit dengan jahitan benang nilon berkekuatan tinggi oleh pengrajin kulit lokal berpengalaman.

### Spesifikasi & Dimensi
- **Bahan Luar**: 100% Kulit Sapi Asli (Crazy Horse Leather)
- **Bahan Dalam**: Furing Suede Poliester Halus
- **Dimensi Luar**: Panjang 11 cm x Lebar 2,5 cm x Tinggi 18 cm
- **Kapasitas Gadget**: Muat smartphone layar besar hingga 6,7 inci (iPhone Pro Max, Samsung Galaxy S Ultra, dll)
- **Pilihan Warna**: Crazy Horse Brown
- **Model Penggunaan**: Waist Bag / Phone Pouch / Carabiner Hanging Bag
- **Berat Bersih**: ~250 gram

### Paket Pembelian & Kelengkapan
- 1x Reven Pentador Phone Bag Original
- 1x Box Kemasan Eksklusif Reven Leather
- 1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)
- 1x Sertifikat Keaslian 100% Kulit Sapi Asli
- 1x Kartu Garansi Resmi 1 Tahun Reven Leather

### Jaminan Garansi Resmi 1 Tahun
Setiap produk Reven Leather dilindungi garansi resmi selama 1 tahun mencakup perbaikan jahitan lepas, resleting macet, dan kerusakan aksesoris logam. Garansi uang kembali 100% jika produk terbukti bukan kulit sapi asli.
''',
        'html': '''<h3>Pentador Smartphone Leather Bag by Reven Leather</h3>
<p><strong>Material: 100% Full Grain Genuine Cowhide Leather (Crazy Horse)</strong></p>
<p>Reven Pentador Phone Bag adalah tas smartphone pria bergaya rugged maskulin yang dirancang khusus untuk mobilitas tinggi. Menggunakan 100% kulit sapi asli jenis Crazy Horse grade premium yang memiliki karakteristik unik: seiring pemakaian harian, goresan alaminya akan menyatu membentuk guratan patina vintage yang semakin mewah dan berkarakter. Desainnya compact, kokoh, dan multifungsi—dapat dipasang pada sabuk pinggang (waist bag) maupun dikaitkan pada ransel atau celana menggunakan karabiner logam solid. Solusi sempurna untuk membawa gadget dan esensial harian tanpa membuat kantong celana penuh.</p>

<h3>Fitur & Keunggulan</h3>
<ul>
  <li><strong>100% Genuine Crazy Horse Cowhide</strong>: Terbuat dari kulit sapi asli grade teratas dengan aroma khas kulit autentik dan ketahanan pakai bertahun-tahun.</li>
  <li><strong>Kompartemen Utama Berfuring Lembut</strong>: Ruang utama lapang dilapisi furing suede halus untuk melindungi layar smartphone dari gesekan dan baret.</li>
  <li><strong>Front Quick-Access Flap Pocket</strong>: Saku depan berpenutup magnetik presisi untuk akses cepat kartu debit/e-toll, kunci kendaraan, atau karcis parkir.</li>
  <li><strong>Dual Wear Ergonomics</strong>: Dilengkapi slot sabuk kokoh di bagian belakang untuk dipakai di pinggang, serta pengait karabiner logam solid antikarat.</li>
  <li><strong>Hardware & Resleting Tangguh</strong>: Menggunakan ritsleting premium dengan puller kulit asli yang meluncur halus dan tidak mudah macet.</li>
  <li><strong>Detail Jahitan Nilon Presisi</strong>: Dirakit dengan jahitan benang nilon berkekuatan tinggi oleh pengrajin kulit lokal berpengalaman.</li>
</ul>

<h3>Spesifikasi & Dimensi</h3>
<ul>
  <li><strong>Bahan Luar</strong>: 100% Kulit Sapi Asli (Crazy Horse Leather)</li>
  <li><strong>Bahan Dalam</strong>: Furing Suede Poliester Halus</li>
  <li><strong>Dimensi Luar</strong>: Panjang 11 cm x Lebar 2,5 cm x Tinggi 18 cm</li>
  <li><strong>Kapasitas Gadget</strong>: Muat smartphone layar besar hingga 6,7 inci (iPhone Pro Max, Samsung Galaxy S Ultra)</li>
  <li><strong>Pilihan Warna</strong>: Crazy Horse Brown</li>
  <li><strong>Model Penggunaan</strong>: Waist Bag / Phone Pouch / Carabiner Hanging Bag</li>
  <li><strong>Berat Bersih</strong>: ~250 gram</li>
</ul>

<h3>Paket Pembelian & Kelengkapan</h3>
<ul>
  <li>1x Reven Pentador Phone Bag Original</li>
  <li>1x Box Kemasan Eksklusif Reven Leather</li>
  <li>1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)</li>
  <li>1x Sertifikat Keaslian 100% Kulit Sapi Asli</li>
  <li>1x Kartu Garansi Resmi 1 Tahun Reven Leather</li>
</ul>

<h3>Jaminan Garansi Resmi 1 Tahun</h3>
<p>Setiap produk Reven Leather dilindungi garansi resmi selama 1 tahun mencakup perbaikan jahitan lepas, resleting macet, dan kerusakan aksesoris logam. Garansi uang kembali 100% jika produk terbukti bukan kulit sapi asli.</p>
'''
    },
    'mirage-bag': {
        'title': 'Reven Mirage Waist Bag',
        'seoTitle': 'Reven Mirage Waist Bag - Reven Leather',
        'seoDescription': 'Tas pinggang & dada pria berbahan 100% kulit sapi asli Crazy Horse. Desain ergonomis dengan kompartemen anti-theft dan garansi resmi 1 tahun.',
        'markdown': '''# Reven Mirage Waist Bag

### Mirage Waist Bag by Reven Leather
**Material: 100% Full Grain Genuine Cowhide Leather (Crazy Horse)**

Reven Mirage Waist Bag adalah tas pinggang dan dada maskulin dengan desain ergonomis modern untuk pria aktif. Dibuat dari kulit sapi asli jenis Crazy Horse pilihan yang menampilkan guratan alami autentik dan membentuk patina eksotis seiring pemakaian. Desainnya ramping namun berkapasitas lega, sangat pas untuk menemani mobilitas harian, berkendara roda dua, hangout, maupun traveling santai dengan tampilan penuh percaya diri.

### Fitur & Keunggulan
- **Kulit Sapi Asli Crazy Horse**: Material kulit tangguh berkarakter vintage yang semakin berkelas seiring berjalannya waktu.
- **Ruang Utama Berkapasitas Lega**: Mampu memuat smartphone, dompet panjang, powerbank, kacamata, dan esensial harian lainnya.
- **2 Kantong Depan Quick Access**: Memudahkan pengambilan barang kecil seperti kunci kendaraan, karcis, dan earphone.
- **1 Kantong Rahasia Belakang (Anti-Theft)**: Kompartemen tersembunyi beresleting di bagian belakang yang menempel pada tubuh, aman untuk paspor dan uang tunai.
- **Tali Selempang Adjustable Nyaman**: Strap webbing tebal berkombinasi kulit asli yang dapat disesuaikan panjangnya untuk kenyamanan sepanjang hari.
- **Emboss Logo Reven Eksklusif**: Penegasan brand mewah di bagian depan dengan presisi tinggi.

### Spesifikasi & Dimensi
- **Bahan Luar**: 100% Kulit Sapi Asli – Crazy Horse Full Grain
- **Bahan Furing**: Kain Suede Premium Lembut
- **Dimensi**: Panjang 18 cm x Lebar 7 cm x Tinggi 32 cm
- **Pilihan Warna**: Brown & Tan
- **Model**: Tas Selempang / Waist Bag / Chest Bag
- **Berat Bersih**: ~450 gram

### Paket Pembelian & Kelengkapan
- 1x Reven Mirage Waist Bag Original
- 1x Box Kemasan Eksklusif Reven Leather
- 1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)
- 1x Sertifikat Keaslian 100% Kulit Sapi Asli
- 1x Kartu Garansi Resmi 1 Tahun Reven Leather

### Jaminan Garansi Resmi 1 Tahun
Dilindungi Garansi Resmi 1 Tahun penuh untuk perbaikan jahitan, resleting, dan aksesoris logam. Jaminan 100% kulit sapi asli atau uang kembali.
''',
        'html': '''<h3>Mirage Waist Bag by Reven Leather</h3>
<p><strong>Material: 100% Full Grain Genuine Cowhide Leather (Crazy Horse)</strong></p>
<p>Reven Mirage Waist Bag adalah tas pinggang dan dada maskulin dengan desain ergonomis modern untuk pria aktif. Dibuat dari kulit sapi asli jenis Crazy Horse pilihan yang menampilkan guratan alami autentik dan membentuk patina eksotis seiring pemakaian. Desainnya ramping namun berkapasitas lega, sangat pas untuk menemani mobilitas harian, berkendara roda dua, hangout, maupun traveling santai dengan tampilan penuh percaya diri.</p>

<h3>Fitur & Keunggulan</h3>
<ul>
  <li><strong>Kulit Sapi Asli Crazy Horse</strong>: Material kulit tangguh berkarakter vintage yang semakin berkelas seiring berjalannya waktu.</li>
  <li><strong>Ruang Utama Berkapasitas Lega</strong>: Mampu memuat smartphone, dompet panjang, powerbank, kacamata, dan esensial harian lainnya.</li>
  <li><strong>2 Kantong Depan Quick Access</strong>: Memudahkan pengambilan barang kecil seperti kunci kendaraan, karcis, dan earphone.</li>
  <li><strong>1 Kantong Rahasia Belakang (Anti-Theft)</strong>: Kompartemen tersembunyi beresleting di bagian belakang yang menempel pada tubuh, aman untuk paspor dan uang tunai.</li>
  <li><strong>Tali Selempang Adjustable Nyaman</strong>: Strap webbing tebal berkombinasi kulit asli yang dapat disesuaikan panjangnya untuk kenyamanan sepanjang hari.</li>
  <li><strong>Emboss Logo Reven Eksklusif</strong>: Penegasan brand mewah di bagian depan dengan presisi tinggi.</li>
</ul>

<h3>Spesifikasi & Dimensi</h3>
<ul>
  <li><strong>Bahan Luar</strong>: 100% Kulit Sapi Asli – Crazy Horse Full Grain</li>
  <li><strong>Bahan Furing</strong>: Kain Suede Premium Lembut</li>
  <li><strong>Dimensi</strong>: Panjang 18 cm x Lebar 7 cm x Tinggi 32 cm</li>
  <li><strong>Pilihan Warna</strong>: Brown & Tan</li>
  <li><strong>Model</strong>: Tas Selempang / Waist Bag / Chest Bag</li>
  <li><strong>Berat Bersih</strong>: ~450 gram</li>
</ul>

<h3>Paket Pembelian & Kelengkapan</h3>
<ul>
  <li>1x Reven Mirage Waist Bag Original</li>
  <li>1x Box Kemasan Eksklusif Reven Leather</li>
  <li>1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)</li>
  <li>1x Sertifikat Keaslian 100% Kulit Sapi Asli</li>
  <li>1x Kartu Garansi Resmi 1 Tahun Reven Leather</li>
</ul>

<h3>Jaminan Garansi Resmi 1 Tahun</h3>
<p>Dilindungi Garansi Resmi 1 Tahun penuh untuk perbaikan jahitan, resleting, dan aksesoris logam. Jaminan 100% kulit sapi asli atau uang kembali.</p>
'''
    },
    'osiris-backpack': {
        'title': 'Reven Osiris Backpack',
        'seoTitle': 'Reven Osiris Backpack - Reven Leather',
        'seoDescription': 'Ransel pria kulit sapi asli Crazy Horse premium muat laptop 14 inci. Tangguh, berwibawa, dan bergaransi resmi 1 tahun keaslian kulit.',
        'markdown': '''# Reven Osiris Backpack

### Osiris Leather Backpack by Reven Leather
**Material: 100% Full Grain Genuine Cowhide Leather (Crazy Horse)**

Reven Osiris Backpack adalah ransel kulit premium yang dirancang bagi pria yang mendambakan tampilan gagah, berwibawa, dan fungsional. Dibuat dari lembaran kulit sapi asli jenis Crazy Horse bertekstur tebal dan tangguh, ransel ini memancarkan aura maskulin yang semakin memesona saat membentuk patina alami bertahun-tahun. Dilengkapi kompartemen laptop terdedikasi dan sistem pengunci klip magnetik yang kokoh, Osiris Backpack siap menunjang produktivitas kerja eksekutif, kuliah, maupun perjalanan bisnis eksklusif.

### Fitur & Keunggulan
- **100% Full Grain Crazy Horse Leather**: Kulit sapi asli utuh berkualitas tinggi dengan ketahanan gesek dan durabilitas luar biasa.
- **Kompartemen Utama Luas & Bervolume**: Menampung laptop hingga 14 inci, berkas dokumen A4, buku agenda, pakaian ganti, dan perlengkapan harian.
- **Slot Rahasia Tersembunyi**: Dilengkapi saku dalam beresleting untuk menyimpan dompet, paspor, dan barang berharga secara aman.
- **Sistem Pengunci Klip Magnet Kuat**: Akses buka-tutup tas yang cepat dan praktis tanpa mengorbankan keamanan isi tas.
- **Bantalan Bahu Ergonomis**: Strap punggung empuk dilapisi kulit asli yang mendistribusikan beban secara merata di pundak.
- **Slot Depan & Samping Multifungsi**: Kantong ekstra untuk akses cepat charger gadget, powerbank, dan botol minum.

### Spesifikasi & Dimensi
- **Bahan Luar**: 100% Kulit Sapi Asli – Crazy Horse Full Grain
- **Bahan Dalam**: Furing Kain Tebal Berkualitas
- **Dimensi**: Panjang 25 cm x Lebar 10 cm x Tinggi 36 cm
- **Kapasitas Laptop**: Laptop hingga 14 inci
- **Pilihan Warna**: Brown & Tan
- **Model**: Ransel Kulit Pria Premium / Leather Daypack
- **Berat Bersih**: ~1.200 gram

### Paket Pembelian & Kelengkapan
- 1x Reven Osiris Leather Backpack Original
- 1x Box Kemasan Eksklusif Reven Leather
- 1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)
- 1x Sertifikat Keaslian 100% Kulit Sapi Asli
- 1x Kartu Garansi Resmi 1 Tahun Reven Leather

### Jaminan Garansi Resmi 1 Tahun
Garansi Resmi 1 Tahun Reven Leather untuk seluruh jahitan, resleting YKK, dan kancing/gesper logam. Garansi keaslian bahan 100% kulit sapi asli.
''',
        'html': '''<h3>Osiris Leather Backpack by Reven Leather</h3>
<p><strong>Material: 100% Full Grain Genuine Cowhide Leather (Crazy Horse)</strong></p>
<p>Reven Osiris Backpack adalah ransel kulit premium yang dirancang bagi pria yang mendambakan tampilan gagah, berwibawa, dan fungsional. Dibuat dari lembaran kulit sapi asli jenis Crazy Horse bertekstur tebal dan tangguh, ransel ini memancarkan aura maskulin yang semakin memesona saat membentuk patina alami bertahun-tahun. Dilengkapi kompartemen laptop terdedikasi dan sistem pengunci klip magnetik yang kokoh, Osiris Backpack siap menunjang produktivitas kerja eksekutif, kuliah, maupun perjalanan bisnis eksklusif.</p>

<h3>Fitur & Keunggulan</h3>
<ul>
  <li><strong>100% Full Grain Crazy Horse Leather</strong>: Kulit sapi asli utuh berkualitas tinggi dengan ketahanan gesek dan durabilitas luar biasa.</li>
  <li><strong>Kompartemen Utama Luas & Bervolume</strong>: Menampung laptop hingga 14 inci, berkas dokumen A4, buku agenda, pakaian ganti, dan perlengkapan harian.</li>
  <li><strong>Slot Rahasia Tersembunyi</strong>: Dilengkapi saku dalam beresleting untuk menyimpan dompet, paspor, dan barang berharga secara aman.</li>
  <li><strong>Sistem Pengunci Klip Magnet Kuat</strong>: Akses buka-tutup tas yang cepat dan praktis tanpa mengorbankan keamanan isi tas.</li>
  <li><strong>Bantalan Bahu Ergonomis</strong>: Strap punggung empuk dilapisi kulit asli yang mendistribusikan beban secara merata di pundak.</li>
  <li><strong>Slot Depan & Samping Multifungsi</strong>: Kantong ekstra untuk akses cepat charger gadget, powerbank, dan botol minum.</li>
</ul>

<h3>Spesifikasi & Dimensi</h3>
<ul>
  <li><strong>Bahan Luar</strong>: 100% Kulit Sapi Asli – Crazy Horse Full Grain</li>
  <li><strong>Bahan Dalam</strong>: Furing Kain Tebal Berkualitas</li>
  <li><strong>Dimensi</strong>: Panjang 25 cm x Lebar 10 cm x Tinggi 36 cm</li>
  <li><strong>Kapasitas Laptop</strong>: Laptop hingga 14 inci</li>
  <li><strong>Pilihan Warna</strong>: Brown & Tan</li>
  <li><strong>Model</strong>: Ransel Kulit Pria Premium / Leather Daypack</li>
  <li><strong>Berat Bersih</strong>: ~1.200 gram</li>
</ul>

<h3>Paket Pembelian & Kelengkapan</h3>
<ul>
  <li>1x Reven Osiris Leather Backpack Original</li>
  <li>1x Box Kemasan Eksklusif Reven Leather</li>
  <li>1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)</li>
  <li>1x Sertifikat Keaslian 100% Kulit Sapi Asli</li>
  <li>1x Kartu Garansi Resmi 1 Tahun Reven Leather</li>
</ul>

<h3>Jaminan Garansi Resmi 1 Tahun</h3>
<p>Garansi Resmi 1 Tahun Reven Leather untuk seluruh jahitan, resleting YKK, dan kancing/gesper logam. Garansi keaslian bahan 100% kulit sapi asli.</p>
'''
    },
    'torino-belt': {
        'title': 'Reven Torino Reversible Leather Belt',
        'seoTitle': 'Reven Torino Reversible Leather Belt - Reven Leather',
        'seoDescription': 'Ikat pinggang pria reversible 2-in-1 (Hitam & Cokelat) kulit sapi asli selapis utuh. Kepala gesper putar 160° bergaransi resmi 1 tahun.',
        'markdown': '''# Reven Torino Reversible Leather Belt

### Torino Reversible Dual-Color Belt by Reven Leather
**Material: 100% Full Grain Genuine Cowhide Leather (Natural Leather)**

Reven Torino Belt adalah inovasi ikat pinggang kulit pria premium dengan fitur reversible 2-in-1 yang cerdas. Dibuat dari kulit sapi asli berkualitas tinggi selapis utuh tanpa sambungan, ikat pinggang ini lentur, kokoh, dan nyaman melingkari pinggang sepanjang hari. Dilengkapi kepala gesper putar 160° berteknologi rotasi presisi, Anda dapat berganti gaya antara warna Hitam formal dan Cokelat elegan hanya dengan satu gerakan mudah—menghadirkan efisiensi maksimal untuk beragam setelan busana kerja maupun kasual.

### Fitur & Keunggulan
- **Reversible 2-in-1 Dual Color**: Menghadirkan dua warna esensial (Hitam & Cokelat) dalam satu sabuk kulit berkualitas tinggi.
- **Rotary Buckle 160°**: Kepala gesper logam solid dapat diputar dengan mudah dan terkunci kokoh pada orientasi yang dipilih.
- **100% Kulit Sapi Asli Selapis Utuh**: Lentur, tidak kaku, dan bebas resiko mengelupas seperti kulit sintetis/PU.
- **Buckle Logam Antikarat**: Finishing brushed metal tahan gores yang memberikan aksen mewah dan maskulin.
- **Panjang Dapat Disesuaikan**: Sabuk dapat dipotong dan disesuaikan dengan mudah sesuai lingkar pinggang pengguna.

### Spesifikasi & Dimensi
- **Bahan Tali**: 100% Kulit Sapi Asli Premium
- **Bahan Gesper**: Zinc Alloy Solid Brushed Antikarat
- **Panjang Tali**: 122 cm (Dapat disesuaikan)
- **Lebar Sabuk**: 3,5 cm (Standar celana formal & chinos)
- **Dimensi Kepala Gesper**: 8,5 cm x 4 cm
- **Pilihan Warna**: Reversible Dual Color (Hitam & Cokelat)
- **Berat Bersih**: ~350 gram

### Paket Pembelian & Kelengkapan
- 1x Reven Torino Reversible Leather Belt
- 1x Alat Pembuat Lubang Sabuk (Hole Puncher)
- 1x Box Kemasan Eksklusif Reven Leather
- 1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)
- 1x Sertifikat Keaslian 100% Kulit Sapi Asli
- 1x Kartu Garansi Resmi 1 Tahun Reven Leather

### Jaminan Garansi Resmi 1 Tahun
Garansi Resmi 1 Tahun menjamin kekuatan kepala gesper logam dan keutuhan kulit dari resiko pecah atau retak.
''',
        'html': '''<h3>Torino Reversible Dual-Color Belt by Reven Leather</h3>
<p><strong>Material: 100% Full Grain Genuine Cowhide Leather (Natural Leather)</strong></p>
<p>Reven Torino Belt adalah inovasi ikat pinggang kulit pria premium dengan fitur reversible 2-in-1 yang cerdas. Dibuat dari kulit sapi asli berkualitas tinggi selapis utuh tanpa sambungan, ikat pinggang ini lentur, kokoh, dan nyaman melingkari pinggang sepanjang hari. Dilengkapi kepala gesper putar 160° berteknologi rotasi presisi, Anda dapat berganti gaya antara warna Hitam formal dan Cokelat elegan hanya dengan satu gerakan mudah—menghadirkan efisiensi maksimal untuk beragam setelan busana kerja maupun kasual.</p>

<h3>Fitur & Keunggulan</h3>
<ul>
  <li><strong>Reversible 2-in-1 Dual Color</strong>: Menghadirkan dua warna esensial (Hitam & Cokelat) dalam satu sabuk kulit berkualitas tinggi.</li>
  <li><strong>Rotary Buckle 160°</strong>: Kepala gesper logam solid dapat diputar dengan mudah dan terkunci kokoh pada orientasi yang dipilih.</li>
  <li><strong>100% Kulit Sapi Asli Selapis Utuh</strong>: Lentur, tidak kaku, dan bebas resiko mengelupas seperti kulit sintetis/PU.</li>
  <li><strong>Buckle Logam Antikarat</strong>: Finishing brushed metal tahan gores yang memberikan aksen mewah dan maskulin.</li>
  <li><strong>Panjang Dapat Disesuaikan</strong>: Sabuk dapat dipotong dan disesuaikan dengan mudah sesuai lingkar pinggang pengguna.</li>
</ul>

<h3>Spesifikasi & Dimensi</h3>
<ul>
  <li><strong>Bahan Tali</strong>: 100% Kulit Sapi Asli Premium</li>
  <li><strong>Bahan Gesper</strong>: Zinc Alloy Solid Brushed Antikarat</li>
  <li><strong>Panjang Tali</strong>: 122 cm (Dapat disesuaikan)</li>
  <li><strong>Lebar Sabuk</strong>: 3,5 cm (Standar celana formal & chinos)</li>
  <li><strong>Dimensi Kepala Gesper</strong>: 8,5 cm x 4 cm</li>
  <li><strong>Pilihan Warna</strong>: Reversible Dual Color (Hitam & Cokelat)</li>
  <li><strong>Berat Bersih</strong>: ~350 gram</li>
</ul>

<h3>Paket Pembelian & Kelengkapan</h3>
<ul>
  <li>1x Reven Torino Reversible Leather Belt</li>
  <li>1x Alat Pembuat Lubang Sabuk (Hole Puncher)</li>
  <li>1x Box Kemasan Eksklusif Reven Leather</li>
  <li>1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)</li>
  <li>1x Sertifikat Keaslian 100% Kulit Sapi Asli</li>
  <li>1x Kartu Garansi Resmi 1 Tahun Reven Leather</li>
</ul>

<h3>Jaminan Garansi Resmi 1 Tahun</h3>
<p>Garansi Resmi 1 Tahun menjamin kekuatan kepala gesper logam dan keutuhan kulit dari resiko pecah atau retak.</p>
'''
    },
    'gatot-kaca-belt': {
        'title': 'Reven Gatot Kaca Genuine Leather Belt',
        'seoTitle': 'Reven Gatot Kaca Genuine Leather Belt - Reven Leather',
        'seoDescription': 'Ikat pinggang pria kulit sapi asli ukuran ekstra 150 cm (XL). Kepala gesper solid antikarat dan bergaransi resmi 1 tahun.',
        'markdown': '''# Reven Gatot Kaca Genuine Leather Belt

### Gatot Kaca Belt by Reven Leather
**Material: 100% Full Grain Natural & Crazy Horse Cowhide Leather**

Gatot Kaca Belt adalah ikat pinggang kulit sapi asli kualitas premium yang dirancang dengan model gagah dan kokoh. Sabuk ini hadir dengan keunggulan ukuran ekstra panjang 150 cm (XL), solusi ideal bagi pria dengan lingkar pinggang besar yang mendambakan kenyamanan tanpa kompromi. Menggunakan bahan kulit sapi asli selapis utuh jenis Crazy Horse dan Natural, sabuk ini sangat awet bertahun-tahun serta memancarkan karisma maskulin dan eksklusif.

### Fitur & Keunggulan
- **Ukuran Ekstra Panjang 150 cm**: Dirancang khusus muat hingga lingkar pinggang ukuran celana 50+ tanpa sambungan.
- **100% Kulit Sapi Asli Selapis Utuh**: Bebas resiko terkelupas atau sobek, semakin lentur dan nyaman seiring pemakaian.
- **Kepala Gesper Logam Solid Antikarat**: Pin buckle tebal dengan lapisan electroplating premium tahan gores.
- **Finishing Pinggiran Halus**: Tepi kulit di-burnish secara presisi sehingga tidak merusak loop celana.
- **Pilihan Karakter Kulit**: Tersedia pilihan Crazy Horse yang rustic berpatina atau Natural Leather yang elegan klasik.

### Spesifikasi & Dimensi
- **Bahan Tali**: 100% Kulit Sapi Asli (Crazy Horse & Natural Leather)
- **Bahan Gesper**: Solid Zinc Alloy Antikarat
- **Panjang Sabuk**: 150 cm (Bisa dipotong sesuai kebutuhan)
- **Lebar Sabuk**: 3,8 cm
- **Pilihan Warna**: Hitam Natural, Tan Crazy Horse, Brown Crazy Horse, Brown Natural, Dark Tan
- **Berat Bersih**: ~350 gram

### Paket Pembelian & Kelengkapan
- 1x Reven Gatot Kaca Genuine Leather Belt
- 1x Alat Pembuat Lubang Sabuk (Hole Puncher)
- 1x Box Kemasan Eksklusif Reven Leather
- 1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)
- 1x Sertifikat Keaslian 100% Kulit Sapi Asli
- 1x Kartu Garansi Resmi 1 Tahun Reven Leather

### Jaminan Garansi Resmi 1 Tahun
Garansi Resmi 1 Tahun untuk keutuhan kulit dan ketahanan kepala gesper logam. Jaminan 100% uang kembali jika bukan kulit sapi asli.
''',
        'html': '''<h3>Gatot Kaca Belt by Reven Leather</h3>
<p><strong>Material: 100% Full Grain Natural & Crazy Horse Cowhide Leather</strong></p>
<p>Gatot Kaca Belt adalah ikat pinggang kulit sapi asli kualitas premium yang dirancang dengan model gagah dan kokoh. Sabuk ini hadir dengan keunggulan ukuran ekstra panjang 150 cm (XL), solusi ideal bagi pria dengan lingkar pinggang besar yang mendambakan kenyamanan tanpa kompromi. Menggunakan bahan kulit sapi asli selapis utuh jenis Crazy Horse dan Natural, sabuk ini sangat awet bertahun-tahun serta memancarkan karisma maskulin dan eksklusif.</p>

<h3>Fitur & Keunggulan</h3>
<ul>
  <li><strong>Ukuran Ekstra Panjang 150 cm</strong>: Dirancang khusus muat hingga lingkar pinggang ukuran celana 50+ tanpa sambungan.</li>
  <li><strong>100% Kulit Sapi Asli Selapis Utuh</strong>: Bebas resiko terkelupas atau sobek, semakin lentur dan nyaman seiring pemakaian.</li>
  <li><strong>Kepala Gesper Logam Solid Antikarat</strong>: Pin buckle tebal dengan lapisan electroplating premium tahan gores.</li>
  <li><strong>Finishing Pinggiran Halus</strong>: Tepi kulit di-burnish secara presisi sehingga tidak merusak loop celana.</li>
  <li><strong>Pilihan Karakter Kulit</strong>: Tersedia pilihan Crazy Horse yang rustic berpatina atau Natural Leather yang elegan klasik.</li>
</ul>

<h3>Spesifikasi & Dimensi</h3>
<ul>
  <li><strong>Bahan Tali</strong>: 100% Kulit Sapi Asli (Crazy Horse & Natural Leather)</li>
  <li><strong>Bahan Gesper</strong>: Solid Zinc Alloy Antikarat</li>
  <li><strong>Panjang Sabuk</strong>: 150 cm (Bisa dipotong sesuai kebutuhan)</li>
  <li><strong>Lebar Sabuk</strong>: 3,8 cm</li>
  <li><strong>Pilihan Warna</strong>: Hitam Natural, Tan Crazy Horse, Brown Crazy Horse, Brown Natural, Dark Tan</li>
  <li><strong>Berat Bersih</strong>: ~350 gram</li>
</ul>

<h3>Paket Pembelian & Kelengkapan</h3>
<ul>
  <li>1x Reven Gatot Kaca Genuine Leather Belt</li>
  <li>1x Alat Pembuat Lubang Sabuk (Hole Puncher)</li>
  <li>1x Box Kemasan Eksklusif Reven Leather</li>
  <li>1x Free Gift Aksesoris Kulit Asli (Dompet STNK / Card Holder Kulit)</li>
  <li>1x Sertifikat Keaslian 100% Kulit Sapi Asli</li>
  <li>1x Kartu Garansi Resmi 1 Tahun Reven Leather</li>
</ul>

<h3>Jaminan Garansi Resmi 1 Tahun</h3>
<p>Garansi Resmi 1 Tahun untuk keutuhan kulit dan ketahanan kepala gesper logam. Jaminan 100% uang kembali jika bukan kulit sapi asli.</p>
'''
    },
    'leather-balm': {
        'title': 'Reven Premium Leather Balm Care',
        'seoTitle': 'Reven Premium Leather Balm Care - Reven Leather',
        'seoDescription': 'Balsam perawatan alami produk kulit asli formula Horse Oil & Citrus. Melindungi dari jamur, melembapkan, dan bergaransi kualitas resmi.',
        'markdown': '''# Reven Premium Leather Balm Care

### Reven Leather Nourishing Balm Care (100 Gram)
**Perawatan Alami & Perlindungan Anti-Jamur Produk Kulit Asli**

Reven Leather Balm adalah formula perawatan kulit eksklusif yang diformulasikan khusus untuk merawat, melembapkan, dan melindungi seluruh koleksi produk kulit sapi asli Anda. Menggunakan perpaduan bahan alami berkualitas tinggi—Horse Oil, Palm Oil, Glycerin murni, dan sari aromaterapi jeruk segar—balm ini meresap hingga ke pori-pori serat kulit terdalam untuk mengembalikan kelembapan alami, mencegah keretakan, mengangkat noda jamur, dan menyegarkan kembali warna alami kulit tanpa meninggalkan residu lengket atau bau apek.

### Keunggulan Formula Alami
- **Deep Nourishing & Conditioning**: Melembapkan dan mengembalikan kelembutan alami kulit sapi asli yang mulai kering atau kusam.
- **Anti-Fungal Protection**: Efektif membersihkan spora jamur dan mencegah timbulnya jamur pada produk kulit yang disimpan dalam kelembapan tinggi.
- **Color Enhancer**: Menghidupkan kembali kedalaman warna asli kulit (Black, Brown, Tan) agar tampak segar seperti baru.
- **Fresh Citrus Aroma**: Memberikan keharuman aroma jeruk manis yang menyegarkan, menghilangkan aroma apek pada tas dan sepatu.
- **Multi-Product Safe**: Aman digunakan untuk tas kulit, dompet, ikat pinggang, sepatu kulit, jaket, dan sofa berbahan kulit asli.

### Spesifikasi Produk
- **Isi Bersih**: 100 Gram
- **Tekstur**: Balm lembut mudah meresap dan tidak berminyak
- **Aroma**: Natural Fresh Sweet Citrus
- **Bahan Aktif**: Natural Horse Oil, Pure Palm Oil, Vegetable Glycerin, Citrus Oil Extract
- **Masa Simpan**: 24 Bulan

### Panduan Cara Penggunaan Optimal
1. Bersihkan debu dan kotoran kering pada permukaan kulit menggunakan kain halus atau sikat bulu lembut.
2. Ambil sedikit Reven Leather Balm menggunakan spons atau kain mikrofiber bersih.
3. Usapkan secara merata dengan gerakan memutar lembut ke seluruh permukaan kulit.
4. Diamkan selama 10–15 menit agar minyak alami meresap sempurna ke dalam serat kulit.
5. Gosok perlahan dengan kain mikrofiber kering untuk memunculkan kilau mewah alami.
6. Simpan produk kulit di tempat berventilasi baik dan tidak lembap.
''',
        'html': '''<h3>Reven Leather Nourishing Balm Care (100 Gram)</h3>
<p><strong>Perawatan Alami & Perlindungan Anti-Jamur Produk Kulit Asli</strong></p>
<p>Reven Leather Balm adalah formula perawatan kulit eksklusif yang diformulasikan khusus untuk merawat, melembapkan, dan melindungi seluruh koleksi produk kulit sapi asli Anda. Menggunakan perpaduan bahan alami berkualitas tinggi—Horse Oil, Palm Oil, Glycerin murni, dan sari aromaterapi jeruk segar—balm ini meresap hingga ke pori-pori serat kulit terdalam untuk mengembalikan kelembapan alami, mencegah keretakan, mengangkat noda jamur, dan menyegarkan kembali warna alami kulit tanpa meninggalkan residu lengket atau bau apek.</p>

<h3>Keunggulan Formula Alami</h3>
<ul>
  <li><strong>Deep Nourishing & Conditioning</strong>: Melembapkan dan mengembalikan kelembutan alami kulit sapi asli yang mulai kering atau kusam.</li>
  <li><strong>Anti-Fungal Protection</strong>: Efektif membersihkan spora jamur dan mencegah timbulnya jamur pada produk kulit yang disimpan dalam kelembapan tinggi.</li>
  <li><strong>Color Enhancer</strong>: Menghidupkan kembali kedalaman warna asli kulit (Black, Brown, Tan) agar tampak segar seperti baru.</li>
  <li><strong>Fresh Citrus Aroma</strong>: Memberikan keharuman aroma jeruk manis yang menyegarkan, menghilangkan aroma apek pada tas dan sepatu.</li>
  <li><strong>Multi-Product Safe</strong>: Aman digunakan untuk tas kulit, dompet, ikat pinggang, sepatu kulit, jaket, dan sofa berbahan kulit asli.</li>
</ul>

<h3>Spesifikasi Produk</h3>
<ul>
  <li><strong>Isi Bersih</strong>: 100 Gram</li>
  <li><strong>Tekstur</strong>: Balm lembut mudah meresap dan tidak berminyak</li>
  <li><strong>Aroma</strong>: Natural Fresh Sweet Citrus</li>
  <li><strong>Bahan Aktif</strong>: Natural Horse Oil, Pure Palm Oil, Vegetable Glycerin, Citrus Oil Extract</li>
  <li><strong>Masa Simpan</strong>: 24 Bulan</li>
</ul>

<h3>Panduan Cara Penggunaan Optimal</h3>
<ol>
  <li>Bersihkan debu dan kotoran kering pada permukaan kulit menggunakan kain halus atau sikat bulu lembut.</li>
  <li>Ambil sedikit Reven Leather Balm menggunakan spons atau kain mikrofiber bersih.</li>
  <li>Usapkan secara merata dengan gerakan memutar lembut ke seluruh permukaan kulit.</li>
  <li>Diamkan selama 10–15 menit agar minyak alami meresap sempurna ke dalam serat kulit.</li>
  <li>Gosok perlahan dengan kain mikrofiber kering untuk memunculkan kilau mewah alami.</li>
  <li>Simpan produk kulit di tempat berventilasi baik dan tidak lembap.</li>
</ol>
'''
    },
    'grafir-nama': {
        'title': 'Reven Custom Laser Name Engraving (Grafir Nama)',
        'seoTitle': 'Reven Custom Laser Name Engraving - Reven Leather',
        'seoDescription': 'Layanan personalisasi grafir nama dan inisial laser CNC presisi tinggi pada produk kulit asli Reven Leather. Elegan dan permanen seumur hidup.',
        'markdown': '''# Reven Custom Laser Name Engraving (Grafir Nama)

### Layanan Personalisasi Grafir Nama Laser Presisi CNC
**Eksklusif Permanen untuk Produk Kulit Asli Reven Leather**

Hadirkan sentuhan personal yang abadi pada produk kulit pilihan Anda dengan Layanan Grafir Nama Laser resmi dari Reven Leather. Menggunakan teknologi mesin laser CNC berakurasi tinggi, nama atau inisial Anda akan diukir (emboss) secara permanen ke dalam lapisan kulit sapi asli dengan tingkat presisi detail yang tajam, rapi, dan elegan. Sangat ideal untuk kado ulang tahun, hadiah anniversary, apresiasi korporat, maupun penanda kepemilikan eksklusif yang membanggakan.

### Keunggulan Layanan Grafir Laser
- **Teknologi Mesin Laser CNC Presisi**: Hasil ukiran nama simetris, bergaris tajam, dan memiliki kedalaman emboss yang sempurna tanpa merusak struktur serat kulit.
- **Permanen & Tahan Seumur Hidup**: Ukiran laser tidak akan luntur, mengelupas, atau pudar seiring usia pemakaian.
- **Pilihan Tipografi Elegan**: Tersedia pilihan font serif editorial mewah, sans-serif minimalis, maupun script elegan.
- **Inspeksi Kualitas Ganda**: Setiap hasil grafir melalui kontrol kualitas visual sebelum pengemasan untuk memastikan kesesuaian ejaan nama.

### Ketentuan & Panduan Pemesanan
1. **Kompatibilitas Produk**: Layanan grafir nama tersedia untuk produk dompet, clutch, pouch, ID card holder, dan gantungan kunci Reven Leather.
2. **Batas Karakter**: Maksimal 15 karakter (termasuk spasi). Disarankan menggunakan huruf kapital (ALL CAPS) atau Title Case untuk keterbacaan optimal.
3. **Cara Order**:
   - Centang opsi *"Tambahkan Grafir Nama"* pada halaman produk atau masukkan produk layanan ini ke keranjang belanja bersamaan dengan produk yang ingin digrafir.
   - Tuliskan nama yang diinginkan pada kolom Catatan Pesanan saat checkout (Contoh: `Grafir: ONGKHI ARDIANSYAH`).
4. **Waktu Pengerjaan**: Proses grafir laser diselesaikan dalam 1x24 jam tanpa memperlambat jadwal pengiriman pesanan Anda.
''',
        'html': '''<h3>Layanan Personalisasi Grafir Nama Laser Presisi CNC</h3>
<p><strong>Eksklusif Permanen untuk Produk Kulit Asli Reven Leather</strong></p>
<p>Hadirkan sentuhan personal yang abadi pada produk kulit pilihan Anda dengan Layanan Grafir Nama Laser resmi dari Reven Leather. Menggunakan teknologi mesin laser CNC berakurasi tinggi, nama atau inisial Anda akan diukir (emboss) secara permanen ke dalam lapisan kulit sapi asli dengan tingkat presisi detail yang tajam, rapi, dan elegan. Sangat ideal untuk kado ulang tahun, hadiah anniversary, apresiasi korporat, maupun penanda kepemilikan eksklusif yang membanggakan.</p>

<h3>Keunggulan Layanan Grafir Laser</h3>
<ul>
  <li><strong>Teknologi Mesin Laser CNC Presisi</strong>: Hasil ukiran nama simetris, bergaris tajam, dan memiliki kedalaman emboss yang sempurna tanpa merusak struktur serat kulit.</li>
  <li><strong>Permanen & Tahan Seumur Hidup</strong>: Ukiran laser tidak akan luntur, mengelupas, atau pudar seiring usia pemakaian.</li>
  <li><strong>Pilihan Tipografi Elegan</strong>: Tersedia pilihan font serif editorial mewah, sans-serif minimalis, maupun script elegan.</li>
  <li><strong>Inspeksi Kualitas Ganda</strong>: Setiap hasil grafir melalui kontrol kualitas visual sebelum pengemasan untuk memastikan kesesuaian ejaan nama.</li>
</ul>

<h3>Ketentuan & Panduan Pemesanan</h3>
<ol>
  <li><strong>Kompatibilitas Produk</strong>: Layanan grafir nama tersedia untuk produk dompet, clutch, pouch, ID card holder, dan gantungan kunci Reven Leather.</li>
  <li><strong>Batas Karakter</strong>: Maksimal 15 karakter (termasuk spasi). Disarankan menggunakan huruf kapital (ALL CAPS) atau Title Case untuk keterbacaan optimal.</li>
  <li><strong>Cara Order</strong>:
    <ul>
      <li>Centang opsi <em>"Tambahkan Grafir Nama"</em> pada halaman produk atau masukkan produk layanan ini ke keranjang belanja bersamaan dengan produk yang ingin digrafir.</li>
      <li>Tuliskan nama yang diinginkan pada kolom Catatan Pesanan saat checkout (Contoh: <code>Grafir: ONGKHI ARDIANSYAH</code>).</li>
    </ul>
  </li>
  <li><strong>Waktu Pengerjaan</strong>: Proses grafir laser diselesaikan dalam 1x24 jam tanpa memperlambat jadwal pengiriman pesanan Anda.</li>
</ol>
'''
    }
}

def main():
    print("Loading data/products.json...")
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)

    # 1. Update products data in memory
    for p in products:
        h = p['handle']
        cat = p['category']
        title = p['title']
        
        # Override description if in perfected set
        if h in PERFECTED_DESCRIPTIONS:
            p['descriptionMarkdown'] = PERFECTED_DESCRIPTIONS[h]['markdown']
            p['descriptionHtml'] = PERFECTED_DESCRIPTIONS[h]['html']
            p['seoTitle'] = PERFECTED_DESCRIPTIONS[h]['seoTitle']
            p['seoDescription'] = PERFECTED_DESCRIPTIONS[h]['seoDescription']
            p['descriptionText'] = PERFECTED_DESCRIPTIONS[h]['markdown']
        else:
            # Clean up any stray .Features
            desc_md = p.get('descriptionMarkdown', '')
            if '.Features' in desc_md:
                desc_md = desc_md.replace('.Features:', '### Features\n').replace('.Features', '### Features\n')
                p['descriptionMarkdown'] = desc_md
            desc_html = p.get('descriptionHtml', '')
            if '.Features' in desc_html:
                desc_html = desc_html.replace('.Features:', '<h3>Features:</h3>\n').replace('.Features', '<h3>Features:</h3>\n')
                p['descriptionHtml'] = desc_html
            # Ensure SEO title has no pipe
            if '|' in p.get('seoTitle', ''):
                p['seoTitle'] = p['seoTitle'].replace('|', '-')

        # Harmonize compareAtPrice and realistic weight across all variants
        v_prices = []
        v_caps = []
        for v in p.get('variants', []):
            price = v['price']
            new_cap = calculate_harmonized_compare_at(price)
            v['compareAtPrice'] = new_cap
            new_weight = get_realistic_weight_grams(cat, title)
            v['weightGrams'] = new_weight
            
            # Special single variant title fix for pentador and torino-belt
            if h == 'pentador' and v.get('title') == 'Default Title':
                v['title'] = 'Crazy Horse Brown'
                v['option1Name'] = 'Warna'
                v['option1Value'] = 'Crazy Horse Brown'
            elif h == 'torino-belt' and v.get('title') == 'Default Title':
                v['title'] = 'Reversible Black / Brown'
                v['option1Name'] = 'Warna'
                v['option1Value'] = 'Reversible Black / Brown'
                
            v_prices.append(price)
            v_caps.append(new_cap)
            
        p['priceMin'] = min(v_prices)
        p['priceMax'] = max(v_prices)
        p['compareAtPriceMin'] = min(v_caps)
        p['compareAtPriceMax'] = max(v_caps)

    # Save updated data/products.json
    print("Saving updated data/products.json...")
    with open(DATA_DIR / 'products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, indent=2, ensure_ascii=False)

    # 2. Update markdown product files in content/products/
    print("Updating markdown files in content/products/...")
    for p in products:
        h = p['handle']
        md_file = CONTENT_PRODUCTS_DIR / f"{h}.md"
        
        # Prepare clean frontmatter
        frontmatter = [
            "---",
            f"id: {json.dumps(p['id'])}",
            f"title: {p['title']}",
            f"handle: {json.dumps(h)}",
            f"original_name: {p.get('originalName', p['title'])}",
            f"vendor: {p['vendor']}",
            f"category: {p['category']}",
            f"product_type: {p['type']}",
            f"price_min: {p['priceMin']}",
            f"price_max: {p['priceMax']}",
            f"compare_at_price_min: {p['compareAtPriceMin']}",
            f"compare_at_price_max: {p['compareAtPriceMax']}",
            f"currency: \"IDR\"",
            "tags:"
        ]
        tags = [t.strip() for t in p['tags'].split(',')]
        for tag in tags:
            frontmatter.append(f"  - {tag}")
            
        # Options
        has_opt1 = p['variants'][0]['option1Name'] != 'Title'
        if has_opt1:
            frontmatter.append("options:")
            opt_names = []
            for v in p['variants']:
                if v.get('option1Name') and v['option1Name'] not in opt_names:
                    opt_names.append(v['option1Name'])
            for opt_name in opt_names:
                vals = list(dict.fromkeys(v['option1Value'] for v in p['variants'] if v.get('option1Value')))
                frontmatter.append(f"  - name: {opt_name}")
                frontmatter.append("    values:")
                for val in vals:
                    frontmatter.append(f"      - {val}")
        else:
            frontmatter.append("options:")
            frontmatter.append("  - name: \"Title\"")
            frontmatter.append("    values:")
            frontmatter.append("      - \"Default Title\"")
            
        # Variants
        frontmatter.append("variants:")
        for v in p['variants']:
            frontmatter.append(f"  - title: {v['title']}")
            frontmatter.append(f"    sku: {json.dumps(v['sku'])}")
            frontmatter.append(f"    option1: {v['option1Value']}")
            frontmatter.append(f"    option2: {json.dumps(v.get('option2Value'))}")
            frontmatter.append(f"    price: {v['price']}")
            frontmatter.append(f"    compare_at_price: {v['compareAtPrice']}")
            frontmatter.append(f"    stock: {v.get('inventoryQty', 20)}")
            frontmatter.append(f"    weight_grams: {v.get('weightGrams', 600)}")
            frontmatter.append(f"    image: {json.dumps(v.get('imageUrl'))}")
            
        # Images
        frontmatter.append("images:")
        for img in p.get('images', [])[:15]:
            frontmatter.append(f"  - {json.dumps(img)}")
            
        # SEO
        frontmatter.append("seo:")
        frontmatter.append(f"  title: {json.dumps(p['seoTitle'])}")
        frontmatter.append(f"  description: {json.dumps(p['seoDescription'])}")
        frontmatter.append("---")
        
        body = p['descriptionMarkdown']
        # If body doesn't start with heading
        if not body.startswith('# '):
            body = f"# {p['title']}\n\n{body}"
            
        content = '\n'.join(frontmatter) + '\n' + body
        md_file.write_text(content, encoding='utf-8')

    print("✔ Local product JSON and Markdown files updated cleanly!")

if __name__ == '__main__':
    main()
