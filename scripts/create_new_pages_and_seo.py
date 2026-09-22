import json
import time
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')
CONTENT_PAGES_DIR = BASE_DIR / 'content' / 'pages'
CONTENT_PAGES_DIR.mkdir(parents=True, exist_ok=True)

NEW_PAGES_CONFIG = [
    {
        'title': 'Perawatan Kulit',
        'handle': 'perawatan-kulit',
        'seoTitle': 'Panduan Cara Merawat Produk Kulit Asli - Reven Leather',
        'seoDesc': 'Panduan lengkap merawat tas, dompet, dan aksesoris kulit asli Crazy Horse, Pull-Up, dan Nappa agar awet, bebas jamur, dan semakin menawan alami.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Edukasi &amp; Panduan Artisan</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Merawat Keaslian, Menikmati Karakter</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Kulit sapi asli bukanlah benda mati pabrikan kimiawi. Seperti halnya kulit alami, ia bernapas, beradaptasi dengan aktivitas Anda, dan mengembangkan patina yang semakin menawan seiring berjalannya waktu bila dirawat dengan bijak.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-2.5 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold mb-3">01. Crazy Horse</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Penanganan Goresan Alami</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Goresan ringan pada Crazy Horse adalah karakter wajar lapisan wax. Jangan panik: gosok perlahan area gores menggunakan telapak tangan hangat atau kain mikrofiber kering. Panas alami tangan akan mengaktifkan kembali minyak lilin alami dan meratakan warnanya.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-2.5 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold mb-3">02. Pull-Up Leather</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Nutrisi Pelembap Rutin</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Memiliki kilau klasik dan elastisitas tinggi. Oleskan leather balm alami berbahan beeswax (lilin lebah) secara tipis merata setiap 3–6 bulan sekali untuk menjaga kelenturan serat dan mencegah permukaan kulit menjadi kaku atau kusam.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-2.5 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold mb-3">03. Nappa Leather</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Pembersihan Debu Harian</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Memiliki permukaan pori halus dan sangat lembut. Bersihkan noda debu menggunakan kain katun yang diperas setengah lembap (jangan basah kuyup). Segera keringkan di tempat teduh berventilasi baik tanpa terkena sinar matahari langsung.
      </p>
    </div>
  </div>

  <div class="bg-neutral-900 text-white p-6 sm:p-8 rounded-2xl space-y-4 not-prose">
    <div class="flex items-center gap-2 text-[#C29B4A]">
      <span class="text-xs font-mono uppercase tracking-wider font-semibold">4 Aturan Emas Perawatan Harian</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-neutral-300">
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1.5">
        <div class="font-medium text-white text-sm">1. Hindari Panas Ekstrem</div>
        <p class="leading-relaxed text-neutral-400">Jangan menjemur di terik matahari siang atau mengeringkan dengan hairdryer. Panas berlebih mencabut minyak alami kulit dan menyebabkan keretakan permanen.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1.5">
        <div class="font-medium text-white text-sm">2. Tanggap Kena Air Hujan</div>
        <p class="leading-relaxed text-neutral-400">Tepuk-tepuk lembut permukaan dengan handuk katun kering hingga air terserap. Angin-anginkan di suhu ruangan normal hingga kering sempurna.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1.5">
        <div class="font-medium text-white text-sm">3. Simpan di Kantong Dustbag</div>
        <p class="leading-relaxed text-neutral-400">Selalu simpan tas atau dompet di dalam kantong dustbag kain yang bernapas bersama silica gel. Hindari kantong plastik tertutup rapat yang memicu jamur.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1.5">
        <div class="font-medium text-white text-sm">4. Jauhi Cairan Kimia Keras</div>
        <p class="leading-relaxed text-neutral-400">Dilarang membersihkan produk kulit dengan alkohol, disinfektan, minyak kayu putih, detergen, atau pembersih kaca yang merusak lapisan pelindung.</p>
      </div>
    </div>
  </div>

  <div class="p-6 sm:p-8 border border-[#C29B4A]/30 bg-[#C29B4A]/5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose">
    <div class="space-y-2 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-neutral-900">Butuh Konsultasi Perawatan Khusus?</h3>
      <p class="text-xs text-neutral-600 max-w-lg leading-relaxed">
        Jika produk Reven Leather Anda terkena noda membandel atau membutuhkan rekomendasi leather conditioner yang aman, hubungi tim artisan workshop kami.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Halo%20Reven%20Leather,%20saya%20ingin%20konsultasi%20perawatan%20produk%20kulit" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#8F4820] hover:bg-[#783915] text-white rounded-full text-xs font-medium tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Tanya Artisan via WA</span>
    </a>
  </div>
</div>''',
        'bodyMarkdown': '''## Merawat Keaslian, Menikmati Karakter

Kulit sapi asli bukanlah benda mati pabrikan kimiawi. Seperti halnya kulit alami, ia bernapas, beradaptasi dengan aktivitas Anda, dan mengembangkan patina yang semakin menawan seiring berjalannya waktu bila dirawat dengan bijak.

### Karakter 3 Tipe Kulit & Perawatannya

1. **Crazy Horse Leather**:
   - Goresan ringan pada Crazy Horse adalah karakter wajar lapisan wax. Jangan panik: gosok perlahan area gores menggunakan telapak tangan hangat atau kain mikrofiber kering. Panas alami tangan akan mengaktifkan kembali minyak lilin alami dan meratakan warnanya.
2. **Pull-Up Leather**:
   - Memiliki kilau klasik dan elastisitas tinggi. Oleskan leather balm alami berbahan beeswax (lilin lebah) secara tipis merata setiap 3–6 bulan sekali untuk menjaga kelenturan serat dan mencegah permukaan kulit menjadi kaku atau kusam.
3. **Nappa Leather**:
   - Memiliki permukaan pori halus dan sangat lembut. Bersihkan noda debu menggunakan kain katun yang diperas setengah lembap (jangan basah kuyup). Segera keringkan di tempat teduh berventilasi baik tanpa terkena sinar matahari langsung.

### 4 Aturan Emas Perawatan Harian

- **Hindari Panas Ekstrem**: Jangan menjemur di terik matahari siang atau mengeringkan dengan hairdryer. Panas berlebih mencabut minyak alami kulit dan menyebabkan keretakan permanen.
- **Tanggap Kena Air Hujan**: Tepuk-tepuk lembut permukaan dengan handuk katun kering hingga air terserap. Angin-anginkan di suhu ruangan normal hingga kering sempurna.
- **Simpan di Kantong Dustbag**: Selalu simpan tas atau dompet di dalam kantong dustbag kain yang bernapas bersama silica gel. Hindari kantong plastik tertutup rapat yang memicu jamur.
- **Jauhi Cairan Kimia Keras**: Dilarang membersihkan produk kulit dengan alkohol, disinfektan, minyak kayu putih, detergen, atau pembersih kaca yang merusak lapisan pelindung.

Butuh konsultasi perawatan lebih lanjut? Hubungi WhatsApp resmi kami di [+62 858-5228-9466](https://wa.me/6285852289466).'''
    },
    {
        'title': 'Pertanyaan Umum',
        'handle': 'faq',
        'seoTitle': 'Pertanyaan Umum Seputar Belanja & Garansi - Reven Leather',
        'seoDesc': 'Temukan jawaban lengkap seputar keaslian 100% kulit sapi, metode pembayaran, kurir pengiriman, layanan grafir nama, hingga klaim garansi resmi.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Pusat Bantuan Pelanggan</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Pertanyaan yang Sering Diajukan</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Semua informasi penting seputar material kulit asli, pemesanan, pembayaran, pengiriman kilat, kustom grafir laser, dan garansi resmi kami rangkum di sini.
    </p>
  </div>

  <div class="space-y-6 not-prose">
    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">01. Keaslian &amp; Material</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Apakah seluruh produk Reven Leather dibuat dari 100% kulit sapi asli?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Ya, 100% murni lembaran kulit sapi alami pilihan Nusantara tanpa campuran bahan imitasi sintetis (PU/PVC/Faux Leather). Kami memberikan jaminan garansi uang kembali 10x lipat apabila produk terbukti bukan kulit sapi asli.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">02. Pembayaran &amp; COD</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Metode pembayaran apa saja yang tersedia, dan apakah bisa COD?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Kami menerima pembayaran transfer Virtual Account seluruh bank utama (BCA, Mandiri, BRI, BNI), QRIS instan seluruh e-wallet, Kartu Debit/Kredit Visa &amp; Mastercard, serta layanan COD (Bayar di Tempat) ke seluruh wilayah Indonesia melalui kurir rekanan resmi.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">03. Pengiriman &amp; Lokasi Asal</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Dari mana paket dikirimkan dan berapa lama estimasi sampainya?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Seluruh pesanan dipacking dan diberangkatkan langsung dari sentra workshop kami di Bululawang, Malang, Jawa Timur. Estimasi pengiriman untuk wilayah Pulau Jawa berkisar 1–3 hari kerja, sedangkan luar Pulau Jawa berkisar 3–5 hari kerja menggunakan JNE, SiCepat, atau J&amp;T.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">04. Personalisasi</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Bagaimana cara memesan grafir nama atau inisial pada produk?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Anda dapat menambahkan item "Layanan Grafir Nama Laser" ke keranjang belanja atau menghubungi kami via WhatsApp setelah checkout. Proses grafir menggunakan mesin laser berpresisi tinggi dengan tambahan waktu pengerjaan 1 hari kerja.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">05. Garansi &amp; Klaim</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Bagaimana prosedur klaim garansi resmi 1 tahun?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Cukup hubungi WhatsApp Customer Care kami dengan melampirkan foto kartu garansi resmi fisik dan video kendala produk (jahitan lepas, zipper macet, aksesoris logam rusak). Tim kami akan menginstruksikan pengiriman ke workshop Malang untuk perbaikan gratis.
      </p>
    </div>
  </div>

  <div class="p-6 sm:p-8 bg-neutral-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose">
    <div class="space-y-1.5 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-[#C29B4A]">Pertanyaan Anda Belum Terjawab?</h3>
      <p class="text-xs text-neutral-400 font-light max-w-md">
        Tim layanan pelanggan kami siap membantu menjawab pertanyaan Anda secara langsung setiap hari kerja pukul 08.00 – 17.00 WIB.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Halo%20Reven%20Leather,%20saya%20ada%20pertanyaan%20seputar%20produk" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#C29B4A] hover:bg-[#d6ad55] text-neutral-900 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Chat WhatsApp Kami</span>
    </a>
  </div>
</div>''',
        'bodyMarkdown': '''## Pertanyaan yang Sering Diajukan (FAQ)

Semua informasi penting seputar material kulit asli, pemesanan, pembayaran, pengiriman kilat, kustom grafir laser, dan garansi resmi kami rangkum di sini.

### 1. Keaslian & Material
**Apakah seluruh produk Reven Leather dibuat dari 100% kulit sapi asli?**
Ya, 100% murni lembaran kulit sapi alami pilihan Nusantara tanpa campuran bahan imitasi sintetis (PU/PVC/Faux Leather). Kami memberikan jaminan garansi uang kembali 10x lipat apabila produk terbukti bukan kulit sapi asli.

### 2. Pembayaran & Layanan COD
**Metode pembayaran apa saja yang tersedia, dan apakah bisa COD?**
Kami menerima pembayaran transfer Virtual Account seluruh bank utama (BCA, Mandiri, BRI, BNI), QRIS instan seluruh e-wallet, Kartu Debit/Kredit Visa & Mastercard, serta layanan COD (Bayar di Tempat) ke seluruh wilayah Indonesia melalui kurir rekanan resmi.

### 3. Pengiriman & Estimasi Tiba
**Dari mana paket dikirimkan dan berapa lama estimasi sampainya?**
Seluruh pesanan dipacking dan diberangkatkan langsung dari sentra workshop kami di Bululawang, Malang, Jawa Timur. Estimasi pengiriman untuk wilayah Pulau Jawa berkisar 1–3 hari kerja, sedangkan luar Pulau Jawa berkisar 3–5 hari kerja menggunakan JNE, SiCepat, atau J&T.

### 4. Personalisasi & Grafir Nama
**Bagaimana cara memesan grafir nama atau inisial pada produk?**
Anda dapat menambahkan item "Layanan Grafir Nama Laser" ke keranjang belanja atau menghubungi kami via WhatsApp setelah checkout. Proses grafir menggunakan mesin laser berpresisi tinggi dengan tambahan waktu pengerjaan 1 hari kerja.

### 5. Garansi & Klaim Kerusakan
**Bagaimana prosedur klaim garansi resmi 1 tahun?**
Cukup hubungi WhatsApp Customer Care kami dengan melampirkan foto kartu garansi resmi fisik dan video kendala produk (jahitan lepas, zipper macet, aksesoris logam rusak). Tim kami akan menginstruksikan pengiriman ke workshop Malang untuk perbaikan gratis.

Punya pertanyaan lain? Hubungi customer service WhatsApp kami di [+62 858-5228-9466](https://wa.me/6285852289466).'''
    },
    {
        'title': 'Layanan Kustom',
        'handle': 'layanan-kustom',
        'seoTitle': 'Layanan Kustom Grafir & Souvenir Kulit B2B - Reven Leather',
        'seoDesc': 'Layanan kustom grafir laser nama dan produksi pesanan korporat souvenir kulit asli berkualitas untuk merchandise instansi dengan standar pengrajin Malang.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Eksklusivitas &amp; Personalisasi</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Kustom Laser &amp; Pesanan Korporat</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Hadirkan identitas eksklusif pada karya kulit asli Nusantara. Baik untuk hadiah personal yang bernilai emosional tinggi maupun pengadaan merchandise institusi bereputasi, kami siap mewujudkannya dari workshop Malang.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 not-prose">
    <div class="border border-neutral-200 p-7 bg-neutral-50 rounded-2xl space-y-4 hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-3 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold">Layanan Perorangan</div>
      <h3 class="font-serif text-2xl font-normal text-neutral-900">Grafir Laser Nama &amp; Inisial</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Personalisasi dompet, tas, clutch, atau card holder Anda dengan nama lengkap, inisial monogram, tanggal istimewa, atau kutipan favorit.
      </p>
      <ul class="space-y-2 text-xs text-neutral-600 pt-2 border-t border-neutral-200">
        <li class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C29B4A]"></span>
          <span>Presisi tinggi menggunakan mesin Fiber Laser teknologi terkini.</span>
        </li>
        <li class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C29B4A]"></span>
          <span>Hasil grafir permanen tanpa merusak lapisan serat kulit asli.</span>
        </li>
        <li class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C29B4A]"></span>
          <span>Pilihan tipografi elegan: Classic Serif, Modern Sans, atau Script.</span>
        </li>
      </ul>
    </div>

    <div class="border border-neutral-200 p-7 bg-neutral-50 rounded-2xl space-y-4 hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-3 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold">Layanan Institusi (B2B)</div>
      <h3 class="font-serif text-2xl font-normal text-neutral-900">Corporate Souvenir &amp; Merchandise</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Solusi pengadaan cinderamata kulit asli premium untuk perbankan, instansi kementerian, BUMN, korporasi swasta, hingga event pernikahan eksklusif.
      </p>
      <ul class="space-y-2 text-xs text-neutral-600 pt-2 border-t border-neutral-200">
        <li class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C29B4A]"></span>
          <span>Kustom Hot Stamp Emboss/Deboss logo perusahaan timbul rapi.</span>
        </li>
        <li class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C29B4A]"></span>
          <span>Katalog lengkap: Card holder, pouch seminar, agenda, gantungan kunci hotel.</span>
        </li>
        <li class="flex items-center gap-2">
          <span class="w-1.5 h-1.5 rounded-full bg-[#C29B4A]"></span>
          <span>Kemasan Hardbox eksklusif berlogo + pita satin mewah.</span>
        </li>
      </ul>
    </div>
  </div>

  <div class="p-6 sm:p-8 bg-neutral-900 text-white rounded-2xl space-y-6 not-prose">
    <div class="text-center max-w-xl mx-auto space-y-2">
      <h3 class="font-serif text-2xl font-normal text-[#C29B4A]">Alur Pemesanan Korporat B2B</h3>
      <p class="text-xs text-neutral-400 font-light">Proses terstruktur dan transparan dengan pendampingan langsung oleh tim konsultan kami.</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1">
        <div class="text-[#C29B4A] font-mono font-bold text-sm">01. Konsultasi</div>
        <p class="text-neutral-400 leading-relaxed">Diskusi kebutuhan model, kuantiti (MOQ mulai 30 pcs), budget, dan pengiriman aset logo.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1">
        <div class="text-[#C29B4A] font-mono font-bold text-sm">02. Mockup &amp; Sampel</div>
        <p class="text-neutral-400 leading-relaxed">Pembuatan visual 3D digital gratis serta pembuatan 1 unit sampel fisik untuk approval.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1">
        <div class="text-[#C29B4A] font-mono font-bold text-sm">03. Produksi Massal</div>
        <p class="text-neutral-400 leading-relaxed">Pengerjaan di workshop Malang oleh puluhan perajin terampil dengan QC ketat.</p>
      </div>
      <div class="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1">
        <div class="text-[#C29B4A] font-mono font-bold text-sm">04. Serah Terima</div>
        <p class="text-neutral-400 leading-relaxed">Pengemasan aman terlindungi, invoice resmi berbadan hukum CV, dan pengiriman aman.</p>
      </div>
    </div>
  </div>

  <div class="p-6 sm:p-8 border border-neutral-200 bg-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose">
    <div class="space-y-1.5 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-neutral-900">Hubungi Konsultan Pesanan Korporat</h3>
      <p class="text-xs text-neutral-600 max-w-lg leading-relaxed">
        Dapatkan katalog penawaran resmi, pricelist bertingkat, dan konsultasi mockup logo gratis bersama Account Executive kami.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Halo%20Reven%20Leather,%20saya%20tertarik%20pemesanan%20custom%20corporate%20souvenir" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#8F4820] hover:bg-[#783915] text-white rounded-full text-xs font-medium tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Konsultasi B2B via WA</span>
    </a>
  </div>
