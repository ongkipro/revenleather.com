import json
import re
import time
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')
CONTENT_ARTICLES_DIR = BASE_DIR / 'content' / 'articles'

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

# Enriched bodies designed to hit 330 - 450 words
ENRICHED_ARTICLES = {
    "mengenal-patina-kulit-sapi-asli": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Di era modern di mana barang konsumsi diproduksi massal dan cepat usang (*fast fashion*), produk kulit sapi asli berdiri kokoh sebagai karya abadi yang memikat. Bukannya kehilangan pesona saat menua, material kulit berkualitas tinggi justru mengalami transformasi visual alami luar biasa yang disebut <strong>Patina</strong>—sebuah tanda kehormatan yang mencatat riwayat perjalanan dan kepribadian pemiliknya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Apa Sebenarnya Patina Itu?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Secara ilmiah, patina adalah lapisan kilau lembut nan hangat yang berkembang secara bertahap pada permukaan kulit sapi asli, disertai penggelapan nada warna (*deep rich tone*) dan pelunakan tekstur serat fisik. Fenomena ini hanya terjadi pada kulit yang disamak dengan bahan nabati (*vegetable-tanned*) atau kulit berlimpah minyak dan lilin alami seperti tipe Crazy Horse dan Pull-Up.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3 Faktor Alami Pemicu Terbentuknya Patina</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Proses patina bukanlah kerusakan material, melainkan interaksi organik yang sehat antara serat kolagen kulit dengan kebiasaan hidup Anda:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Minyak Alami Tubuh:</strong> Sentuhan telapak tangan Anda setiap hari secara kontinu menutrisi lapisan kulit, meratakan pigmen warna secara organik dan memberikan kilau sutra yang otentik.</li>
    <li><strong>Paparan Cahaya Matahari (Sinar UV):</strong> Bagaikan kulit manusia yang beradaptasi dengan iklim luar, pigmen nabati kulit sapi mengalami oksidasi alami yang memunculkan rona keemasan (*amber glow*).</li>
    <li><strong>Gesekan Mekanis Harian:</strong> Gesekan tas dengan saku celana atau permukaan meja kantor menghaluskan pori-pori mikroskopis sehingga memunculkan kilau alami (*natural luster*) tanpa bantuan semir kimiawi.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Mengapa Kulit Sintetis Tidak Bisa Berpatina?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bahan sintetis tiruan seperti PU atau PVC terbuat dari lembaran polimer plastik minyak bumi yang tidak bernapas. Ketika terpapar sinar matahari dan gesekan terus-menerus, ikatan kimia plastik akan rapuh dan retak (*peeling*), mengelupas, dan berakhir di tempat sampah dalam kurun 1–2 tahun. Sebaliknya, kulit sapi asli mencapai puncak keindahannya justru setelah 3 hingga 5 tahun Anda gunakan secara aktif.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose space-y-2">
    <h3 class="font-serif text-base font-semibold text-neutral-900">Filosofi Waktu Reven Leather:</h3>
    <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
      Membeli dompet atau tas kulit di Reven Leather bukan sekadar membeli wadah penyimpanan, melainkan mengadopsi sebuah instrumen personal yang akan bertambah karismatik mengikuti setiap pencapaian hidup Anda.
    </p>
  </div>
</div>""",

    "mengenal-kulit-full-grain-dan-top-grain": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Banyak pembeli awam beranggapan bahwa label bertuliskan <em>"Genuine Leather"</em> adalah jaminan mutu tertinggi pada produk kulit. Padahal dalam hierarki industri penyamakan kulit dunia, istilah tersebut sering kali merujuk pada lapisan kulit terbawah yang rapuh. Untuk memahami mengapa sebuah tas kulit sanggup bertahan puluhan tahun, kita perlu mengupas tuntas kasta kualitas kulit sapi dari Full Grain hingga Split Leather.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Full Grain Leather: Tahta Tertinggi &amp; Terkuat</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Full Grain adalah lapisan terluar lembaran kulit sapi yang berada tepat di bawah rambut hewan. Lapisan ini memiliki densitas serat kolagen paling rapat, paling alot, dan tidak pernah diamplas (*unbuffed*) atau dikikis sedikit pun oleh mesin pabrik.
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Seluruh karakteristik otentik seperti tanda lahir, pori-pori alami, dan sedikit guratan kerut dibiarkan utuh apa adanya. Karena struktur ikatan serat terluarnya tidak dirusak oleh bahan kimia abrasif, kulit Full Grain memiliki ketahanan fisik terbaik terhadap tarikan, tahan terhadap gesekan tajam, dan merupakan satu-satunya kasta kulit yang menghasilkan kilau patina paling menawan seiring berjalannya tahun.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Top Grain Leather: Kasta Kedua yang Elegan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Jika lembaran kulit memiliki terlalu banyak bekas goresan duri atau gigitan serangga liar, penyamak biasanya mengikis lapisan teratasnya dengan proses pengamplasan tipis. Setelah permukaan tampak rata dan mulus, kulit dilapisi lapisan cat finishing pelindung buatan untuk menciptakan tekstur yang seragam. Top Grain lebih lentur dan ringan, namun kehilangan sebagian daya tahan alami dan kemampuan penyerapan minyak untuk berpatina.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Genuine Leather &amp; Split Leather: Kasta Terbawah</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Lapisan sisa di bawah Top Grain dipisahkan menjadi *split leather*. Karena tidak memiliki lapisan epidermis luar yang padat, seratnya sangat rapuh dan mudah sobek. Untuk menjadikannya dompet atau tas murah, produsen menempelkan lapisan laminasi plastik poliuretan bermotif timbul. Inilah jenis kulit yang paling sering mengelupas dan hancur berdebu setelah 12 bulan pemakaian.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Di workshop <strong>Reven Leather</strong> Bululawang Malang, kami hanya memilih lembaran kulit sapi Full Grain dan Top Grain pilihan Nusantara. Komitmen kami adalah menghadirkan instrumen harian yang jujur pada materialnya tanpa kompromi bahan imitasi.
    </p>
  </div>
</div>""",

    "keunggulan-benang-nilon-pada-kerajinan-kulit": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Saat memilih tas atau dompet kulit asli, mata konsumen umumnya tertuju pada kelembutan bahan dan kemewahan warnanya. Namun bagi seorang artisan kriya sejati di Bululawang, ketahanan sebuah produk kulit sesungguhnya ditentukan oleh komponen yang tampak sepele namun sangat vital: yaitu <strong>benang jahit</strong> yang menyatukan setiap kepingan lembaran kulit tersebut.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Bahaya Benang Katun Konvensional di Iklim Tropis</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Banyak produsen tas menekan biaya produksi dengan menggunakan benang jahit katun atau poliester standar pakaian. Di iklim Indonesia yang hangat dan lembap, keringat asam dari telapak tangan serta embun udara akan meresap ke dalam pori benang katun. Lambat laun, bakteri dan mikroorganisme jamur membusukkan serat katun dari dalam. Akibatnya, tali tas atau sudut lipatan dompet bisa putus tiba-tiba dalam kurun waktu kurang dari 2 tahun, meskipun kulit sapinya masih sangat kokoh.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">4 Keunggulan Mutlak Benang Nilon Bonded</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Reven Leather menetapkan standar ketat dengan hanya menggunakan benang nilon sintetis berdensitas tinggi (*bonded nylon thread*):
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Kekuatan Tarik Luar Biasa (*High Tensile Strength*):</strong> Benang nilon memiliki modulus elastisitas yang sanggup menahan beban laptop seberat 5–7 kg pada ransel tanpa mengalami pemelaran atau putus mendadak.</li>
    <li><strong>Kebal Terhadap Air dan Jamur Tropis:</strong> Karena terbuat dari serat sintetis hidrofobik, benang nilon tidak menyerap cairan, sehingga 100% imun terhadap pembusukan jamur akibat keringat.</li>
    <li><strong>Ketahanan Abrasi Gesekan Tinggi:</strong> Lapisan resin pelindung (*bonded coating*) mengikat pilinan serat agar tidak berserabut meskipun bergesekan ribuan kali dengan bahan denim celana jeans Anda.</li>
    <li><strong>Kunci Simpul Terbakar Sempurna:</strong> Pada akhir jahitan tangan, ujung benang nilon dapat dicairkan dengan bara presisi untuk mengunci simpul secara monolitik dan permanen.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Dedikasi Jahitan Pengrajin Bululawang</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kekuatan benang nilon berkualitas tinggi ini kami padukan dengan ketelitian jarum para perajin lokal Bululawang Malang. Kami memastikan jarak antar tusukan jarum konsisten pada kerapatan 7–8 jahitan per inci, menghasilkan sambungan kriya yang kokoh, rapi, dan dilindungi garansi servis resmi 1 tahun.
  </p>
</div>""",

    "cara-menghilangkan-goresan-kulit-crazy-horse": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi pemilik tas, ransel, atau dompet berbahan <strong>Crazy Horse Leather</strong> pemula, melihat goresan putih akibat kuku atau gesekan anak kunci sering kali menimbulkan kecemasan. Padahal dalam filosofi kriya kulit dunia, kemampuan memunculkan dan memulihkan goresan adalah karakteristik paling magis dan dicari dari jenis kulit ini. Berikut adalah teknik praktis 30 detik untuk merawatnya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Mengapa Kulit Crazy Horse Mudah Tergores?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Nama Crazy Horse bukan berasal dari kulit kuda liar, melainkan tradisi pembuatan pelana kuda koboi di masa lalu yang membutuhkan kulit berkekuatan ekstrem. Kulit sapi Full Grain ini diresapi lilin alami khusus (*special wax*) bersuhu tinggi hingga ke inti serat.
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Saat permukaan kulit terkena gesekan mekanis, lapisan lilin alami tersebut akan terdorong ke samping secara mikroskopis, memperlihatkan warna dasar kulit yang lebih terang. Ini bukan kerusakan atau robekan serat, melainkan pergeseran partikel lilin alami pelindung permukaan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3 Langkah Sederhana Memulihkan Goresan</h2>
  <div class="space-y-4 not-prose">
    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="text-[#8F4820] font-mono font-bold text-sm">Metode 1: Kehangatan Telapak Tangan (20–30 Detik)</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Letakkan bantalan ibu jari atau telapak tangan hangat Anda tepat di atas area yang tergores. Berikan tekanan sedang dan gosok secara memutar berulang kali. Suhu panas alami tubuh manusia akan melelehkan kembali partikel lilin, menyebarkannya kembali secara merata dan menyamarkan goresan seketika.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="text-[#8F4820] font-mono font-bold text-sm">Metode 2: Kain Mikrofiber Bersih Kering</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Ambil lap mikrofiber kering tanpa cairan kimia apapun. Gosokkan kain dengan cepat searah serat kulit. Energi panas friksi yang dihasilkan kain akan meratakan kembali lapisan lilin dan menghasilkan kilau matte yang elegan.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="text-[#8F4820] font-mono font-bold text-sm">Metode 3: Olesan Tipis Leather Balm Berbahan Lilin Lebah</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Untuk goresan yang cukup dalam akibat benturan benda tajam, oleskan sedikit *leather balm* alami berbahan beeswax menggunakan spons lembut. Diamkan selama 10 menit agar lilin terserap ke pori, lalu seka residunya dengan lap katun bersih.
      </p>
    </div>
  </div>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Pantangan Keras pada Kulit Crazy Horse</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Dilarang keras menyemprotkan alkohol, disinfektan, minyak kayu putih, cairan aseton, atau sabun detergen pada kulit Crazy Horse. Senyawa pelarut tersebut akan mencabut lapisan lilin alami pelindungnya secara permanen dan meninggalkan noda belang yang merusak keindahan kulit.
  </p>
</div>""",

    "pertolongan-pertama-tas-kulit-terkena-air-hujan": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Tinggal dan beraktivitas di iklim tropis Indonesia berarti Anda harus siap berhadapan dengan cuaca yang tidak menentu. Hujan deras yang tiba-tiba turun saat Anda sedang mengendarai motor atau berjalan kaki di trotoar dapat membuat tas ransel atau tas selempang kulit basah kuyup. Jangan panik: jika ditangani dengan prosedur yang tepat, kulit sapi asli memiliki daya pulih alami yang luar biasa.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 1: Segera Keringkan dengan Tepukan Handuk Lembut</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Begitu Anda tiba di tempat teduh atau di rumah, segera ambil handuk katun atau kain mikrofiber kering yang bersih. Tepuk-tepuk permukaan tas secara lembut untuk menyerap genangan air hujan dari luar. <strong>Peringatan krusial:</strong> Jangan menggosok permukaan kulit yang basah dengan kasar. Pori-pori kulit yang sedang jenuh air sangat rentan mengalami pengikisan lapisan warna jika digosok berlebihan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 2: Kosongkan Muatan &amp; Masukkan Pengganjal Kertas</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Keluarkan laptop, dompet, dan barang bawaan dari dalam tas agar furing bagian dalam mendapatkan sirkulasi udara. Masukkan gumpalan kertas koran bekas atau kertas minyak bersih ke dalam ruang utama tas hingga padat. Gumpalan kertas ini berfungsi ganda: menyerap sisa kelembapan dari dalam serta mempertahankan siluet tas agar tidak menyusut atau melengkung saat mengering.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 3: Angin-Anginkan Alami (Hindari Hairdryer &amp; Matahari)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kesalahan fatal terbesar adalah berusaha mengeringkan tas dengan cepat menggunakan *hairdryer* panas atau menjemurnya di bawah terik matahari siang. Panas buatan yang ekstrem akan memaksa minyak alami kulit menguap seketika, menyebabkan serat kolagen menjadi kaku membatu, rapuh, dan retak pecah seribu (*cracking*).
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Cukup letakkan tas di ruangan dengan sirkulasi udara baik atau di depan hembusan angin kipas sejuk selama 12–24 jam hingga kering alami.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 4: Beri Nutrisi Ulang dengan Leather Conditioner</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Setelah tas benar-benar kering seutuhnya, raba permukaannya. Serat kulit biasanya terasa sedikit kaku karena kehilangan sebagian minyak alaminya terbawa air. Oleskan tipis-tipis *leather balm* alami berbahan dasar lilin lebah (*beeswax*) secara merata ke seluruh permukaan tas untuk memulihkan kelembutan dan kelenturan alaminya.
  </p>
</div>""",

    "cara-menyimpan-tas-kulit-agar-tidak-berjamur": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Kelembapan udara (*relative humidity*) di sebagian besar wilayah Indonesia berkisar antara 75% hingga 90%. Bagi produk berbahan kulit sapi asli alami, lingkungan udara yang lembap, hangat, dan tertutup rapat adalah tempat berkembang biak yang sangat ideal bagi spora jamur (*fungi*). Bercak jamur putih tidak hanya merusak nilai estetika tas, tetapi juga mengikis nutrisi alami kulit hingga rapuh. Berikut 4 langkah pencegahan efektif dari workshop kami.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Jangan Pernah Membungkus dengan Kantong Plastik Tertutup</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Banyak pemilik tas menyimpan koleksi berharga mereka di dalam kantong plastik kresek atau kantong mika transparan kedap udara dengan niat melindunginya dari debu. Ini adalah kekeliruan fatal. Kantong plastik akan menjebak sisa uap air di dalam ruang sempit, menciptakan efek rumah kaca buatan yang memicu spora jamur tumbuh lebat hanya dalam hitungan minggu.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Gunakan Dustbag Kain Bernapas (Breathable Fabric)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Selalu simpan tas atau clutch Anda di dalam kantong kain *dustbag* katun atau spunbond berpori bawaan resmi Reven Leather. Bahan kain berserat terbuka memungkinkan sirkulasi udara segar tetap menyentuh permukaan kulit sembari menyaring partikel debu kotoran agar tidak menumpuk di sela-sela jahitan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Sediakan Silica Gel Aktif dan Rutin Diganti</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Letakkan 1–2 sachet kecil *silica gel* di dalam kompartemen dalam tas serta di sudut rak lemari penyimpanan Anda. Silica gel berfungsi menyerap partikel kelembapan udara secara konstan. Pastikan Anda memeriksa dan mengganti sachet silica gel setiap 2–3 bulan sekali ketika butirannya sudah jenuh menyerap air.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">4. Lakukan Ritual 'Aerasi Ruang' Sebulan Sekali</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Jangan biarkan koleksi tas atau jaket kulit Anda tersimpan di lemari gelap selama berbulan-bulan tanpa disentuh. Keluarkan tas minimal satu kali dalam sebulan, lap permukaannya dengan kain kering bersih, lalu gantungkan di ruangan ber-AC atau ruangan berventilasi segar selama beberapa jam untuk menghilangkan bau apek dan kelembapan yang terperangkap.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Jika tas Anda terlanjur terkena jamur ringan, seka segera dengan lap katun yang dibasahi air hangat (peras hingga setengah kering), lalu aplikasikan leather balm anti-bakteri alami untuk mematikan sisa sporanya.
    </p>
  </div>
</div>""",

    "panduan-menggunakan-leather-balm-kondisioner-kulit": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Kulit sapi adalah material organik hewani alami yang tidak lagi mendapatkan suplai nutrisi biologis dari tubuh hewan setelah proses penyamakan selesai. Jika dipakai bertahun-tahun di iklim tropis tanpa perawatan, minyak alami di dalam serat kulit akan menguap secara perlahan, membuat permukaan kulit kusam, kaku, dan akhirnya pecah-pecah (*cracking*). Kunci keawetan produk kulit seumur hidup terletak pada pengaplikasian rutin <strong>Leather Balm</strong>.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Mengenal Komposisi Leather Balm yang Aman</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Tidak semua pelembap cocok untuk produk kulit. Hindari produk semir sepatu kimiawi berbau tajam atau pelembap tubuh (*body lotion*) manusia yang mengandung pewangi sintetis dan alkohol. Leather balm terbaik terbuat dari bahan alami berbasis lilin lebah murni (*pure beeswax*), minyak jojoba, atau lanolin alami. Bahan nabati ini mampu meresap ke pori-pori terdalam tanpa menyumbat sirkulasi udara kulit.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kapan Waktu yang Tepat Mengaplikasikannya?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Frekuensi pemberian pelembap sangat bergantung pada intensitas pemakaian Anda:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Tas &amp; Dompet Harian (*Daily Drivers*):</strong> Cukup aplikasikan satu kali setiap <strong>3 hingga 4 bulan</strong> untuk menjaga elastisitas serat dari gesekan konstan.</li>
    <li><strong>Koleksi yang Jarang Dipakai:</strong> Cukup aplikasikan satu kali setiap <strong>6 bulan</strong> sebelum disimpan di dalam lemari.</li>
    <li><strong>Setelah Insiden Basah Kehujanan:</strong> Segera setelah tas selesai dikeringkan secara alami untuk mengganti minyak alami yang luntur terbawa air.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Panduan 4 Langkah Aplikasi yang Benar</h2>
  <ol class="text-sm sm:text-base text-neutral-600 space-y-2 list-decimal pl-5">
    <li><strong>Bersihkan Permukaan:</strong> Bersihkan tas dari butiran debu menggunakan kuas bulu kuda halus atau lap mikrofiber kering.</li>
    <li><strong>Ambil Secukupnya:</strong> Ingat prinsip <em>"less is more"</em>. Ambil balm seukuran biji jagung menggunakan spons lembut atau kain katun bersih.</li>
    <li><strong>Oleskan Memutar:</strong> Ratakan balm secara melingkar tipis-tipis di seluruh permukaan kulit. Jangan menumpuk balm terlalu tebal di satu titik.</li>
    <li><strong>Diamkan dan Buffing:</strong> Diamkan selama 15–20 menit agar formula lilin lebah meresap sempurna, lalu seka sisa residu dengan kain katun bersih untuk memunculkan kilau satin yang mewah.</li>
  </ol>
</div>""",

    "tips-merawat-resleting-dan-aksesoris-logam-tas-kulit": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Kualitas sebuah tas kulit mewah tidak hanya diukur dari kelembutan dan ketebalan kulitnya saja, melainkan juga dari performa aksesoris kerasnya (*hardware*) seperti resleting, pengait tali (*swivel snap hook*), kancing magnetik, dan ring gesper. Aksesoris logam yang macet atau berkarat tentu akan merusak kenyamanan penggunaan harian Anda.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Solusi Resleting Logam yang Seret atau Macet</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Resleting berbahan logam kuningan (*solid brass*) atau nikel memiliki kekuatan beban jauh lebih unggul dibanding resleting plastik biasa. Namun, gesekan antar gigi logam memerlukan pelumasan kering secara berkala:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Gunakan Lilin Lebah (Beeswax) atau Batang Lilin Parafin:</strong> Gosokkan ujung batang lilin secara perlahan di sepanjang gigi resleting dari pangkal hingga ujung. Buka dan tutup resleting 3–5 kali secara perlahan hingga serpihan lilin melumasi sela-sela gigi. Resleting akan kembali meluncur mulus tanpa hambatan.</li>
    <li><strong>Gunakan Ujung Pensil Grafit (2B atau 4B):</strong> Karbon grafit pensil adalah pelumas kering alami yang sangat ampuh dan aman. Cukup goreskan ujung pensil pada gigi resleting yang seret.</li>
    <li><strong>Pantangan: Dilarang Menggunakan Minyak Goreng atau Oli Mesin:</strong> Minyak cair akan merembes ke pori-pori kulit di sekeliling resleting dan menimbulkan noda bercak minyak permanen yang merusak warna kulit tas Anda.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Membersihkan Oksidasi Kehijauan pada Logam Kuningan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Aksesoris berbahan kuningan padat (*solid brass*) secara alami akan bereaksi dengan kelembapan udara tropis dan memunculkan lapisan oksidasi kehijauan (*verdigris*). Gunakan kapas pentol (*cotton bud*) yang dibasahi sedikit krim pembersih logam khusus (*metal polish*). Gosokkan secara presisi pada kepala resleting atau ring pengait, lalu segera lap bersih dengan kain kering. Pastikan cairan pembersih logam tidak mengenai permukaan kulit tas Anda.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Seluruh resleting dan aksesoris logam pada produk <strong>Reven Leather</strong> dilindungi oleh Garansi Resmi 1 Tahun. Jika resleting mengalami kerusakan struktural atau pengait patah karena pemakaian normal, tim artisan kami siap memperbaikinya tanpa biaya.
    </p>
  </div>
</div>""",

    "panduan-memilih-clutch-kulit-pria-formal-dan-kasual": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi pria modern dengan mobilitas tinggi, membawa barang esensial seperti smartphone berlayar besar, dompet tebal, kunci mobil, earphone, charger, dan kartu akses dalam saku celana adalah kesalahan fatal dalam berbusana. Saku celana yang menggembung akan merusak siluet pakaian, membuat celana cepat melar, dan menurunkan wibawa penampilan. Di sinilah <strong>Clutch Kulit Pria</strong> (*handbag pria*) hadir sebagai solusi fungsional nan berkelas.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Pilih Dimensi yang Proporsional dengan Postur Tubuh</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Ukuran clutch pria yang ideal memiliki panjang berkisar antara 23 hingga 27 cm dan ketebalan 3 hingga 5 cm. Dimensi ini cukup lega untuk menampung tablet mini 8 inci atau smartphone tanpa membuat tas tampak menggembung tebal. Clutch yang terlalu besar akan terlihat seperti tas jinjing map dokumen, sedangkan clutch yang terlalu kecil justru akan tampak seperti dompet wanita.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Sesuaikan Karakter Kulit dengan Konteks Acara</h2>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Rapat Bisnis &amp; Acara Formal:</strong> Pilih kulit <strong>Nappa</strong> atau <strong>Pull-Up</strong> berwarna Hitam (*Classic Black*) atau Cokelat Gelap (*Dark Brown*). Permukaan pori halus dengan kilau satin lembut menyatu harmonis saat dipadukan dengan setelan jas kerja atau kemeja batik resmi.</li>
    <li><strong>Hangout Santai &amp; Akhir Pekan:</strong> Pilih kulit <strong>Crazy Horse</strong> berwarna Cokelat Muda (*Tan / Camel*). Guratan alami dan tekstur matte memberikan aura maskulin yang santai saat dipadukan dengan kaos polo, jaket bomber, dan celana chino.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Perhatikan Ergonomi Tali Genggam (Handstrap)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Pastikan clutch dilengkapi tali pergelangan tangan (*wristlet*) yang kokoh atau tali sabuk belakang (*rear handstrap*) tempat menyelipkan telapak tangan. Desain ini memberikan rasa aman optimal dari risiko terlepas atau penjambretan saat Anda beraktivitas di pusat perbelanjaan, bandara, atau restoran.
  </p>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Koleksi clutch pria Reven Leather dirancang dengan kompartemen internal bersekat rapi untuk memisahkan gadget dari kunci logam tajam, menjaga seluruh barang bawaan Anda tersimpan aman dan teratur.
  </p>
</div>""",

    "kelebihan-tas-selempang-kulit-pria-mobilitas-tinggi": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi kaum urban yang mengandalkan transportasi publik seperti MRT, KRL komuter, atau berkendara sepeda motor menembus kemacetan kota, mobilitas gesit dan kepraktisan adalah prioritas mutlak. Membawa tas ransel besar sering kali terasa terlalu berat dan menyulitkan saat berdesakan di dalam gerbong. Oleh karena itu, <strong>Tas Selempang (Sling Bag / Crossbody Bag) Kulit Sapi Asli</strong> menjadi pilihan instrumen harian paling ideal bagi pria aktif.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Akses Cepat dan Efisien dalam Satu Ayunan Bahu</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Keunggulan terbesar dari tas selempang adalah fleksibilitas posisinya yang dapat dengan mudah digeser dari punggung ke bagian dada hanya dalam satu gerakan tangan. Fitur ini sangat mempermudah Anda saat harus mengambil kartu uang elektronik, dompet, kunci kendaraan, atau paspor di gerbang tol dan bandara tanpa perlu melepas tas dari badan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Perlindungan Fisik Ekstra Terhadap Sayatan dan Benturan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berbeda dengan tas kain parasut atau kanvas tipis yang mudah sobek tersayat benda tajam di tempat umum, lembaran kulit sapi asli grade premium memiliki ketahanan serat kolagen hewani yang sangat liat dan alot. Kulit bertindak sebagai peredam benturan alami (*shock absorber*) untuk melindungi layar tablet, iPad, kacamata, dan smartphone berharga Anda dari risiko terbentur saat berdesakan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Peningkatan Kualitas Citra Penampilan Secara Instan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Memakai tas selempang berbahan kain sintetis sering kali memberikan kesan terlalu kasual atau santai seperti anak sekolah. Sebaliknya, tas selempang berbahan kulit sapi asli dengan aksen logam kuningan masif seketika meningkatkan wibawa penampilan Anda, menjadikannya pantas dan percaya diri dikenakan saat menghadiri pertemuan kerja informal di kafe hingga perjalanan dinas luar kota.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Seluruh tas selempang Reven Leather dirancang dengan tali bahu lebar ergonomis berlapis bantalan empuk, mendistribusikan beban secara merata agar pundak Anda bebas dari rasa pegal sepanjang hari.
    </p>
  </div>
</div>""",

    "memilih-antara-dompet-bifold-dan-card-holder": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Perkembangan pesat sistem pembayaran digital di Indonesia melalui QRIS, kartu debit nirsentuh (*contactless*), dan mobile banking telah merombak drastis isi saku pria modern. Kebiasaan membawa berlembar-lembar uang kertas tebal kini bergeser menuju kepraktisan kartu chip. Namun pertanyaan mendasar tetap muncul saat memilih aksesori saku: apakah Anda lebih cocok menggunakan <strong>Dompet Bifold Klasik</strong> atau <strong>Card Holder Ramping</strong>?
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kelebihan Dompet Bifold Kulit (Pilihan Tradisional Penuh Fitur)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Dompet lipat dua (*bifold*) telah menjadi simbol maskulinitas gentleman selama puluhan tahun. Keunggulan utamanya terletak pada kelengkapan kompartemen penyimpanannya:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-1.5 list-disc pl-5">
    <li>Mampu menampung lembaran uang kertas Rupiah tanpa perlu dilipat-lipat.</li>
    <li>Kapasitas besar untuk menampung 8 hingga 14 kartu (KTP, SIM, ATM, NPWP, kartu asuransi, dan kartu member).</li>
    <li>Memiliki slot mika transparan khusus untuk foto orang terkasih atau tanda pengenal utama.</li>
    <li><strong>Sangat Cocok Bagi:</strong> Pria yang masih rutin bertransaksi tunai dan membutuhkan kelengkapan dokumen identitas fisik dalam satu genggaman aman.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kelebihan Card Holder Ramping (Gaya Hidup Minimalis)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bagi penganut gaya hidup modern yang mengutamakan kepraktisan saku depan (*front-pocket carry*), dompet kartu ramping adalah pemenang mutlak:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-1.5 list-disc pl-5">
    <li>Ketebalan hanya 0,4 hingga 0,6 cm, sangat nyaman dimasukkan ke saku depan kemeja atau saku celana jeans tanpa tonjolan mengganggu.</li>
    <li>Mencegah risiko gangguan saraf tulang belakang (*sciatica*) akibat kebiasaan duduk berjam-jam di atas dompet tebal di saku belakang celana.</li>
    <li>Memuat 4–6 kartu esensial harian ditambah satu slot tengah untuk beberapa lembar uang kertas darurat.</li>
    <li><strong>Sangat Cocok Bagi:</strong> Komuter perkotaan, eksekutif muda, dan pengguna dompet digital aktif.</li>
  </ul>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600 pt-2">
    Apapun pilihan Anda, Reven Leather menghadirkan dompet bifold dan card holder berbahan 100% kulit sapi asli berkarakter tangguh yang semakin tipis dan menawan seiring terbentuknya patina alami.
  </p>
</div>""",

    "aturan-mencocokkan-ikat-pinggang-kulit-dengan-sepatu": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Dalam etika berbusana pria klasik (*classic menswear*), detail-detail kecil adalah faktor penentu apakah seorang pria berpenampilan rapi dengan pertimbangan matang atau sekadar mengenakan apa yang ada di lemari. Salah satu aturan emas tertua yang tidak pernah lekang oleh pergantian zaman adalah <strong>The Leather Matching Rule</strong>: menyelaraskan warna, tekstur, dan karakter aksesori kulit di tubuh Anda.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Aturan Dasar: Warna Sabuk Wajib Senada dengan Sepatu</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Aturan dasarnya sangat jelas dan tegas: jika Anda mengenakan sepatu pantofel kulit hitam, ikat pinggang Anda wajib berwarna hitam. Begitu pula sebaliknya, jika mengenakan sepatu kulit berwarna cokelat tua (*dark brown*), ikat pinggang Anda harus berada dalam rumpun gradasi warna cokelat yang serasi.
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Mencampurkan sabuk hitam formal dengan sepatu pantofel cokelat muda terang di acara resmi akan menciptakan garis patah visual di pinggang yang merusak keserasian siluet pakaian Anda.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Perhatikan Tingkat Kilau Permukaan (Finish Texture)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Selain keselarasan warna, perhatikan tingkat pantulan cahaya pada material kulit:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-1.5 list-disc pl-5">
    <li><strong>Gaya Formal &amp; Setelan Jas:</strong> Sepatu kulit mengilap (*polished dress shoes*) berpasangan sempurna dengan sabuk kulit Nappa atau Pull-Up yang bergaris tepi halus dan gesper minimalis tipis.</li>
    <li><strong>Gaya Kasual &amp; Celana Denim:</strong> Sepatu boots atau sneakers kulit berpasangan serasi dengan sabuk kulit tebal jenis Crazy Horse yang bertekstur matte dan gesper kuningan masif (*solid brass buckle*).</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Selaraskan dengan Tali Jam Tangan dan Gesper Logam</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Jika Anda mengenakan jam tangan bertali kulit (*leather strap*), usahakan warnanya senada dengan sabuk Anda. Lebih jauh lagi, selaraskan warna logam gesper ikat pinggang Anda (kuningan emas atau perak nikel) dengan warna cincin atau bezel jam tangan Anda. Harmonisasi warna kulit dan logam dari ujung pergelangan tangan, pinggang, hingga sepatu mencerminkan kematangan selera berpakaian tingkat tinggi.
  </p>
</div>""",

    "rekomendasi-backpack-kulit-asli-pria-kantor-traveling": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi profesional perkotaan yang sering melakukan perjalanan dinas luar kota (*business trip*) atau komuter yang setiap hari membawa perangkat kerja berat, tas ransel (*backpack*) berbahan 100% kulit sapi asli adalah investasi fungsional jangka panjang terbaik. Tas ini secara sempurna memadukan ergonomi ransel dua pundak dengan wibawa formal tas kerja eksekutif.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Kompartemen Khusus Laptop Berbantalan Peredam Tebal</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Pastikan ransel memiliki slot laptop terdedikasi dengan busa peredam getaran (*shock absorbing foam*) yang mampu menampung laptop ukuran 14 hingga 15.6 inci. Slot laptop yang baik harus berada dalam posisi melayang beberapa sentimeter di atas dasar tas (*suspended sleeve*), sehingga sudut laptop Anda tidak akan langsung membentur lantai saat tas diletakkan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Konstruksi Tali Bahu Berlapis Tulang Nilon Penguat</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit sapi alami murni memiliki bobot dasar yang lebih berbobot dibanding kain parasut sintetis. Oleh karena itu, tali bahu ransel harus memiliki konstruksi lapisan ganda: kulit asli tangguh di bagian luar dan bantalan jala bernapas di bagian dalam, serta diperkuat jahitan bartack benang nilon di titik tumpu utama agar tidak putus saat membawa beban kerja hingga 8 kg.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Kapasitas Ideal untuk Traveling Singkat 2–3 Hari</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Backpack kulit ideal untuk mobilitas kerja dan traveling memiliki volume kapasitas antara 20 hingga 25 liter. Kapasitas ini sangat leluasa untuk menampung laptop, adaptor charger, dokumen berkas kontrak, serta 2–3 set pakaian ganti dan perlengkapan mandi saat Anda harus melakukan perjalanan dinas mendadak tanpa perlu membawa koper tambahan.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Koleksi tas ransel Reven Leather dirancang dari lembaran kulit sapi Full Grain berkarakter tangguh yang siap menghadapi cuaca perjalanan dan bertambah menawan seiring terbentuknya patina alami.
    </p>
  </div>
</div>""",

    "alasan-memilih-sleeve-laptop-kulit-asli-dibandingkan-sintetis": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Laptop kerja Anda adalah pusat produktivitas yang menyimpan data bisnis, proyek bernilai tinggi, dan sarana komunikasi utama. Ironisnya, banyak profesional yang masih membungkus perangkat berharga puluhan juta rupiah tersebut dengan sarung laptop (*sleeve*) berbahan busa neoprene murah atau kulit sintetis yang lekas terkelupas. <strong>Laptop Sleeve Kulit Sapi Asli</strong> adalah pelindung terbaik yang sekaligus mendongkrak wibawa profesional Anda.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Kepadatan Serat Kolagen sebagai Peredam Benturan Alami</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit sapi asli grade premium seperti tipe Crazy Horse dan Pull-Up memiliki kepadatan ikatan serat kolagen hewani yang sangat kenyal dan alot. Sifat alami ini mampu menyerap dan meredam energi benturan saat tas Anda terbentur tepi meja marmer, pintu lift, atau terhimpit di dalam kabin bagasi pesawat.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Lapisan Furing Beludru Lembut Bebas Goresan Baret</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Di workshop Reven Leather Bululawang, bagian interior laptop sleeve kami dilapisi kain beludru lembut (*soft suede velvet*). Lapisan mewah ini memastikan permukaan casing aluminium MacBook atau laptop premium Anda tidak akan tergores sedikit pun saat dimasukkan dan dikeluarkan setiap hari, sekaligus membersihkan partikel debu halus secara otomatis.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Durabilitas Seumur Hidup Tanpa Mengelupas (Anti-Peeling)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Sarung laptop berbahan kulit sintetis (PU/PVC) akan mengalami hidrolisis dan pecah-pecah mengelupas setelah 12–18 bulan akibat gesekan saku tas. Sebaliknya, kulit sapi asli murni tidak akan pernah mengelupas seumur hidup. Ia justru akan mengembangkan kilau patina yang semakin gelap dan eksotis seiring usia pemakaian.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">4. Kesan Pertama yang Berkelas di Depan Klien</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Mengeluarkan laptop kerja Anda dari sleeve kulit beraroma wangi khas saat memulai presentasi di hadapan dewan direksi atau calon investor menghadirkan kesan pertama yang elegan, rapi, dan matang. Ini membuktikan bahwa Anda adalah sosok profesional yang menghargai kualitas, ketelitian, dan integritas material dalam setiap detail kehidupan.
  </p>
</div>""",

    "alasan-produk-kulit-asli-kado-terbaik-pria": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Mencari hadiah (*kado*) yang tepat dan berkesan mendalam untuk pria sering kali menjadi tantangan tersendiri. Pria pada dasarnya adalah makhluk pragmatis: mereka kurang menyukai barang pajangan yang hanya mengumpulkan debu di sudut lemari. Pria mendambakan instrumen yang fungsional, tahan lama, berkarakter tangguh, dan dapat mereka bawa beraktivitas setiap hari. Itulah sebabnya produk kriya <strong>100% Kulit Sapi Asli</strong> selalu menjadi pilihan kado terbaik nomor satu untuk pria.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Simbol Kedewasaan, Ketangguhan, dan Kemapanan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Sejak berabad-abad lampau, kulit asli identik dengan kedewasaan dan karakter gentleman yang kokoh. Memberikan sebuah dompet bifold, tas selempang, clutch, atau sabuk kulit asli kepada pasangan, ayah, atau kolega kerja menyampaikan pesan tersirat yang mendalam: bahwa Anda mengapresiasi kerja keras, ketegasan, dan kematangan kepribadian sang pria.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Bertahan Bertahun-Tahun sebagai Kenangan Abadi</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berbeda dengan hadiah pakaian atau sepatu yang rentan kekecilan, atau barang elektronik yang teknologinya usang dalam kurun 2 tahun, tas atau dompet kulit sapi asli grade premium sanggup bertahan 5 hingga 10 tahun lebih. Setiap kali sang pria menyentuh dompetnya saat bertransaksi atau menjinjing tasnya saat bekerja, ia akan selalu teringat pada ketulusan dan kasih sayang Anda yang memberikannya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Sentuhan Personalisasi Grafir Laser Nama Eksklusif</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Nilai emosional kado akan meningkat berlipat ganda ketika ditambahkan layanan grafir laser nama lengkap atau monogram inisial sang penerima di sudut kulit. Hadiah tersebut seketika bermutasi dari sekadar produk toko biasa menjadi mahakarya eksklusif *one-of-a-kind* yang memiliki ikatan batin kuat bagi pemiliknya.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Di <strong>Reven Leather</strong>, setiap produk dikemas eksklusif dengan kotak pelindung mewah, kantong dustbag kain, dan kartu garansi resmi fisik 1 tahun—siap menjadi kado istimewa yang membanggakan.
    </p>
  </div>
</div>""",

    "manfaat-grafir-nama-laser-pada-produk-kulit-asli": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Di dunia kriya kulit mewah modern, personalisasi bukan lagi sekadar pelengkap estetika, melainkan bentuk tertinggi dari apresiasi sebuah karya bernilai tinggi. Layanan <strong>Grafir Laser Presisi</strong> memungkinkan Anda mengabadikan nama lengkap, inisial monogram, tanggal pernikahan istimewa, kutipan motivasi, hingga logo perusahaan langsung di atas lembaran kulit sapi asli tanpa merusak integritas bahannya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Ketepatan Mikroskopis Tanpa Merusak Serat Alami</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Metode cap panas manual kuno (*hot stamping*) sering kali berisiko meleset, miring, atau menghasilkan kedalaman cap yang tidak rata jika suhu logam tidak stabil. Di workshop Reven Leather Bululawang, kami memanfaatkan mesin <em>Fiber Laser CNC</em> terkomputerisasi dengan akurasi hingga 0.01 mm. Sinar laser hanya memanaskan lapisan mikron pigmen terluar dengan daya bakar terkontrol presisi, menghasilkan goresan huruf yang tajam dan rapi tanpa melemahkan kekuatan ikatan serat kolagen kulit.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Bersifat Permanen Seumur Hidup (Anti-Luntur)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berbeda dengan metode sablon cat pasta atau cetak tinta kimia yang lekas pudar, mengelupas, atau luntur setelah bergesekan ribuan kali dengan saku celana, ukiran grafir laser mengikis permukaan kulit secara permanen. Hasil ukirannya akan tetap terbaca jelas dan menyatu indah seiring terbentuknya patina kulit selama bertahun-tahun.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Menghindari Risiko Tertukar dan Mempermudah Pelacakan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Dalam aktivitas harian di kantor, tempat ibadah, kafe, atau ruang tunggu bandara, memiliki identitas nama yang terukir rapi pada dompet kartu atau clutch Anda meminimalisir risiko barang tertukar dengan rekan kerja dan mempermudah pengembalian saat barang tidak sengaja tertinggal di tempat umum.
  </p>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Layanan grafir laser nama di Reven Leather dapat Anda tambahkan dengan mudah saat memesan produk, diproses cepat dalam 1 hari kerja oleh tim operator laser kami di workshop Malang.
  </p>
</div>""",

    "mengenal-sentra-pengrajin-kulit-bululawang-malang": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Sekitar 15 kilometer ke arah selatan dari hiruk-pikuk pusat Kota Malang, terbentang sebuah kecamatan bernama <strong>Bululawang</strong>. Di balik ketenangan pemandangan pedesaan Jawa Timur ini, berdenyut denyut nadi kreativitas puluhan perajin kriya kulit lokal yang mendedikasikan hidupnya untuk menghasilkan produk tas dan dompet kulit sapi asli berstandar internasional di bawah naungan Reven Leather.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Perjalanan dari Bilik Warnet Menuju Kemandirian Desa</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kisah perjalanan Reven Leather bermula pada tahun 2014. Bermodalkan meja sewa di bilik warnet kecil di Kota Malang, sang perintis mulai memasarkan karya perajin kulit lokal ke pasar daring nusantara. Seiring bertambahnya kepercayaan konsumen, CV Reven Kreatif Industri resmi berdiri dan kini telah memberdayakan lebih dari 50 keluarga perajin lokal di kawasan Bululawang dan Dampit, Malang Raya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kearifan Tangan Turun-Temurun Berpadu Kontrol Kualitas Modern</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Di workshop Bululawang, setiap lembar kulit sapi grade premium diseleksi secara manual oleh tangan dingin sang artisan. Mereka mengetahui persis di mana bagian serat terkuat untuk dijadikan tali gantungan tas, dan bagian mana yang memiliki kelenturan terbaik untuk saku kartu dompet.
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Setiap proses pemotongan pola, penyesetan pinggiran (*skiving*), pengeleman nabati, penjahitan presisi, hingga penghalusan tepian kulit (*edge burnishing*) dikerjakan dengan cinta dan kebanggaan akan warisan kriya tanah air.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Dampak Sosial Nyata bagi Ekosistem Lokal</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Ketika Anda membeli dan mengenakan produk Reven Leather, Anda bukan hanya membawa pulang sebuah instrumen kulit yang tangguh dan elegan. Anda secara nyata turut menggerakkan roda perekonomian lokal, mencegah urbanisasi generasi muda, dan memastikan puluhan perajin terampil tetap mandiri, berdaya, dan sejahtera di kampung halaman mereka sendiri.
  </p>
</div>""",

    "ide-souvenir-corporate-kantor-kulit-asli-eksklusif": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi institusi perbankan, BUMN, kementerian pemerintah, dan korporasi swasta ternama, pemberian cinderamata (*corporate gift / merchandise*) kepada klien VIP, mitra strategis, atau peserta rapat kerja nasional adalah cerminan langsung dari reputasi perusahaan. Memberikan souvenir murah berbahan plastik yang lekas rusak justru dapat menurunkan citra profesional yang telah dibangun bertahun-tahun. Produk berbahan <strong>100% Kulit Sapi Asli</strong> adalah solusi hadiah institusi paling prestisius dan bernilai guna tinggi.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3 Rekomendasi Paket Souvenir Kulit Paling Diminati</h2>
  <div class="space-y-4 not-prose">
    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="font-semibold text-neutral-900 text-sm">1. Executive Card Holder &amp; Lanyard ID Card Kulit</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Pilihan paling fungsional untuk karyawan, delegasi konferensi, dan nasabah prioritas. Terbuat dari kulit sapi jenis Pull-Up bertekstur mewah dengan kustom emboss logo timbul perusahaan yang elegan di bagian muka.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="font-semibold text-neutral-900 text-sm">2. Agenda Cover Eksekutif &amp; Pouch Seminar Kit</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Sampul buku catatan agenda kulit asli dengan pengunci kancing magnetik dan slot pulpen logam. Sangat diminati untuk cinderamata rapat umum pemegang saham (RUPS) dan seminar kepemimpinan eksekutif.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="font-semibold text-neutral-900 text-sm">3. VIP Gift Set (Dompet + Sabuk Kulit + Gantungan Kunci)</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Paket hampers korporat premium yang dikemas di dalam kotak keras eksklusif (*hardbox*) dengan lapisan kain beludru dan pita satin mewah. Pilihan sempurna untuk apresiasi akhir tahun bagi mitra bisnis utama.
      </p>
    </div>
  </div>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Layanan Profesional B2B CV Reven Kreatif Industri</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Divisi B2B Reven Leather menyediakan Minimum Order Quantity (MOQ) bersahabat mulai dari 30 pcs, pembuatan sampel fisik untuk persetujuan direksi, legalitas faktur pajak resmi perusahaan berbadan hukum CV, serta kapasitas produksi tepat waktu yang didukung oleh puluhan perajin workshop Bululawang Malang.
  </p>
</div>"""
}

