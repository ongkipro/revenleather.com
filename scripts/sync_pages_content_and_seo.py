import json
import time
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')
CONTENT_PAGES_DIR = BASE_DIR / 'content' / 'pages'
CONTENT_PAGES_DIR.mkdir(parents=True, exist_ok=True)

PAGES_CONFIG = [
    {
        'id': 'gid://shopify/Page/126298751030',
        'title': 'Tentang Kami',
        'handle': 'tentang-kami',
        'seoTitle': 'Tentang Kami Profil Pengrajin Kulit Asli - Reven Leather',
        'seoDesc': 'Mengenal profil dan dedikasi Reven Leather asal Bululawang Malang dalam menghadirkan produk 100% kulit sapi asli berkarakter tangguh bergaransi 1 tahun.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Filosofi &amp; Dedikasi</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Karakter Sejati dari Bululawang</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Di tengah maraknya produk kulit sintetis yang lekas rusak dan mencemari lingkungan, Reven Leather lahir dengan sebuah keyakinan: pria berkarakter layak memiliki instrumen harian yang jujur pada materialnya, kokoh, dan bertambah menawan seiring berjalannya waktu.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">01</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">100% Kulit Sapi Asli</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Menolak kompromi bahan imitasi (PU/PVC). Kami murni menggunakan lembaran kulit sapi asli grade premium tipe Crazy Horse, Pull-Up, dan Nappa pilihan Nusantara.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">02</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Perajin Kebanggaan Desa</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Dikerjakan oleh tangan-tangan terampil perajin lokal di Bululawang dan Dampit, Malang Raya, yang kini mandiri dan berdaya di kampung halaman sendiri.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">03</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Evolusi Patina Alami</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Mengusung prinsip <em>"More Than Leather, It's Character"</em>. Produk menyerap minyak alami pemakainya, membentuk lapisan kilau patina antik yang unik.
      </p>
    </div>
  </div>

  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-neutral-900 text-white rounded-2xl text-center not-prose my-10">
    <div class="p-3 border-r border-neutral-800 last:border-0">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">2014</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Awal Dedikasi</div>
    </div>
    <div class="p-3 border-r border-neutral-800 last:border-0">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">100%</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Kulit Sapi Asli</div>
    </div>
    <div class="p-3 border-r border-neutral-800 last:border-0">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">1 Tahun</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Garansi Resmi</div>
    </div>
    <div class="p-3">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">6 Negara</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Pasar Ekspor</div>
    </div>
  </div>

  <div class="space-y-4">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Standar Mutu Tanpa Kompromi</h3>
    <p class="text-neutral-700 leading-relaxed">
      Bagi kami, setiap tas, clutch, dan dompet pria adalah instrumen mobilitas harian. Ketahanan struktural menjadi prioritas: benang nilon berpilin lapis lilin anti-putus, ritsleting paduan logam kuningan anti-karat, serta tepian kulit yang dihaluskan secara manual menggunakan malam lebah alami (<em>beeswax</em>).
    </p>
    <p class="text-neutral-700 leading-relaxed">
      Kini bernaung di bawah <strong>CV Reven Kreatif Industri</strong>, kami terus berinovasi membuka lapangan kerja produktif dan membuktikan bahwa kerajinan kulit asli karya anak bangsa berdaya saing tinggi di pasar global.
    </p>
  </div>
</div>''',
        'bodyMarkdown': '''# Tentang Kami

Di tengah maraknya produk kulit sintetis yang lekas rusak dan mencemari lingkungan, **Reven Leather** lahir dengan sebuah keyakinan: pria berkarakter layak memiliki instrumen harian yang jujur pada materialnya, kokoh, dan bertambah menawan seiring berjalannya waktu.

Bernaung di bawah **CV Reven Kreatif Industri** di Bululawang, Kabupaten Malang, Jawa Timur, kami mendedikasikan seluruh karya kami untuk mengolah 100% lembaran kulit sapi asli pilihan Nusantara.

---

### Tiga Pilar Nilai Brand

1. **100% Kulit Sapi Asli**: Kami menolak kompromi bahan imitasi (PU/PVC). Murni lembaran kulit sapi asli pilihan grade premium: Crazy Horse, Pull-Up, dan Nappa.
2. **Perajin Kebanggaan Desa**: Setiap karya dijahit presisi oleh perajin lokal di Bululawang dan Dampit, Malang Raya, yang kini mandiri dan berdaya di kampung halaman.
3. **Evolusi Patina Alami**: Mengusung prinsip *"More Than Leather, It's Character"*. Kulit menyerap minyak alami tangan Anda dan membentuk patina antik unik.

---

### Statistik Dedikasi
- **2014**: Awal perjalanan dari bilik warnet Bululawang
- **100%**: Kulit sapi asli alami pilihan grade premium
- **1 Tahun**: Perlindungan kartu garansi pemakaian resmi
- **6 Negara**: Jangkauan ekspor ke pasar ASEAN dan Asia Timur

---

### Standar Mutu Tanpa Kompromi
Ketahanan struktural menjadi prioritas: benang nilon berpilin lapis lilin anti-putus, ritsleting paduan logam kuningan anti-karat standar ekspor, serta tepian potongan kulit yang dihaluskan secara manual menggunakan lilin lebah murni (*beeswax*).'''
    },
    {
        'id': 'gid://shopify/Page/126298783798',
        'title': 'Kisah Kami',
        'handle': 'kisah-kami',
        'seoTitle': 'Kisah Kami Perjalanan Brand Reven Leather - Reven Leather',
        'seoDesc': 'Perjalanan otentik Reven Leather sejak 2014 dari bilik warnet di Malang hingga sukses memberdayakan puluhan perajin desa dan ekspor ke mancanegara.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Our Story</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Dari Bilik Warnet Menuju Karya Nusantara</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Kisah tentang keberanian anak muda desa menjembatani keahlian tangan perajin tradisional dengan dunia digital.
    </p>
  </div>

  <div class="border-l-4 border-[#C29B4A] pl-6 py-2 my-8 not-prose bg-neutral-50 rounded-r-xl">
    <p class="font-serif text-lg md:text-xl text-neutral-900 italic leading-relaxed">
      "Kami tidak memulai dengan pabrik megah. Kami memulai dengan sepeda motor tua yang mengangkut paket satu per satu ke agen ekspedisi di malam hari, dengan janji pada para perajin desa bahwa karya mereka berharga dan dicari orang."
    </p>
    <div class="mt-3 text-xs uppercase tracking-wider text-neutral-500 font-medium">
      — Galih Tri Pamungkas, Pendiri Reven Leather
    </div>
  </div>

  <div class="space-y-6 not-prose my-10">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Tonggak Perjalanan Kami</h3>
    <div class="space-y-4">
      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">2014</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Ikhtiar dari Gang Bululawang</h4>
          <p class="text-sm text-neutral-600">Melihat banyak perajin kulit kehilangan pesanan dan merantau, Galih (mahasiswa usia 20 tahun) dan Fajar Teguh meminjam contoh dompet, memotretnya di teras rumah beralas kayu, dan menyewa bilik warnet malam hari untuk promosi online.</p>
        </div>
      </div>

      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">2016</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Kemitraan Perajin Mandiri</h4>
          <p class="text-sm text-neutral-600">Pesanan meningkat pesat. Perajin yang sebelumnya merantau mulai ditarik pulang untuk memproduksi dompet dan tas kulit secara rutin dengan sistem upah yang adil dan bermartabat.</p>
        </div>
      </div>

      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">2019</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Lahirnya CV Reven Kreatif Industri</h4>
          <p class="text-sm text-neutral-600">Meresmikan badan hukum perusahaan, mendirikan workshop mandiri seluas ratusan meter di Karangrejo Bululawang, serta membagi fokus lini produk: Reven Leather (pria) dan Alona Leather (wanita).</p>
        </div>
      </div>

      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">Kini</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Menembus Pasar Internasional</h4>
          <p class="text-sm text-neutral-600">Reven Leather telah melayani ratusan ribu pelanggan di Indonesia dan rutin mengekspor karya kulit sapi asli ke Malaysia, Singapura, Thailand, Brunei Darussalam, hingga China.</p>
        </div>
      </div>
    </div>
  </div>
</div>''',
        'bodyMarkdown': '''# Kisah Kami

### Sebuah Ikhtiar dari Bululawang

Tahun 2014, di sebuah sudut gang di Bululawang, Kabupaten Malang, **Galih Tri Pamungkas** (usia 20 tahun) bersama sepupunya **Fajar Teguh Pribadi** mengamati kenyataan pahit: banyak perajin kulit tradisional di kampung mereka kehilangan pesanan dan terpaksa merantau ke luar pulau demi menafkahi keluarga.

Tanpa modal uang tunai, mereka memulai dari hal paling mendasar: meminjam contoh dompet kulit dari perajin, memotretnya di teras rumah beralas kayu dengan kamera ponsel seadanya, lalu menyewa bilik warnet malam hari untuk mengunggahnya ke forum digital dan marketplace.

> *"Kami tidak memulai dengan pabrik megah. Kami memulai dengan sepeda motor tua yang mengangkut paket satu per satu ke agen ekspedisi di malam hari, dengan janji pada perajin bahwa karya mereka berharga dan dicari orang."*  
> — **Galih Tri Pamungkas**, Pendiri Reven Leather

---

### Tonggak Perjalanan Reven Leather
- **2014**: Modal tekad dan kamera ponsel di bilik warnet Bululawang.
- **2016**: Mulai memulangkan para perajin perantau untuk kembali berkarya di desa.
- **April 2019**: Meresmikan badan hukum **CV Reven Kreatif Industri** dan mendirikan workshop mandiri di Desa Karangrejo, Bululawang.
- **Kini**: Memberdayakan puluhan perajin lokal di Bululawang & Dampit serta melayani pengiriman ekspor ke Malaysia, Singapura, Thailand, Brunei, dan China.'''
    },
    {
        'id': 'gid://shopify/Page/126298816566',
        'title': 'Material & Craftsmanship',
        'handle': 'keahlian-dan-material',
        'seoTitle': 'Material & Craftsmanship Kulit Sapi Asli - Reven Leather',
        'seoDesc': 'Kenali karakter material kulit Crazy Horse, Pull-Up, dan Nappa pilihan Reven Leather dengan presisi jahitan nilon dan aksen logam solid anti karat.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Craftsmanship</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Mengapa 100% Kulit Sapi Asli?</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Kulit sapi asli adalah material organik yang bernyawa. Setiap lembarannya memiliki sejarah pori-pori alami dan kepadatan serat yang tidak akan pernah tertandingi oleh bahan sintetis.
    </p>
  </div>

  <div class="space-y-6 not-prose my-10">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">3 Tipe Karakter Kulit Utama Reven</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
        <div class="text-[#8F4820] font-serif font-bold text-lg">01. Crazy Horse Leather</div>
        <div class="text-xs font-semibold uppercase tracking-wider text-[#C29B4A]">Vintage &amp; Berkarakter</div>
        <p class="text-sm text-neutral-600 leading-relaxed">
          Diresapi lilin mikro alami (*micro-wax*) melalui penyamakan termal. Menghasilkan efek goresan vintage dramatis yang dapat memudar hanya dengan usapan jari, serta membentuk patina antik yang memukau.
        </p>
      </div>

      <div class="p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
        <div class="text-[#8F4820] font-serif font-bold text-lg">02. Pull-Up Leather</div>
        <div class="text-xs font-semibold uppercase tracking-wider text-[#C29B4A]">Lentur &amp; Berdimensi</div>
        <p class="text-sm text-neutral-600 leading-relaxed">
          Diolah dengan kombinasi minyak alami khusus sehingga menghasilkan tekstur yang sangat lentur (*supple*). Saat ditekuk atau diregangkan, kilau warnanya merekah cerah dengan kedalaman visual elegan.
        </p>
      </div>

      <div class="p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
        <div class="text-[#8F4820] font-serif font-bold text-lg">03. Nappa &amp; Milled Leather</div>
        <div class="text-xs font-semibold uppercase tracking-wider text-[#C29B4A]">Halus &amp; Formal</div>
        <p class="text-sm text-neutral-600 leading-relaxed">
          Diproses melalui drum penyamakan berputar untuk menonjolkan tekstur butiran (*grain*) alami kulit tanpa lapisan kimia buatan. Pilihan sempurna untuk tas kerja eksekutif dan clutch pria berwibawa.
        </p>
      </div>
    </div>
  </div>

  <div class="bg-neutral-900 text-white p-8 rounded-2xl not-prose my-10 space-y-6">
    <h3 class="font-serif text-2xl text-[#C29B4A] font-normal">Ketelitian Pengerjaan Manual</h3>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
      <div class="space-y-2">
        <h4 class="font-semibold text-white">Benang Nilon Tugas Berat</h4>
        <p class="text-neutral-400 leading-relaxed">Benang nilon berpilin lapis lilin anti-putus yang dirancang tahan terhadap tarikan ekstrim dan cuaca lembap tropis.</p>
      </div>
      <div class="space-y-2">
        <h4 class="font-semibold text-white">Hardware Logam Kuningan</h4>
        <p class="text-neutral-400 leading-relaxed">Ritsleting YKK original dan kait logam paduan solid anti-karat standar ekspor yang halus digunakan bertahun-tahun.</p>
      </div>
      <div class="space-y-2">
        <h4 class="font-semibold text-white">Hand-Burnished Edges</h4>
        <p class="text-neutral-400 leading-relaxed">Tepian potongan kulit dihaluskan bertahap dengan amplas halus dan lilin lebah murni alami (*beeswax*) secara manual.</p>
      </div>
    </div>
  </div>
</div>''',
        'bodyMarkdown': '''# Material & Craftsmanship

Kulit sapi asli adalah material organik yang bernyawa. Setiap lembarannya memiliki sejarah—kerutan alami, pori-pori bernapas, dan kepadatan serat yang tidak akan pernah bisa ditiru oleh pabrik plastik sintetis manapun.

---

### Tiga Karakter Kulit Utama Reven

#### 1. Crazy Horse Leather (Ikonik & Vintage)
Diresapi lapisan lilin alami (*micro-wax*) melalui proses penyamakan panas. Menghasilkan efek goresan vintage dramatis (*pull-up scratch*). Goresan ini memudar cukup dengan usapan jari, dan seiring pemakaian membentuk lapisan kilau *patina* antik.

#### 2. Pull-Up Leather (Lentur & Kaya Dimensi)
Diolah dengan minyak alami khusus sehingga menghasilkan tekstur yang luar biasa lentur (*supple*) dan lembut di tangan. Ketika ditekuk, warnanya berpendar lebih cerah sebelum kembali ke rona asli.

#### 3. Nappa & Milled Leather (Halus & Formal)
Diproses melalui drum penyamakan berputar untuk menonjolkan tekstur butiran (*grain*) alami kulit tanpa polesan kimia berlebih. Pilihan ideal untuk tas kerja eksekutif dan clutch formal.

---

### Presisi Pengerjaan Tangan
- **Benang Nilon Tugas Berat**: Benang nilon berpilin lapis lilin anti-putus tahan kelembapan tropis.
- **Logam Anti-Karat**: Ritsleting YKK original dan hardware paduan solid bersepuh antik.
- **Hand-Burnished Edges**: Tepian kulit dihaluskan bertahap dengan amplas dan lilin lebah murni (*beeswax*).'''
    },
    {
        'id': 'gid://shopify/Page/126280728630',
        'title': 'Hubungi Kami',
        'handle': 'hubungi-kami',
        'seoTitle': 'Hubungi Kami Workshop & Layanan Pelanggan - Reven Leather',
        'seoDesc': 'Hubungi tim layanan pelanggan dan workshop Reven Leather di Bululawang Malang. Layanan konsultasi produk kulit asli, garansi resmi, dan pesanan custom B2B.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Customer Care &amp; Workshop</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Kami Siap Melayani Anda</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Ada pertanyaan seputar produk, perawatan kulit asli, klaim garansi, atau pemesanan kustom berlogo perusahaan? Tim resmi kami siap membantu.
    </p>
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose my-8">
    <a href="https://wa.me/6281233445636" target="_blank" rel="noopener noreferrer" class="p-5 bg-white border border-neutral-200 rounded-xl hover:border-[#C29B4A] hover:shadow-md transition-all group block">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#8F4820]">Konsultasi Produk 1</span>
        <span class="text-xs text-emerald-600 font-medium">WhatsApp Online &rarr;</span>
      </div>
      <div class="font-mono text-base text-neutral-900 font-bold group-hover:text-[#8F4820]">+62 812-3344-5636</div>
      <p class="text-xs text-neutral-500 mt-1">Konsultasi model tas, clutch, dompet, dan ketersediaan stok.</p>
    </a>

    <a href="https://wa.me/6281360020852" target="_blank" rel="noopener noreferrer" class="p-5 bg-white border border-neutral-200 rounded-xl hover:border-[#C29B4A] hover:shadow-md transition-all group block">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#8F4820]">Konsultasi Produk 2</span>
        <span class="text-xs text-emerald-600 font-medium">WhatsApp Online &rarr;</span>
      </div>
      <div class="font-mono text-base text-neutral-900 font-bold group-hover:text-[#8F4820]">+62 813-6002-0852</div>
      <p class="text-xs text-neutral-500 mt-1">Layanan informasi spesifikasi detail dan panduan ukuran.</p>
    </a>

    <a href="https://wa.me/6288295894822" target="_blank" rel="noopener noreferrer" class="p-5 bg-white border border-neutral-200 rounded-xl hover:border-[#C29B4A] hover:shadow-md transition-all group block">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#8F4820]">Custom &amp; Korporat B2B</span>
        <span class="text-xs text-emerald-600 font-medium">WhatsApp Online &rarr;</span>
      </div>
      <div class="font-mono text-base text-neutral-900 font-bold group-hover:text-[#8F4820]">+62 882-9589-4822</div>
      <p class="text-xs text-neutral-500 mt-1">Pemesanan souvenir kulit berlogo instansi/perusahaan &amp; grafir laser.</p>
    </a>

    <a href="https://wa.me/6285852289466" target="_blank" rel="noopener noreferrer" class="p-5 bg-white border border-neutral-200 rounded-xl hover:border-[#C29B4A] hover:shadow-md transition-all group block">
      <div class="flex items-center justify-between mb-2">
        <span class="text-xs font-semibold uppercase tracking-wider text-[#8F4820]">Layanan Garansi</span>
        <span class="text-xs text-emerald-600 font-medium">WhatsApp Online &rarr;</span>
      </div>
      <div class="font-mono text-base text-neutral-900 font-bold group-hover:text-[#8F4820]">+62 858-5228-9466</div>
      <p class="text-xs text-neutral-500 mt-1">Klaim garansi servis 1 tahun, kendala pengiriman, &amp; penggantian unit.</p>
    </a>
  </div>

  <div class="bg-neutral-50 p-6 md:p-8 rounded-2xl border border-neutral-200 not-prose space-y-4">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Alamat Kantor &amp; Workshop Resmi</h3>
    
    <div class="space-y-2 text-sm text-neutral-700">
      <p class="font-semibold text-neutral-900">CV Reven Kreatif Industri</p>
      <p class="leading-relaxed">
        Jl. Pahlawan I No. 90, Dusun Krajan RT 04 / RW 02, Desa Karangrejo, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171, Indonesia.
      </p>
      <p class="pt-2"><strong>Jam Operasional:</strong><br>Senin – Sabtu: 08.00 – 17.00 WIB (Minggu &amp; Libur Nasional Tutup)</p>
      <p><strong>Email Korespondensi:</strong><br><a href="mailto:revenleather@gmail.com" class="text-[#8F4820] underline">revenleather@gmail.com</a> | <a href="mailto:csreven106@gmail.com" class="text-[#8F4820] underline">csreven106@gmail.com</a></p>
    </div>

    <div class="pt-2">
      <a href="https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang" target="_blank" rel="noopener noreferrer" class="inline-block px-5 py-2.5 bg-neutral-900 text-white rounded-lg text-xs font-medium hover:bg-neutral-800 transition-colors">
        Buka di Google Maps &rarr;
      </a>
    </div>
  </div>
</div>''',
        'bodyMarkdown': '''# Hubungi Kami

Ada pertanyaan seputar produk, perawatan bahan kulit, klaim garansi, atau pemesanan kustom berlogo perusahaan? Tim resmi kami siap melayani Anda.

---

### Saluran WhatsApp Customer Care
- **Konsultasi Produk 1**: [+62 812-3344-5636](https://wa.me/6281233445636) (Model tas, clutch, dompet & stok)
- **Konsultasi Produk 2**: [+62 813-6002-0852](https://wa.me/6281360020852) (Spesifikasi detail & ukuran)
- **Pemesanan Custom / B2B**: [+62 882-9589-4822](https://wa.me/6288295894822) (Souvenir korporat & grafir laser)
- **Layanan Garansi & Servis**: [+62 858-5228-9466](https://wa.me/6285852289466) (Klaim servis 1 tahun & pengiriman)

---

### Alamat Kantor & Workshop Resmi
**CV Reven Kreatif Industri**  
Jl. Pahlawan I No. 90, Dusun Krajan RT 04 / RW 02, Desa Karangrejo, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171, Indonesia.

- **Jam Operasional**: Senin – Sabtu: 08.00 – 17.00 WIB
- **Email**: [revenleather@gmail.com](mailto:revenleather@gmail.com) | [csreven106@gmail.com](mailto:csreven106@gmail.com)
- **Google Maps**: [Buka Lokasi Workshop](https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang)'''
    },
    {
        'id': 'gid://shopify/Page/126298849334',
        'title': 'Garansi Resmi',
        'handle': 'garansi-resmi',
        'seoTitle': 'Ketentuan Garansi Resmi 1 Tahun Produk - Reven Leather',
        'seoDesc': 'Jaminan perlindungan resmi 1 tahun untuk seluruh produk Reven Leather: garansi keaslian 100% kulit sapi alami, perbaikan jahitan, dan resleting gratis.',
        'bodyHtml': '''<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Official Warranty</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Jaminan Ketenangan Berbelanja</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Kepercayaan Anda adalah amanah kami. Setiap produk yang diproduksi di workshop kami di Bululawang dilindungi komitmen purna jual yang nyata.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-white rounded-xl shadow-xs">
      <div class="text-[#8F4820] font-serif font-bold text-lg mb-1">1. Garansi Keaslian 10x Lipat</div>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Jika terbukti produk kami menggunakan bahan sintetis atau bukan kulit sapi asli, kami mengembalikan uang Anda 10 kali lipat tanpa kompromi.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-white rounded-xl shadow-xs">
      <div class="text-[#8F4820] font-serif font-bold text-lg mb-1">2. Kartu Garansi Fisik 1 Tahun</div>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Perbaikan gratis untuk kerusakan resleting macet/rusak, jahitan putus/lepas, dan sambungan hardware logam selama 12 bulan penuh sejak pembelian.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-white rounded-xl shadow-xs">
      <div class="text-[#8F4820] font-serif font-bold text-lg mb-1">3. Cacat Pabrik Langsung Ganti Baru</div>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Bila paket Anda tiba dalam kondisi cacat produksi, kami segera kirimkan unit baru pengganti secara cuma-cuma tanpa biaya pengiriman tambahan.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-white rounded-xl shadow-xs">
      <div class="text-[#8F4820] font-serif font-bold text-lg mb-1">4. 100% Asuransi Pengiriman Aman</div>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Jaminan penggantian penuh atau kirim ulang produk jika pesanan Anda mengalami kendala hilang dalam proses pengiriman pihak ekspedisi.
      </p>
    </div>
  </div>

  <div class="bg-neutral-50 p-6 md:p-8 rounded-2xl border border-neutral-200 not-prose space-y-4">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">4 Langkah Mudah Klaim Garansi</h3>
    <ol class="list-decimal pl-5 space-y-2 text-sm text-neutral-700">
      <li><strong>Hubungi WhatsApp Layanan Garansi</strong> di nomor resmi <a href="https://wa.me/6285852289466" class="text-[#8F4820] underline font-semibold">+62 858-5228-9466</a>.</li>
      <li><strong>Sertakan Foto/Video Kerusakan</strong> beserta foto Kartu Garansi fisik atau invoice pembelian Anda.</li>
      <li><strong>Kirimkan Unit ke Workshop Kami</strong> di Bululawang, Malang untuk dilakukan penanganan teknis oleh tim artisan.</li>
      <li><strong>Unit Diperbaiki &amp; Dikirim Kembali</strong> ke alamat Anda dalam kondisi prima.</li>
    </ol>
  </div>
</div>''',
        'bodyMarkdown': '''# Garansi Resmi

Kepercayaan Anda adalah amanah kami. Setiap produk yang diproduksi di workshop kami di Bululawang dilindungi komitmen purna jual yang nyata:

---

### 4 Jaminan Utama
1. **Garansi Keaslian 10x Lipat**: Jika terbukti produk kami menggunakan bahan sintetis atau bukan kulit sapi asli, kami mengembalikan uang Anda 10x lipat.
2. **Kartu Garansi Fisik 1 Tahun**: Perbaikan gratis atas kerusakan resleting, jahitan terlepas, dan kaitan logam selama 12 bulan penuh.
3. **Cacat Pabrik Langsung Ganti Baru**: Bila paket tiba dalam kondisi cacat produksi, langsung kami kirimkan unit pengganti baru tanpa biaya tambahan.
4. **100% Asuransi Pengiriman**: Jaminan penggantian penuh jika pesanan Anda hilang selama proses pengiriman kurir.

---

### 4 Langkah Mudah Klaim Garansi
1. Hubungi WhatsApp Layanan Garansi di [+62 858-5228-9466](https://wa.me/6285852289466).
2. Sertakan foto/video kendala produk serta foto Kartu Garansi resmi Anda.
3. Kirimkan produk ke Workshop Resmi kami di Bululawang, Malang.
4. Tim artisan kami memperbaiki produk dan mengirimkannya kembali ke alamat Anda.'''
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

def sync_pages_without_images():
    token = get_access_token()
    print("--- Updating Pages Without Images (Shopify Live & Markdown) ---")

    metafields_all = []

    for p in PAGES_CONFIG:
        page_id = p['id']
        title = p['title']
        handle = p['handle']
        seo_title = p['seoTitle']
        seo_desc = p['seoDesc']
        body_html = p['bodyHtml']
        body_md = p['bodyMarkdown']

        # 1. Update Markdown file without featured_image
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
        print(f"[MARKDOWN] Updated {md_file.relative_to(BASE_DIR)}")

        # 2. Update Shopify Page bodyHtml (Clean without images)
        encoded_title = json.dumps(title)
        encoded_body = json.dumps(body_html)
        encoded_handle = json.dumps(handle)

        page_mut = f"""
        mutation {{
          pageUpdate(id: "{page_id}", page: {{
            title: {encoded_title},
            handle: {encoded_handle},
            body: {encoded_body}
          }}) {{
            page {{
              id
              title
              handle
            }}
            userErrors {{
              field
              message
            }}
          }}
        }}
        """
        res = graphql_request(token, page_mut)
        errs = res.get('data', {}).get('pageUpdate', {}).get('userErrors', [])
        if errs:
            print(f"  ✖ PageUpdate Error on {title}: {errs}")
        else:
            print(f"  ✔ PageUpdate OK: {title} ({handle}) - Body cleaned without images")

        # 3. Add to metafields batch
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
        time.sleep(0.12)

    # 4. Set metafields ensuring single_line_text_field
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
    sync_pages_without_images()