</div>''',
        'bodyMarkdown': '''## Kustom Laser & Pesanan Korporat

Hadirkan identitas eksklusif pada karya kulit asli Nusantara. Baik untuk hadiah personal yang bernilai emosional tinggi maupun pengadaan merchandise institusi bereputasi, kami siap mewujudkannya dari workshop Malang.

### 1. Layanan Perorangan: Grafir Laser Nama & Inisial
Personalisasi dompet, tas, clutch, atau card holder Anda dengan nama lengkap, inisial monogram, tanggal istimewa, atau kutipan favorit.
- Presisi tinggi menggunakan mesin Fiber Laser teknologi terkini.
- Hasil grafir permanen tanpa merusak lapisan serat kulit asli.
- Pilihan tipografi elegan: Classic Serif, Modern Sans, atau Script.

### 2. Layanan Institusi (B2B): Corporate Souvenir & Merchandise
Solusi pengadaan cinderamata kulit asli premium untuk perbankan, instansi kementerian, BUMN, korporasi swasta, hingga event pernikahan eksklusif.
- Kustom Hot Stamp Emboss/Deboss logo perusahaan timbul rapi.
- Katalog lengkap: Card holder, pouch seminar, agenda, gantungan kunci hotel.
- Kemasan Hardbox eksklusif berlogo + pita satin mewah.