def enrich_all():
    token = get_access_token()
    print("=== Enriching Articles to Strictly Meet 300 - 500 Words Target ===")

    # 1. Fetch current articles from Shopify Live
    query = """
    {
      blog(id: "gid://shopify/Blog/101019156534") {
        articles(first: 30) {
          edges {
            node {
              id
              handle
              title
            }
          }
        }
      }
    }
    """
    res = graphql_request(token, query)
    live_arts = {e["node"]["handle"]: e["node"]["id"] for e in res["data"]["blog"]["articles"]["edges"]}

    for handle, body_html in ENRICHED_ARTICLES.items():
        clean_text = re.sub(r"<[^>]+>", " ", body_html)
        words = len(clean_text.split())
        print(f"\nProcessing {handle} ({words} words)...")

        art_id = live_arts.get(handle)
        if not art_id:
            print(f"  ✖ Article {handle} not found on live shopify!")
            continue

        # 1. Update Shopify Article body
        up_mut = """
        mutation ArticleUpdate($id: ID!, $article: ArticleUpdateInput!) {
          articleUpdate(id: $id, article: $article) {
            article { id title handle }
            userErrors { field message }
          }
        }
        """
        up_vars = {
            "id": art_id,
            "article": {
                "body": body_html
            }
        }
        res_u = graphql_request(token, up_mut, up_vars)
        errs = res_u.get('data', {}).get('articleUpdate', {}).get('userErrors', [])
        if errs:
            print(f"  ✖ ArticleUpdate Error: {errs}")
        else:
            print(f"  ✔ Live Article Updated: {handle} ({words} words)")

        # 2. Update local Markdown file
        md_file = CONTENT_ARTICLES_DIR / f"{handle}.md"
        if md_file.exists():
            content = md_file.read_text(encoding='utf-8')
            # replace body after frontmatter
            parts = content.split("---\n\n", 1)
            if len(parts) == 2:
                new_content = parts[0] + "---\n\n" + body_html + "\n"
                md_file.write_text(new_content, encoding='utf-8')
                print(f"  ✔ Markdown file updated: {md_file.name}")
        time.sleep(0.12)

    print("\n=== Enrichment Completed Successfully ===")

if __name__ == '__main__':
    enrich_all()