### Alur Pemesanan Korporat B2B
1. **Konsultasi**: Diskusi kebutuhan model, kuantiti (MOQ mulai 30 pcs), budget, dan pengiriman aset logo.
2. **Mockup & Sampel**: Pembuatan visual 3D digital gratis serta pembuatan 1 unit sampel fisik untuk approval.
3. **Produksi Massal**: Pengerjaan di workshop Malang oleh puluhan perajin terampil dengan QC ketat.
4. **Serah Terima**: Pengemasan aman terlindungi, invoice resmi berbadan hukum CV, dan pengiriman aman.

Hubungi tim Account Executive korporat kami via WhatsApp di [+62 858-5228-9466](https://wa.me/6285852289466).'''
    },
    {
        'title': 'Pengiriman',
        'handle': 'pengiriman',
        'seoTitle': 'Informasi Pengiriman & Jadwal Kurir Toko - Reven Leather',
        'seoDesc': 'Informasi lengkap jadwal pengiriman, ekspedisi rekanan (JNE, SiCepat, J&T), estimasi tiba dari Malang, proteksi paket aman, dan ketentuan COD.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Logistik &amp; Distribusi</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Informasi &amp; Standar Pengiriman</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Setiap produk dikemas dengan proteksi berlapis dan diberangkatkan tepat waktu menggunakan kurir terpercaya agar tiba di tangan Anda dengan kondisi sempurna.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl space-y-3">
      <div class="w-8 h-8 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-sm">A</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900">Jadwal Pick-up &amp; Cut-Off Time</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Pesanan yang terkonfirmasi pembayarannya sebelum pukul <strong>15.00 WIB</strong> (Senin – Sabtu) akan diproses dan dikirimkan pada hari yang sama. Pesanan di atas jam 15.00 WIB atau pada hari Minggu/Libur Nasional diberangkatkan pada hari kerja berikutnya.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl space-y-3">
      <div class="w-8 h-8 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-sm">B</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900">Ekspedisi Rekanan Resmi</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Kami bermitra resmi dengan <strong>JNE Express</strong>, <strong>SiCepat Ekspres</strong>, dan <strong>J&amp;T Express</strong> yang menjangkau seluruh kecamatan di pelosok nusantara dengan opsi Reguler maupun Layanan Kilat.
      </p>
    </div>
  </div>

  <div class="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-4 not-prose shadow-xs">
    <h3 class="font-serif text-xl font-normal text-neutral-900">Estimasi Durasi Pengiriman dari Malang</h3>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
      <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
        <div class="font-semibold text-neutral-900 text-sm">Jawa Timur &amp; Sekitarnya</div>
        <p class="text-[#8F4820] font-mono font-medium">1 – 2 Hari Kerja</p>
        <p class="text-neutral-500 leading-relaxed">Surabaya, Malang Raya, Sidoarjo, Kediri, Jember, Banyuwangi.</p>
      </div>
      <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
        <div class="font-semibold text-neutral-900 text-sm">Jabodetabek &amp; P. Jawa</div>
        <p class="text-[#8F4820] font-mono font-medium">2 – 3 Hari Kerja</p>
        <p class="text-neutral-500 leading-relaxed">Jakarta, Bogor, Depok, Tangerang, Bekasi, Bandung, Semarang, Yogya.</p>
      </div>
      <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
        <div class="font-semibold text-neutral-900 text-sm">Luar Pulau Jawa &amp; Timur</div>
        <p class="text-[#8F4820] font-mono font-medium">3 – 6 Hari Kerja</p>
        <p class="text-neutral-500 leading-relaxed">Sumatera, Kalimantan, Sulawesi, Bali, NTB, NTT, Maluku, Papua.</p>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
    <div class="p-6 border border-neutral-200 bg-neutral-50 rounded-2xl space-y-2">
      <h4 class="font-serif text-lg font-normal text-neutral-900">Standar Proteksi Kemasan Mewah</h4>
      <p class="text-xs text-neutral-600 leading-relaxed">
        Setiap produk dibungkus dengan dustbag spunbond berpori, silica gel penyerap lembap, polymailer tahan air, dan kardus proteksi tebal berlabel Fragile demi menjaga bentuk fisik kulit tetap mulus saat transit.
      </p>
    </div>
    <div class="p-6 border border-neutral-200 bg-neutral-50 rounded-2xl space-y-2">
      <h4 class="font-serif text-lg font-normal text-neutral-900">Ketentuan Layanan COD (Bayar di Tempat)</h4>
      <p class="text-xs text-neutral-600 leading-relaxed">
        Untuk pesanan COD, pastikan nomor WhatsApp yang Anda daftarkan aktif untuk konfirmasi kurir. Pembayaran tunai diserahkan kepada petugas kurir sebelum membuka paket sesuai SOP ekspedisi resmi di Indonesia.
      </p>
    </div>
  </div>

  <div class="p-6 sm:p-8 bg-neutral-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose">
    <div class="space-y-1.5 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-[#C29B4A]">Lacak Resi atau Kendala Kurir?</h3>
      <p class="text-xs text-neutral-400 font-light max-w-md">
        Nomor resi diinfokan otomatis via WhatsApp malam hari setelah pick-up kurir. Butuh bantuan pelacakan paket? Tim logistik kami siap membantu.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Halo%20Reven%20Leather,%20saya%20ingin%20bantuan%20lacak%20posisi%20paket%20pengiriman" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#C29B4A] hover:bg-[#d6ad55] text-neutral-900 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Hubungi CS Logistik WA</span>
    </a>
  </div>
</div>''',
        'bodyMarkdown': '''## Informasi & Standar Pengiriman

Setiap produk dikemas dengan proteksi berlapis dan diberangkatkan tepat waktu menggunakan kurir terpercaya agar tiba di tangan Anda dengan kondisi sempurna.

### Jadwal Pick-up & Cut-Off Time
Pesanan yang terkonfirmasi pembayarannya sebelum pukul **15.00 WIB** (Senin – Sabtu) akan diproses dan dikirimkan pada hari yang sama. Pesanan di atas jam 15.00 WIB atau pada hari Minggu/Libur Nasional diberangkatkan pada hari kerja berikutnya.

### Ekspedisi Rekanan Resmi
Kami bermitra resmi dengan **JNE Express**, **SiCepat Ekspres**, dan **J&T Express** yang menjangkau seluruh kecamatan di pelosok nusantara dengan opsi Reguler maupun Layanan Kilat.

### Estimasi Durasi Pengiriman dari Malang
- **Jawa Timur & Sekitarnya**: 1 – 2 Hari Kerja (Surabaya, Malang Raya, Sidoarjo, Kediri, Jember, Banyuwangi).
- **Jabodetabek & P. Jawa**: 2 – 3 Hari Kerja (Jakarta, Bogor, Depok, Tangerang, Bekasi, Bandung, Semarang, Yogya).
- **Luar Pulau Jawa & Indonesia Timur**: 3 – 6 Hari Kerja (Sumatera, Kalimantan, Sulawesi, Bali, NTB, NTT, Maluku, Papua).

### Standar Proteksi Kemasan Mewah
Setiap produk dibungkus dengan dustbag spunbond berpori, silica gel penyerap lembap, polymailer tahan air, dan kardus proteksi tebal berlabel Fragile demi menjaga bentuk fisik kulit tetap mulus saat transit.

### Ketentuan Layanan COD (Bayar di Tempat)
Untuk pesanan COD, pastikan nomor WhatsApp yang Anda daftarkan aktif untuk konfirmasi kurir. Pembayaran tunai diserahkan kepada petugas kurir sebelum membuka paket sesuai SOP ekspedisi resmi di Indonesia.

Butuh bantuan pengecekan resi atau pengiriman? Hubungi customer care logistik kami via WhatsApp di [+62 858-5228-9466](https://wa.me/6285852289466).'''
    }
]

def get_access_token():
    with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
        cfg = json.load(f)
    session = cfg['7e9cb568cfd431c538f36d1ad3f2b4f6::euzdfv-ur.myshopify.com']['sessionsByUserId']['104152989750']
    return session['accessToken']

def graphql_request(token, query, variables=None):
    payload = {'query': query}
    if variables:
        payload['variables'] = variables
    req = urllib.request.Request(
        'https://euzdfv-ur.myshopify.com/admin/api/2025-01/graphql.json',
        data=json.dumps(payload).encode('utf-8'),
        headers={
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': token
        }
    )
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode('utf-8'))

def create_pages_and_sync_seo():
    token = get_access_token()
    print("--- Creating New Pages on Shopify Admin & Syncing SEO Meta ---")

    metafields_all = []

    for p in NEW_PAGES_CONFIG:
        title = p['title']
        handle = p['handle']
        seo_title = p['seoTitle']
        seo_desc = p['seoDesc']
        body_html = p['bodyHtml']
        body_md = p['bodyMarkdown']

        # 1. Check if page already exists
        check_q = f"""
        {{
          pageByHandle(handle: "{handle}") {{
            id
            title
            handle
          }}
        }}
        """
        check_res = graphql_request(token, check_q)
        existing = check_res.get('data', {}).get('pageByHandle')

        if existing:
            page_id = existing['id']
            print(f"[EXISTS] Page {title} ({handle}) already exists: {page_id}")
            # Update body and title
            encoded_title = json.dumps(title)
            encoded_body = json.dumps(body_html)
            page_mut = f"""
            mutation {{
              pageUpdate(id: "{page_id}", page: {{
                title: {encoded_title},
                body: {encoded_body}
              }}) {{
                page {{ id title handle }}
                userErrors {{ field message }}
              }}
            }}
            """
            res_u = graphql_request(token, page_mut)
            print(f"  ✔ Updated existing page: {handle}")
        else:
            # Create Page
            create_mut = """
            mutation PageCreate($page: PageCreateInput!) {
              pageCreate(page: $page) {
                page {
                  id
                  title
                  handle
                }
                userErrors {
                  field
                  message
                }
              }
            }
            """
            create_vars = {
                "page": {
                    "title": title,
                    "handle": handle,
                    "body": body_html,
                    "isPublished": True
                }
            }
            res_c = graphql_request(token, create_mut, create_vars)
            errs = res_c.get('data', {}).get('pageCreate', {}).get('userErrors', [])
            if errs:
                print(f"  ✖ PageCreate Error on {title}: {errs}")
                continue
            created_node = res_c.get('data', {}).get('pageCreate', {}).get('page', {})
            page_id = created_node.get('id')
            print(f"  ✔ PageCreate OK: {title} ({handle}) -> {page_id}")

        # 2. Update local Markdown file
        md_file = CONTENT_PAGES_DIR / f"{handle}.md"
        md_content = f"""---
id: "{page_id}"
title: "{title}"
handle: "{handle}"
seo:
  title: "{seo_title}"
  description: "{seo_desc}"
---

{body_md}
"""
        md_file.write_text(md_content, encoding='utf-8')
        print(f"  [MARKDOWN] Written to {md_file.relative_to(BASE_DIR)}")

        # 3. Add to Metafield batch
        metafields_all.append({
            "ownerId": page_id,
            "namespace": "global",
            "key": "title_tag",
            "type": "single_line_text_field",
            "value": seo_title
        })
        metafields_all.append({
            "ownerId": page_id,
            "namespace": "global",
            "key": "description_tag",
            "type": "single_line_text_field",
            "value": seo_desc
        })
        time.sleep(0.15)

    # 4. Batch MetafieldsSet
    if metafields_all:
        meta_mut = """
        mutation MetafieldsSet($metafields: [MetafieldsSetInput!]!) {
          metafieldsSet(metafields: $metafields) {
            metafields {
              id
              key
              type
            }
            userErrors {
              field
              message
            }
          }
        }
        """
        res_m = graphql_request(token, meta_mut, {"metafields": metafields_all})
        m_errs = res_m.get('data', {}).get('metafieldsSet', {}).get('userErrors', [])
        if m_errs:
            print(f"  ✖ MetafieldsSet Error: {m_errs}")
        else:
            print(f"  ✔ MetafieldsSet OK: {len(res_m['data']['metafieldsSet']['metafields'])} metafields synced!")

if __name__ == '__main__':
    create_pages_and_sync_seo()
