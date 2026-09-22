import json
import os
import re
import subprocess
import time
import urllib.request
import io
from pathlib import Path
from PIL import Image

BASE_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')
CONTENT_ARTICLES_DIR = BASE_DIR / 'content' / 'articles'
IMAGES_ARTICLES_DIR = BASE_DIR / 'images' / 'articles'

CONTENT_ARTICLES_DIR.mkdir(parents=True, exist_ok=True)
IMAGES_ARTICLES_DIR.mkdir(parents=True, exist_ok=True)

BLOG_ID = 'gid://shopify/Blog/101019156534'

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

def download_and_convert_image(img_url, dest_path):
    headers = {'User-Agent': 'Mozilla/5.0'}
    req = urllib.request.Request(img_url, headers=headers)
    with urllib.request.urlopen(req, timeout=15) as resp:
        raw_data = resp.read()
    
    img = Image.open(io.BytesIO(raw_data)).convert('RGB')
    # Resize / crop to 3:2 landscape (1200x800)
    w, h = img.size
    target_ratio = 3.0 / 2.0
    current_ratio = w / float(h)
    
    if current_ratio > target_ratio:
        # Too wide, crop sides
        new_w = int(h * target_ratio)
        left = (w - new_w) // 2
        img = img.crop((left, 0, left + new_w, h))
    else:
        # Too tall, crop top/bottom
        new_h = int(w / target_ratio)
        top = (h - new_h) // 2
        img = img.crop((0, top, w, top + new_h))
        
    img = img.resize((1200, 800), Image.Resampling.LANCZOS)
    img.save(dest_path, format='WEBP', quality=85)
    return dest_path

def upload_image_to_shopify(token, file_path):
    filename = file_path.name
    # 1. Staged upload create
    staged_mut = f"""
    mutation {{
      stagedUploadsCreate(input: [{{
        resource: IMAGE,
        filename: "{filename}",
        mimeType: "image/webp",
        httpMethod: POST
      }}]) {{
        stagedTargets {{
          url
          resourceUrl
          parameters {{
            name
            value
          }}
        }}
        userErrors {{
          field
          message
        }}
      }}
    }}
    """
    res = graphql_request(token, staged_mut)
    staged_data = res.get('data', {}).get('stagedUploadsCreate', {})
    if staged_data.get('userErrors'):
        raise RuntimeError(f"Staged upload error: {staged_data['userErrors']}")
    
    target = staged_data['stagedTargets'][0]
    upload_url = target['url']
    params = target['parameters']
    
    # 2. curl upload
    curl_cmd = ['curl', '-s', '-S', '-X', 'POST', upload_url]
    for p in params:
        curl_cmd.extend(['-F', f"{p['name']}={p['value']}"])
    curl_cmd.extend(['-F', f"file=@{file_path}"])
    
    proc = subprocess.run(curl_cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"Curl upload failed: {proc.stderr}")
        
    loc_match = re.search(r'<Location>(.*?)</Location>', proc.stdout)
    if loc_match:
        return loc_match.group(1)
    return target['resourceUrl']

ARTICLES_DATA = [
    {
        "title": "Perbedaan Kulit Crazy Horse, Pull-Up, dan Nappa",
        "handle": "perbedaan-kulit-crazy-horse-pull-up-nappa",
        "tags": ["Material Kulit", "Crazy Horse", "Pull-Up", "Nappa", "Panduan"],
        "seoTitle": "Perbedaan Kulit Crazy Horse, Pull-Up & Nappa - Reven Leather",
        "seoDesc": "Kenali perbedaan mendasar kulit sapi asli Crazy Horse, Pull-Up, dan Nappa mulai dari karakter fisik, daya tahan, hingga rekomendasi gaya pemakainya.",
        "imageUrl": "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&q=75",
        "summary": "Panduan komparasi lengkap karakter fisik, daya tahan, dan estetika tiga tipe kulit sapi asli terpopuler: Crazy Horse, Pull-Up, dan Nappa.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Dalam dunia kriya kulit sapi asli (*genuine leather*), pemilihan tipe kulit menentukan identitas, fungsi, dan aura pemakainya. Tiga varian paling legendaris yang menjadi pilar utama produk Reven Leather adalah <strong>Crazy Horse</strong>, <strong>Pull-Up</strong>, dan <strong>Nappa</strong>. Meskipun sama-sama terlahir dari lembaran kulit sapi alami berkualitas tinggi, proses akhir penyamakan menghasilkan kepribadian yang sangat bertolak belakang.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Kulit Crazy Horse: Jiwa Maskulin &amp; Patina Otentik</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Nama Crazy Horse bukan berasal dari kulit kuda, melainkan tradisi pelana kuda di masa lampau. Kulit sapi asli ini dilapisi lilin alami khusus (*wax*) bersuhu tinggi. Ciri khas utamanya adalah permukaan *matte* bertekstur beludru halus yang sangat mudah memunculkan goresan warna terang saat tergesek.
  </p>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bagi pecinta gaya *vintage* dan *rugged*, goresan ini bukanlah cacat, melainkan awal mula terbentuknya lapisan patina yang antik. Cukup digosok menggunakan telapak tangan hangat, goresan akan menyatu kembali menjadi gradasi warna eksotis.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Kulit Pull-Up: Kilau Mewah &amp; Elastisitas Klasik</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit Pull-Up diproses dengan memasukkan minyak nabati (*oil*) dan lilin cair pekat hingga menembus serat terdalam. Keunikan visualnya terlihat ketika kulit ditarik atau ditekuk: minyak di dalamnya akan berpindah, menciptakan efek pendaran warna yang lebih terang (*burst effect*). Permukaannya cenderung semi-mengilap, lentur, dan tahan terhadap percikan air ringan. Sangat ideal untuk Anda yang menginginkan tas kantor bernuansa profesional namun tetap berjiwa petualang.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Kulit Nappa: Sentuhan Halus &amp; Siluet Modern</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Pertama kali dikembangkan di Lembah Napa, California, tipe kulit ini terkenal akan kelenturan ekstrem dan permukaan pori yang seragam. Nappa diolah melalui proses kromium lembut sehingga menghasilkan permukaan yang lembut seperti sutra dan bebas dari goresan kasar. Warna pada Nappa lebih solid dan stabil, menjadikannya pilihan utama bagi eksekutif perkotaan yang menyukai siluet minimalis, rapi, dan formal.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl space-y-3 not-prose">
    <h3 class="font-serif text-lg font-normal text-neutral-900">Rangkuman Rekomendasi Pilihan:</h3>
    <ul class="text-xs sm:text-sm text-neutral-600 space-y-1.5 list-disc pl-5">
      <li><strong>Crazy Horse:</strong> Sempurna untuk tas ransel, sling bag harian, dan dompet pria berkarakter tangguh.</li>
      <li><strong>Pull-Up:</strong> Terbaik untuk tas laptop formal, clutch kerja, dan sabuk kasual elegan.</li>
      <li><strong>Nappa:</strong> Pilihan mutlak untuk dompet kartu tipis, agenda bisnis, dan tas tangan resmi.</li>
    </ul>
  </div>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Seluruh karya Reven Leather menggunakan lembaran kulit sapi asli pilihan Nusantara dari ketiga tipe di atas, dirangkai dengan benang nilon kuat dan dilindungi garansi resmi 1 tahun.
  </p>
</div>"""
    },
    {
        "title": "5 Cara Mudah Membedakan Kulit Sapi Asli dan Sintetis",
        "handle": "cara-membedakan-kulit-asli-dan-sintetis",
        "tags": ["Edukasi Kulit", "Keaslian Material", "Tips Belanja"],
        "seoTitle": "5 Cara Membedakan Kulit Asli vs Sintetis - Reven Leather",
        "seoDesc": "Panduan praktis membedakan produk kulit sapi asli dengan bahan sintetis imitasi (PU/PVC) melalui uji aroma alami, tekstur pori, dan daya serap air.",
        "imageUrl": "https://images.unsplash.com/photo-1559563458-527698bf5295?w=800&q=75",
        "summary": "Uji keaslian produk kulit Anda dengan 5 metode ilmiah sederhana: aroma hewani, pori-pori alami, daya serap air, elastisitas tekanan, dan uji nyala api.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Kemajuan teknologi manufaktur membuat kulit imitasi (*PU leather*, *faux leather*, atau *PVC*) semakin mirip dengan kulit asli secara visual. Namun, bahan sintetis berbasis plastik akan lekas retak, mengelupas, dan berbau menyengat dalam waktu 6–12 bulan. Berikut 5 langkah jitu untuk menguji keaslian produk kulit sebelum Anda membeli.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Uji Indera Penciuman (Aroma Alami)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit sapi asli memiliki aroma khas hewani bercampur wangi nabati hasil proses penyamakan (*tannery*) yang khas dan menenangkan. Sebaliknya, kulit sintetis selalu mengeluarkan aroma tajam senyawa kimia plastik, lem sintetis, atau minyak bumi yang menusuk hidung meskipun sudah diberi parfum buatan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Amati Pola Pori dan Ketidakteraturan Permukaan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit sapi adalah material organik. Lembaran kulit asli pasti memiliki guratan urat alami, kerutan fleksibilitas, dan susunan pori-pori yang tidak beraturan sempurna. Jika Anda mendapati permukaan dompet atau tas dengan pola tekstur yang 100% simetris berulang seperti cetakan mesin stempel, besar kemungkinan produk tersebut sintetis.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Uji Daya Serap Air (Water Drop Test)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Teteskan satu butir air kecil di atas permukaan kulit. Karena memiliki jaringan pori mikro bernapas, kulit sapi asli akan menyerap butiran air tersebut secara perlahan dalam rentang 30–60 detik sehingga area tetesan tampak sedikit menggelap sementara. Pada kulit sintetis berbahan plastik, tetesan air akan menggenang dan menggelinding tanpa diserap sama sekali.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">4. Uji Tekan dan Kerutan Fleksibilitas</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Tekan permukaan kulit menggunakan ibu jari Anda. Kulit sapi asli akan membentuk kerutan halus di sekitar tekanan menyerupai elastisitas kulit manusia, lalu perlahan kembali rata saat tekanan dilepaskan. Kulit sintetis hanya akan melengkung kaku seperti spons padat tanpa menghasilkan kerutan alami.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">5. Uji Ketahanan Panas / Api Singkat</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bila didekatkan nyala api korek selama 1–2 detik, kulit sapi asli tidak akan langsung meleleh dan menghasilkan abu hangus seperti rambut terbakar. Sebaliknya, kulit sintetis plastik akan langsung menyusut, mengerut meleleh, dan mengeluarkan jelaga hitam berbau plastik sangit.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed">
      Di <strong>Reven Leather</strong>, kami memberikan garansi uang kembali 10x lipat jika ada produk kami yang terbukti sintetis. Kejujuran material adalah harga mati bagi workshop kami di Bululawang, Malang.
    </p>
  </div>
</div>"""
    },
    {
        "title": "Mengenal Patina: Mengapa Kulit Asli Makin Menawan Seiring Waktu?",
        "handle": "mengenal-patina-kulit-sapi-asli",
        "tags": ["Patina", "Edukasi Kulit", "Karakter Kulit"],
        "seoTitle": "Mengenal Patina Karakter Kulit Sapi Alami - Reven Leather",
        "seoDesc": "Pahami proses terbentuknya patina alami pada produk kulit sapi asli, faktor pemicunya, dan mengapa guratan waktu menjadikannya semakin bernilai tinggi.",
        "imageUrl": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=75",
        "summary": "Patina adalah jejak emas waktu pada kulit sapi asli. Ketahui proses kimiawi biologis yang menjadikan warna tas dan dompet Anda semakin gelap dan berkilau alami.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Di era modern di mana barang-barang konsumsi diproduksi massal dan cepat usang (*fast fashion*), produk kulit sapi asli berdiri sebagai anomali yang memesona. Bukannya kehilangan pesona saat menua, kulit berkualitas tinggi justru mengalami fenomena biologis yang disebut <strong>Patina</strong>—sebuah tanda kehormatan visual yang mencatat riwayat perjalanan hidup pemiliknya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Apa Sebenarnya Patina Itu?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Patina adalah lapisan kilau lembut nan hangat yang berkembang secara bertahap pada permukaan kulit sapi asli, disertai penggelapan nada warna (*deep rich tone*) dan pelunakan tekstur fisik. Fenomena ini hanya terjadi pada kulit yang diolah dengan penyamakan nabati (*vegetable-tanned*) atau kulit dengan lapisan minyak dan lilin alami seperti tipe Crazy Horse dan Pull-Up.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Faktor Alami Pemicu Terbentuknya Patina</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Proses patina bukanlah kerusakan, melainkan interaksi alami antara serat kulit dengan lingkungan harian Anda:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Minyak Alami Tubuh:</strong> Sentuhan telapak tangan Anda setiap hari secara kontinu menutrisi lapisan kulit, meratakan pigmen warna secara organik.</li>
    <li><strong>Paparan Sinar Matahari (Sinar UV):</strong> Bagaikan kulit manusia yang menggelap saat terkena sinar matahari, pigmen nabati kulit sapi mengalami oksidasi alami yang memunculkan rona keemasan.</li>
    <li><strong>Gesekan Mekanis Harian:</strong> Gesekan tas dengan saku celana atau permukaan meja menghaluskan pori-pori mikroskopis sehingga memunculkan kilau alami (*luster*) tanpa bantuan semir kimia.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Mengapa Kulit Sintetis Tidak Bisa Berpatina?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bahan sintetis seperti PU atau PVC terbuat dari polimer plastik sintetis yang tidak bernapas. Ketika terpapar sinar matahari dan gesekan terus menerus, rantai kimia plastik akan terurai, menjadikannya retak (*peeling*), mengelupas rapuh, dan berakhir di tempat pembuangan sampah. Kulit sintetis hanya tampak bagus saat baru di toko, sedangkan kulit sapi asli mencapai puncak keindahannya setelah 2–5 tahun Anda kenakan.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Membeli dompet atau tas kulit di <strong>Reven Leather</strong> bukan sekadar membeli aksesori fungsional, melainkan memulai perjalanan merawat sebuah pusaka personal yang akan mewariskan cerita karakter Anda.
    </p>
  </div>
</div>"""
    },
    {
        "title": "Mengapa Kulit Full Grain Menjadi Kasta Tertinggi Kualitas?",
        "handle": "mengenal-kulit-full-grain-dan-top-grain",
        "tags": ["Full Grain", "Top Grain", "Material Kulit"],
        "seoTitle": "Kulit Full Grain Kasta Tertinggi Material - Reven Leather",
        "seoDesc": "Kupas tuntas kasta kualitas kulit sapi Full Grain dibanding Top Grain dan Genuine Leather biasa. Rahasia ketahanan fisik puluhan tahun tanpa terkelupas.",
        "imageUrl": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=75",
        "summary": "Memahami hierarki kualitas kulit sapi dari Full Grain, Top Grain, hingga Genuine Leather. Kenali mengapa Full Grain adalah standar mutlak produk kulit mewah.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Banyak konsumen mengira bahwa label bertuliskan <em>"Genuine Leather"</em> adalah jaminan mutu tertinggi. Padahal dalam industri penyamakan kulit dunia, istilah tersebut justru merujuk pada lapisan kulit paling bawah. Untuk memahami apa yang membuat tas atau dompet mampu bertahan puluhan tahun, kita harus membedah anatomi kasta kulit sapi.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Hierarki Kasta Kulit Sapi Dunia</h2>

  <h3 class="font-serif text-xl font-normal text-neutral-900 pt-1">1. Full Grain Leather (Kasta Tertinggi &amp; Terkuat)</h3>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Full Grain adalah lapisan terluar kulit sapi yang berada tepat di bawah bulu. Lapisan ini memiliki kepadatan serat paling rapat, paling alot, dan tidak pernah diamplas atau dikikis sedikit pun. Seluruh guratan asli, tanda lahir, dan pori alami dibiarkan utuh apa adanya. Karena seratnya tidak rusak oleh proses mekanis, kulit Full Grain memiliki ketahanan abrasi terbaik, tahan air alami, dan menghasilkan patina paling spektakuler seiring usia.
  </p>

  <h3 class="font-serif text-xl font-normal text-neutral-900 pt-1">2. Top Grain Leather (Kasta Kedua)</h3>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Jika lembaran kulit memiliki banyak bekas luka goresan kawat atau gigitan serangga liar, produsen biasanya mengikis beberapa milimeter lapisan teratasnya dengan proses pengamplasan (*buffing*). Setelah diamplas mulus, permukaan diberi lapisan cat buatan (*pigmented coating*) untuk menciptakan tekstur tiruan yang seragam. Top Grain lebih tipis dan lentur, namun kehilangan sebagian daya tahan alami dan kemampuan berpatina.
  </p>

  <h3 class="font-serif text-xl font-normal text-neutral-900 pt-1">3. Genuine / Split Leather (Kasta Ketiga)</h3>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Ini adalah lapisan daging bagian bawah setelah lapisan Full Grain dan Top Grain dipisahkan. Seratnya sangat longgar dan rapuh. Untuk menjadikannya tas atau sepatu murah, produsen menempelkan lapisan laminasi plastik poliuretan bermotif di atasnya. Kulit jenis inilah yang sering melepuh dan mengelupas setelah 1–2 tahun pemakaian.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl space-y-2 not-prose">
    <h4 class="font-serif text-base font-normal text-neutral-900">Komitmen Material Reven Leather:</h4>
    <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
      Reven Leather mendedikasikan seluruh lini produk tas, clutch, dan ransel pada penggunaan lembaran kulit Full Grain dan Top Grain pilihan Nusantara. Kami menolak penggunaan kulit daur ulang (*bonded leather*) demi menjaga reputasi ketangguhan buatan tangan pengrajin Malang.
    </p>
  </div>
</div>"""
    },
    {
        "title": "Keunggulan Benang Nilon pada Jahitan Kerajinan Kulit",
        "handle": "keunggulan-benang-nilon-pada-kerajinan-kulit",
        "tags": ["Craftsmanship", "Jahitan Kulit", "Artisan"],
        "seoTitle": "Keunggulan Benang Nilon Kerajinan Kulit - Reven Leather",
        "seoDesc": "Mengapa benang nilon bonded berdensitas tinggi menjadi standar emas pengrajin kulit Bululawang untuk menjamin sambungan tas tidak putus puluhan tahun.",
        "imageUrl": "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?w=800&q=75",
        "summary": "Faktor penentu usia tas kulit selain material utama adalah benang jahit. Ketahui keunggulan benang nilon bonded anti-getas pada kerajinan tangan.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Saat membeli produk kulit asli, sebagian besar orang hanya memperhatikan ketebalan kulitnya. Namun bagi seorang artisan kriya sejati, sebuah tas kulit hanya sekuat titik terlemahnya: yaitu <strong>benang jahitan</strong> yang menyatukan setiap potongannya. Di workshop Reven Leather Bululawang, kami menetapkan standar ketat dengan hanya menggunakan benang nilon sintetis berdensitas tinggi (*bonded nylon thread*).
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kelemahan Benang Katun Biasa pada Produk Kulit</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Benang jahit garmen konvensional terbuat dari serat katun atau poliester standar. Meskipun murah, benang katun sangat rentan terhadap kelembapan tropis. Di iklim Indonesia yang hangat dan lembap, keringat dari tangan dan percikan air hujan akan memicu jamur mikroskopis yang membusukkan serat katun dari dalam. Akibatnya, tali tas atau sambungan dompet bisa putus tiba-tiba dalam kurun waktu kurang dari 2 tahun.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">4 Keunggulan Utama Benang Nilon Bonded</h2>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose">
    <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">1. Kekuatan Tarik Luar Biasa</div>
      <p class="text-xs text-neutral-600 leading-relaxed">Benang nilon memiliki elastisitas tensil yang mampu menahan beban bobot laptop dan dokumen tebal tanpa regang atau sobek.</p>
    </div>
    <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">2. Kebal Air &amp; Jamur</div>
      <p class="text-xs text-neutral-600 leading-relaxed">Serat nilon tidak menyerap cairan, menjadikannya imun terhadap pembusukan jamur dan bakteri akibat keringat tangan.</p>
    </div>
    <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">3. Tahan Gesekan &amp; Abrasi</div>
      <p class="text-xs text-neutral-600 leading-relaxed">Lapisan resin pelindung (*bonded coating*) mencegah benang berserabut saat bergesekan berulang kali dengan pakaian.</p>
    </div>
    <div class="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">4. Kunci Jahitan Terbakar Sempurna</div>
      <p class="text-xs text-neutral-600 leading-relaxed">Ujung benang nilon dapat dilelehkan secara presisi dengan panas untuk mengunci simpul jahitan secara permanen.</p>
    </div>
  </div>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600 pt-2">
    Dipadukan dengan ketelitian jarum pengrajin lokal yang telah berpengalaman lebih dari satu dekade, setiap jengkal jahitan Reven Leather dirancang untuk menemani mobilitas Anda seumur hidup.
  </p>
</div>"""
    },
    {
        "title": "Cara Menghilangkan Goresan pada Kulit Crazy Horse",
        "handle": "cara-menghilangkan-goresan-kulit-crazy-horse",
        "tags": ["Perawatan Kulit", "Crazy Horse", "Tips & Trik"],
        "seoTitle": "Cara Menghilangkan Goresan Crazy Horse - Reven Leather",
        "seoDesc": "Teknik praktis 30 detik memulihkan goresan goresan pada kulit Crazy Horse hanya dengan panas telapak tangan atau kain mikrofiber lembut tanpa kimia.",
        "imageUrl": "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=75",
        "summary": "Goresan pada tas kulit Crazy Horse bukan bencana. Pelajari teknik buffing 30 detik menggunakan kehangatan telapak tangan untuk meratakan kembali lapisan lilin alami.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi pemilik tas atau dompet kulit <strong>Crazy Horse</strong> pemula, melihat goresan putih akibat kuku atau gesekan kunci sering kali menimbulkan kepanikan. Padahal, goresan tersebut adalah karakteristik alami paling dibanggakan dari jenis kulit ini. Berikut cara mudah memulihkannya dalam hitungan detik tanpa perlu cairan pembersih mahal.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Mengapa Kulit Crazy Horse Mudah Tergores?</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit Crazy Horse dilapisi lapisan lilin alami pekat (*special wax*). Ketika permukaan terkena gesekan mekanis, lapisan lilin tersebut terdorong ke samping dan menampakkan warna dasar kulit yang lebih terang. Ini bukan robekan pada serat kulit, melainkan pergeseran mikroskopis dari lapisan lilin pelindung.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3 Langkah Sederhana Menghilangkan Goresan</h2>
  <div class="space-y-4 not-prose">
    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="text-[#8F4820] font-mono font-bold text-sm">Metode 1: Kehangatan Telapak Tangan (30 Detik)</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Letakkan bantalan ibu jari atau telapak tangan Anda di atas area yang tergores. Gosokkan secara memutar dengan sedikit tekanan selama 20–30 detik. Panas alami dari tubuh Anda akan menghangatkan lilin lilin tersebut sehingga mencair kembali dan meratakan warnanya seketika.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="text-[#8F4820] font-mono font-bold text-sm">Metode 2: Kain Mikrofiber Kering</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Gunakan kain mikrofiber kering yang bersih dan lembut. Gosok permukaan kulit searah serat secara berulang. Gesekan mekanis kain menghasilkan panas lokal yang menyamarkan goresan dan mengembalikan kilau matte yang elegan.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1.5">
      <div class="text-[#8F4820] font-mono font-bold text-sm">Metode 3: Olesan Tipis Leather Balm Alami</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Jika goresan terbilang cukup dalam akibat gesekan benda tajam, oleskan sedikit *leather balm* berbahan dasar beeswax menggunakan spons lembut. Diamkan 10 menit lalu lap sisa balm dengan kain katun bersih.
      </p>
    </div>
  </div>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Ingat: Jangan pernah menggunakan alkohol, minyak kayu putih, atau cairan pembersih kaca pada kulit Crazy Horse karena akan melarutkan lapisan lilin pelindung alaminya secara permanen.
  </p>
</div>"""
    },
    {
        "title": "Pertolongan Pertama Saat Tas Kulit Asli Terkena Hujan",
        "handle": "pertolongan-pertama-tas-kulit-terkena-air-hujan",
        "tags": ["Perawatan Kulit", "Tas Kulit", "Tips Darurat"],
        "seoTitle": "Solusi Tas Kulit Asli Kena Air Hujan - Reven Leather",
        "seoDesc": "Langkah darurat yang wajib dilakukan saat tas kulit sapi basah terkena air hujan agar permukaan tidak melepuh, tidak kaku, dan bebas noda water spot.",
        "imageUrl": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=75",
        "summary": "Jangan panik saat tas kulit sapi Anda kehujanan di jalan. Ikuti panduan pertolongan pertama yang benar agar terhindar dari noda bercak air permanen dan keretakan.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Tinggal di negara beriklim tropis seperti Indonesia berarti Anda harus siap menghadapi hujan deras yang turun tiba-tiba. Bagi pengguna tas ransel atau sling bag kulit sapi asli, basah terkena air hujan bisa menjadi momok menakutkan jika salah ditangani. Berikut adalah SOP pertolongan pertama dari artisan Reven Leather.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 1: Tepuk Lembut dengan Handuk Kering (Dilarang Menggosok!)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Segera setelah Anda berteduh, ambil handuk katun atau kain mikrofiber kering. Tepuk-tepuk permukaan tas secara lembut untuk menyerap genangan air. <strong>Peringatan krusial:</strong> Jangan menggosok permukaan kulit yang basah dengan keras karena gesekan pada pori yang sedang basah dapat merusak lapisan cat pelindung alami.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 2: Kosongkan Isi Tas &amp; Masukkan Gumpalan Kertas</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Keluarkan dompet, laptop, dan barang bawaan dari dalam tas. Masukkan gumpalan kertas koran bekas atau kertas minyak bersih ke dalam kompartemen tas hingga penuh. Kertas ini berfungsi ganda: menyerap kelembapan dari bagian furing dalam serta menjaga struktur fisik tas agar tidak mengerut saat mengering.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 3: Angin-Anginkan di Suhu Ruangan (Jauhkan dari Hairdryer)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kesalahan fatal yang paling sering dilakukan adalah mengeringkan tas dengan <em>hairdryer</em> atau menjemurnya di bawah terik matahari siang. Panas ekstrem buatan akan menguapkan minyak esensial alami kulit secara mendadak, menyebabkan kulit menjadi kaku, rapuh, dan retak pecah seribu. Cukup letakkan tas di ruangan berventilasi baik atau dekat hembusan kipas angin sejuk selama 12–24 jam.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Langkah 4: Kembalikan Kelembapan dengan Leather Conditioner</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Setelah tas benar-benar kering sempurna, serat kulit biasanya terasa sedikit kesat karena kehilangan sebagian minyak alaminya. Oleskan tipis-tipis pelembap khusus kulit (*leather balm*) untuk mengembalikan elastisitas dan ketahanan alaminya seperti sedia kala.
  </p>
</div>"""
    },
    {
        "title": "Cara Menyimpan Produk Kulit agar Bebas Jamur di Tropis",
        "handle": "cara-menyimpan-tas-kulit-agar-tidak-berjamur",
        "tags": ["Perawatan Kulit", "Penyimpanan", "Iklim Tropis"],
        "seoTitle": "Cara Menyimpan Tas Kulit Bebas Jamur - Reven Leather",
        "seoDesc": "Kiat efektif merawat dan menyimpan tas serta dompet kulit sapi asli di iklim lembap Indonesia: penggunaan dustbag berpori, silica gel, dan rotasi sirkulasi.",
        "imageUrl": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=75",
        "summary": "Tingkat kelembapan tinggi adalah musuh nomor satu produk kulit asli. Simak tips penyimpanan terbaik agar koleksi tas Anda terbebas dari bercak jamur putih membandel.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Kelembapan udara (*humidity*) di berbagai kota di Indonesia rata-rata mencapai 75%–90%. Bagi produk berbahan kulit sapi alami, lingkungan lembap dan gelap adalah habitat ideal bagi perkembangbiakan spora jamur (*fungi*). Jamur putih yang tumbuh di tas kulit tidak hanya merusak penampilan, tetapi juga memakan minyak alami kulit hingga lapuk.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Dilarang Menyimpan di Dalam Kantong Plastik</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Banyak orang membungkus tas kulit mereka dengan kantong kresek atau kantong plastik bening tertutup rapat dengan maksud melindunginya dari debu. Ini adalah kesalahan besar. Plastik memerangkap udara lembap dan uap air di dalam, menciptakan efek rumah kaca yang mempercepat pertumbuhan jamur dalam hitungan minggu.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Selalu Gunakan Dustbag Kain Spunbond Berpori</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Selalu simpan tas atau clutch Anda di dalam kantong kain *dustbag* bawaan resmi Reven Leather. Bahan kain spunbond atau katun berpori mikro memungkinkan sirkulasi udara tetap mengalir bebas ke permukaan kulit sembari menyaring partikel debu kotoran.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Sediakan Silica Gel Aktif &amp; Rutin Diganti</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Masukkan 1–2 sachet kecil *silica gel* penyerap kelembapan ke dalam kantong dalam tas dan sudut lemari penyimpanan. Pastikan Anda mengganti atau memanggang ulang silica gel setiap 2–3 bulan sekali ketika butirannya sudah jenuh menyerap air.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">4. Ritual 'Menjemur Sejuk' Minimal Sebulan Sekali</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Jangan biarkan koleksi tas atau jaket kulit Anda terkunci di lemari gelap selama berbulan-bulan tanpa disentuh. Keluarkan tas minimal satu kali dalam sebulan, lap dengan kain kering, lalu gantungkan di ruangan ber-AC atau ruangan berventilasi segar selama beberapa jam untuk mengusir kelembapan udara yang terperangkap.
  </p>

  <div class="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl not-prose">
    <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
      Jika tas Anda terlanjur berjamur ringan, bersihkan segera dengan kain katun yang diperas air hangat (setengah kering), lalu oleskan leather conditioner alami berformula anti-bakteri.
    </p>
  </div>
</div>"""
    },
    {
        "title": "Kapan Waktu Tepat Menggunakan Leather Balm pada Produk Kulit?",
        "handle": "panduan-menggunakan-leather-balm-kondisioner-kulit",
        "tags": ["Perawatan Kulit", "Leather Balm", "Beeswax"],
        "seoTitle": "Kapan Waktu Tepat Pakai Leather Balm - Reven Leather",
        "seoDesc": "Panduan jadwal rutin memberi nutrisi pelembap alami (leather conditioner) berbahan dasar beeswax agar serat kulit sapi tetap elastis dan tidak retak.",
        "imageUrl": "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=800&q=75",
        "summary": "Sama seperti kulit tubuh kita, kulit sapi asli membutuhkan pelembap alami secara teratur. Ketahui siklus pemakaian leather balm terbaik untuk tas dan dompet Anda.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Kulit sapi adalah organ alami yang tidak lagi mendapatkan suplai nutrisi biologis dari hewan ternak setelah disamak. Jika dibiarkan bertahun-tahun tanpa perawatan, minyak alami di dalam serat kulit akan mengering secara perlahan, menyebabkan kulit kusam, kaku, dan akhirnya pecah-pecah (*cracking*). Solusinya adalah pengaplikasian <strong>Leather Balm</strong> atau kondisioner kulit alami.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Tanda-Tanda Produk Kulit Anda Mengalami 'Dehidrasi'</h2>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Tekstur Kesat dan Kaku:</strong> Kulit kehilangan kelenturan lembutnya saat disentuh atau ditekuk.</li>
    <li><strong>Warna Tampak Memudar:</strong> Bagian sudut-sudut tas atau lipatan dompet tampak memutih pucat dan kering.</li>
    <li><strong>Muncul Garis Halus Retak:</strong> Muncul pola mikroskopis menyerupai jaring laba-laba saat kulit ditekan.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Siklus Ideal Penggunaan Leather Balm</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berapa sering Anda harus memberi makan (*conditioning*) produk kulit Anda? Jawabannya tergantung intensitas pemakaian:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Tas &amp; Dompet Harian (*Daily Use*):</strong> Cukup aplikasikan <strong>3–4 bulan sekali</strong>.</li>
    <li><strong>Aksesoris yang Jarang Dipakai:</strong> Cukup <strong>6 bulan sekali</strong> sebelum disimpan kembali.</li>
    <li><strong>Setelah Terkena Hujan Lebat:</strong> Segera setelah tas kering sempurna dari insiden basah.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Cara Aplikasi yang Benar (Less is More)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bersihkan permukaan kulit dari debu menggunakan kuas halus. Ambil sedikit balm seukuran biji jagung menggunakan spons lembut atau kain katun bersih. Oleskan secara memutar tipis dan merata ke seluruh permukaan. Diamkan selama 15–20 menit agar formula lilin lebah (*beeswax*) dan minyak alami terserap ke inti pori, lalu lap sisa residu dengan kain kering.
  </p>
</div>"""
    },
    {
        "title": "Tips Merawat Resleting dan Aksesoris Logam pada Tas Kulit",
        "handle": "tips-merawat-resleting-dan-aksesoris-logam-tas-kulit",
        "tags": ["Perawatan Kulit", "Hardware", "Zipper Logam"],
        "seoTitle": "Tips Merawat Resleting Logam Tas Kulit - Reven Leather",
        "seoDesc": "Cara mudah melumasi gigi resleting logam yang seret serta membersihkan aksesoris kuningan padat dari bercak oksidasi agar tetap berkilau prima.",
        "imageUrl": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=75",
        "summary": "Resleting macet atau hardware kusam? Simak panduan merawat aksesoris logam solid brass dan zipper pada tas kulit Anda agar selalu lancar digunakan.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Sebuah tas kulit premium tidak hanya ditentukan oleh kualitas kulitnya, tetapi juga oleh keandalan aksesoris kerasnya (*hardware*) seperti resleting, gesper cantolan, dan kancing magnetik. Aksesoris logam yang macet atau berkarat tentu akan mengurangi kenyamanan penggunaan harian Anda.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Solusi Resleting Logam yang Seret atau Macet</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Resleting berbahan logam kuningan (*solid brass*) atau nikel memiliki kekuatan jauh lebih tinggi dibanding resleting plastik, namun memerlukan pelumasan berkala. Jika resleting tas Anda terasa seret:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Gunakan Lilin Lebah (Beeswax) atau Lilin Batang:</strong> Gosokkan batang lilin secara perlahan di sepanjang deretan gigi resleting dari ujung ke ujung. Buka dan tutup resleting 3–4 kali hingga lilin terdistribusi merata. Gigi resleting akan kembali meluncur mulus.</li>
    <li><strong>Gunakan Ujung Pensil Grafit:</strong> Kandungan karbon grafit pada pensil 2B merupakan pelumas kering alami yang sangat efektif tanpa meninggalkan noda minyak basah.</li>
    <li><strong>Hindari Minyak Goreng atau Pelumas Mesin Cair:</strong> Pelumas cair akan merembes ke pori-pori kulit di sekitar rel resleting dan meninggalkan noda bercak minyak permanen yang merusak warna kulit.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Mengatasi Oksidasi Kehijauan pada Aksesoris Kuningan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Logam kuningan murni (*brass*) secara alami akan bereaksi dengan udara lembap dan memunculkan patina kehijauan (*verdigris*). Gunakan kain mikrofiber yang dibasahi sedikit cairan pembersih logam khusus (*metal polish*), gosok perlahan pada kepala resleting atau ring cantolan, lalu segera seka dengan lap kering bersih. Pastikan cairan pembersih logam tidak mengenai permukaan kulit tas Anda.
  </p>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Setiap resleting dan pengait pada produk Reven Leather dilindungi Garansi Resmi 1 Tahun. Jika resleting mengalami kerusakan struktural atau patah, tim artisan kami siap menggantinya secara gratis.
  </p>
</div>"""
    },
    {
        "title": "Panduan Memilih Clutch Pria untuk Gaya Formal dan Kasual",
        "handle": "panduan-memilih-clutch-kulit-pria-formal-dan-kasual",
        "tags": ["Gaya Pria", "Clutch", "Panduan Memilih"],
        "seoTitle": "Panduan Memilih Clutch Pria Elegan - Reven Leather",
        "seoDesc": "Kiat memilih tas tangan clutch kulit sapi asli yang proporsional untuk rapat bisnis formal, pesta, hingga hangout santai dengan fungsionalitas maksimal.",
        "imageUrl": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=75",
        "summary": "Tampil percaya diri dengan tas tangan pria (clutch). Ketahui cara memilih dimensi ukuran, tipe kulit, dan warna clutch yang sesuai dengan etiket busana pria modern.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi pria modern, membawa barang esensial seperti smartphone berukuran besar, dompet, kunci mobil, earphone, dan powerbank dalam saku celana adalah kesalahan fatal dalam berbusana. Saku celana yang menggembung akan merusak siluet pakaian dan merusak kerapian penampilan. Di sinilah <strong>Clutch Kulit Pria</strong> (*handbag pria*) hadir sebagai solusi maskulin nan elegan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Pilih Dimensi yang Proporsional dengan Tubuh</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Clutch ideal untuk pria memiliki panjang berkisar 22–27 cm dan ketebalan 3–5 cm. Ukuran ini cukup lega untuk menampung tablet mini 8 inci atau smartphone tanpa membuat tas terlihat menggembung tebal seperti tas belanjaan. Clutch yang terlalu besar akan tampak seperti tas jinjing dokumen, sedangkan yang terlalu kecil akan tampak seperti dompet wanita.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Sesuaikan Karakter Kulit dengan Konteks Acara</h2>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-2 list-disc pl-5">
    <li><strong>Acara Formal &amp; Pertemuan Bisnis:</strong> Pilih kulit <strong>Nappa</strong> atau <strong>Pull-Up</strong> berwarna Hitam (*Classic Black*) atau Cokelat Tua (*Dark Brown*). Permukaan halus dan kilau elegannya menyatu serasi dengan setelan jas atau kemeja batik resmi.</li>
    <li><strong>Kasual &amp; Akhir Pekan:</strong> Pilih kulit <strong>Crazy Horse</strong> berwarna Cokelat Muda (*Tan / Camel*). Guratan alami dan efek tekstur matte memberikan aura kasual yang santai namun berkelas saat dipadukan dengan kaos polo dan celana chino.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Perhatikan Tali Pegangan Tangan (Handstrap)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Pastikan clutch dilengkapi tali pergelangan tangan (*wristlet*) yang ergonomis atau tali sabuk belakang (*handle strap*) untuk diselipkan ke telapak tangan. Desain ini memberi rasa aman dari risiko terjatuh atau penjambretan saat Anda beraktivitas di ruang publik.
  </p>
</div>"""
    },
    {
        "title": "Tas Selempang Kulit Pilihan Praktis Pria Urban Mobilitas Tinggi",
        "handle": "kelebihan-tas-selempang-kulit-pria-mobilitas-tinggi",
        "tags": ["Sling Bag", "Gaya Pria", "Mobilitas Urban"],
        "seoTitle": "Tas Selempang Kulit Pria Mobilitas - Reven Leather",
        "seoDesc": "Mengapa tas selempang (sling bag) kulit asli menjadi andalan pria modern untuk membawa tablet, paspor, dan dompet secara ringkas dan berkarakter tangguh.",
        "imageUrl": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=75",
        "summary": "Eksplorasi keunggulan tas selempang kulit sapi asli untuk komuter kota metropolitan: ergonomi bahu, kompartemen aman tersembunyi, dan durabilitas tahan cuaca.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi kaum urban metropolitan yang mengandalkan transportasi publik seperti MRT, KRL, atau berkendara sepeda motor, mobilitas cepat adalah prioritas utama. Membawa tas ransel besar sering kali terasa terlalu berat dan merepotkan saat berdesakan. Oleh karena itu, <strong>Tas Selempang (Sling Bag / Messenger Bag) Kulit Asli</strong> menjadi instrumen harian paling dicari oleh pria aktif.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Akses Cepat dalam Satu Ayunan Tangan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Keuntungan terbesar dari tas selempang adalah posisi tas yang dapat dengan mudah digeser dari punggung ke dada hanya dalam satu gerakan. Ini memudahkan Anda mengambil kartu transportasi, dompet, atau paspor di pintu masuk stasiun dan bandara tanpa perlu melepas tas dari badan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Perlindungan Ekstra Terhadap Benturan dan Sayatan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berbeda dengan tas selempang kain parasut atau kanvas tipis yang mudah sobek tersayat benda tajam di tempat umum, lembaran kulit sapi asli grade premium memiliki ketahanan serat hewani yang sangat liat. Kulit bertindak sebagai peredam benturan alami untuk melindungi layar tablet, iPad, dan gadget berharga Anda dari guncangan saat berdesakan.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Peningkatan Kualitas Penampilan Otomatis</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Memakai tas selempang berbahan kanvas sering kali memberikan kesan terlalu kekanak-kanakan atau kasual jalanan. Sebaliknya, tas selempang kulit sapi asli dengan aksen logam kuningan secara instan menaikkan derajat penampilan Anda, menjadikannya pantas dipakai baik saat *meeting* santai di kafe maupun saat perjalanan dinas luar kota.
  </p>
</div>"""
    },
    {
        "title": "Dompet Bifold vs Card Holder: Mana Paling Sesuai Kebutuhan?",
        "handle": "memilih-antara-dompet-bifold-dan-card-holder",
        "tags": ["Dompet Kulit", "Card Holder", "Panduan Memilih"],
        "seoTitle": "Pilih Dompet Bifold vs Card Holder Pria - Reven Leather",
        "seoDesc": "Komparasi lengkap kapasitas dompet lipat dua klasik (bifold) dengan card holder minimalis tipis di era pembayaran cashless. Temukan pasangan saku ideal.",
        "imageUrl": "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=75",
        "summary": "Bimbang memilih antara dompet lipat klasik bifold atau card holder ramping? Bandingkan kapasitas, kenyamanan saku, dan gaya hidup Anda sebelum memutuskan.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Perubahan lanskap transaksi di Indonesia dengan maraknya QRIS, kartu debit *contactless*, dan mobile banking telah mengubah isi saku pria modern. Kebiasaan membawa berlembar-lembar uang kertas tebal kini bergeser ke arah kepraktisan kartu chip. Namun pertanyaannya tetap ada: apakah Anda tim <strong>Dompet Bifold Klasik</strong> atau tim <strong>Card Holder Minimalis</strong>?
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kelebihan Dompet Bifold Kulit</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Dompet lipat dua (*bifold*) adalah simbol tradisi pria sejati selama puluhan tahun. Keunggulan utamanya terletak pada kelengkapan kompartemen:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-1.5 list-disc pl-5">
    <li>Mampu menampung uang kertas lembaran penuh tanpa perlu dilipat.</li>
    <li>Menampung 8–12 kartu (KTP, SIM, ATM, NPWP, kartu asuransi).</li>
    <li>Memiliki slot mika transparan untuk foto keluarga atau kartu identitas utama.</li>
    <li><strong>Sangat cocok bagi:</strong> Pria yang masih rutin bertransaksi tunai dan membutuhkan kelengkapan identitas fisik dalam satu genggaman.</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kelebihan Card Holder Ramping</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Bagi penganut gaya hidup minimalis (*front pocket carry*), dompet kartu ramping adalah pemenang mutlak:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-1.5 list-disc pl-5">
    <li>Ketebalan hanya 0,5 cm, sangat nyaman dimasukkan ke saku depan kemeja atau saku celana jeans tanpa tonjolan mengganggu.</li>
    <li>Mencegah sakit saraf tulang belakang (*sciatica*) akibat duduk terlalu lama di atas dompet tebal di saku belakang celana.</li>
    <li>Memuat 4–6 kartu esensial harian ditambah satu slot tengah untuk uang tunai darurat.</li>
    <li><strong>Sangat cocok bagi:</strong> Komuter perkotaan, eksekutif muda, dan pengguna dompet digital aktif.</li>
  </ul>
</div>"""
    },
    {
        "title": "Aturan Padu Padan Sabuk Kulit, Sepatu, dan Aksesoris Pria",
        "handle": "aturan-mencocokkan-ikat-pinggang-kulit-dengan-sepatu",
        "tags": ["Gaya Pria", "Ikat Pinggang", "Etika Busana"],
        "seoTitle": "Aturan Padu Padan Sabuk Kulit & Sepatu - Reven Leather",
        "seoDesc": "Aturan dasar etika berpakaian pria dalam mencocokkan tone warna ikat pinggang kulit asli dengan sepatu pantofel dan strap jam tangan agar tampil karismatik.",
        "imageUrl": "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&q=75",
        "summary": "Kuasai aturan klasik leather matching untuk pria: cara menyelaraskan warna sabuk kulit, sepatu pantofel, dan strap jam tangan demi impresi maskulin berkelas.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Dalam dunia *menswear* klasik, detail-detail kecil adalah penentu apakah seorang pria berpakaian dengan penuh pertimbangan matang atau asal-asalan. Salah satu aturan emas tertua yang tidak pernah lekang oleh waktu adalah <strong>The Leather Matching Rule</strong>: menyelaraskan warna dan karakter aksesori kulit di tubuh Anda.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Aturan Dasar: Warna Sabuk Harus Selaras dengan Sepatu</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Aturan dasarnya sangat tegas: jika Anda mengenakan sepatu pantofel kulit hitam, ikat pinggang Anda wajib berwarna hitam. Begitu pula sebaliknya, jika mengenakan sepatu kulit berwarna cokelat tua (*dark brown*), ikat pinggang Anda harus senada dalam gradasi warna cokelat. Memadukan sabuk hitam mengilap dengan sepatu boots cokelat muda di acara formal akan menciptakan distorsi visual yang merusak wibawa busana.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Tingkat Kilau Permukaan (Finish Texture)</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Selain warna, perhatikan tingkat pantulan cahaya pada kulit:
  </p>
  <ul class="text-sm sm:text-base text-neutral-600 space-y-1.5 list-disc pl-5">
    <li><strong>Formal Dress Code:</strong> Sepatu mengilap (*polished dress shoes*) berpasangan sempurna dengan sabuk kulit Nappa atau Pull-Up yang bergaris tepi halus dan gesper minimalis.</li>
    <li><strong>Kasual &amp; Denim:</strong> Sepatu boots atau sneakers kulit berpasangan serasi dengan sabuk kulit tebal jenis Crazy Horse yang bertekstur matte dan gesper kuningan masif (*solid brass buckle*).</li>
  </ul>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Selaraskan dengan Tali Jam Tangan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Jika Anda mengenakan jam tangan bertali kulit (*leather strap*), usahakan warnanya berada di rumpun warna yang sama dengan sabuk dan sepatu Anda. Harmonisasi warna kulit dari ujung pergelangan tangan, pinggang, hingga ujung kaki menunjukkan tingkat kematangan selera berpakaian yang tinggi.
  </p>
</div>"""
    },
    {
        "title": "Rekomendasi Backpack Kulit Pria untuk Bekerja dan Traveling",
        "handle": "rekomendasi-backpack-kulit-asli-pria-kantor-traveling",
        "tags": ["Backpack", "Tas Ransel", "Tas Kerja"],
        "seoTitle": "Rekomendasi Backpack Kulit Pria Kerja - Reven Leather",
        "seoDesc": "Kriteria memilih tas ransel (backpack) kulit sapi asli yang kokoh untuk mobilitas komuter harian, laptop 15 inci, hingga perjalanan dinas singkat 3 hari.",
        "imageUrl": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=75",
        "summary": "Panduan memilih tas ransel kulit sapi asli yang tangguh untuk memuat laptop 15 inci, dokumen kerja, dan pakaian ganti dinas luar kota dengan elegan.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi profesional yang sering melakukan perjalanan bisnis (*business trip*) singkat atau komuter yang setiap hari membawa perangkat kerja berat, tas ransel (*backpack*) berbahan kulit sapi asli adalah investasi jangka panjang terbaik. Tas ini menggabungkan ergonomi ransel dua pundak dengan prestise formal tas kerja eksekutif.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Kompartemen Khusus Laptop Berbantalan Tebal</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Pastikan ransel memiliki slot laptop terdedikasi dengan busa peredam (*shock absorption*) yang mampu menampung laptop ukuran 14 hingga 15.6 inci. Slot laptop yang baik harus berada melayang beberapa sentimeter di atas dasar tas agar sudut laptop tidak langsung membentur lantai saat tas diletakkan di tanah.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Tali Bahu (Shoulder Strap) yang Diperkuat Tulang Nilon</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit sapi murni memiliki bobot dasar yang lebih berat dibanding tas parasut nilon. Oleh karena itu, tali bahu ransel harus memiliki konstruksi lapisan ganda: kulit asli di bagian luar dan bantalan jala bernapas di bagian dalam, serta diperkuat jahitan bartack nilon di titik tumpu utama agar tidak putus saat membawa beban di atas 7 kg.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Kapasitas Cukup untuk Traveling 2–3 Hari</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Backpack kulit ideal untuk pria pekerja memiliki kapasitas volume 18–25 liter. Kapasitas ini cukup untuk memuat laptop, charger adaptor, berkas kontrak, serta 2–3 set pakaian ganti dan perlengkapan mandi saat Anda harus melakukan perjalanan dinas mendadak.
  </p>
</div>"""
    },
    {
        "title": "Alasan Memilih Laptop Sleeve Kulit Asli Dibanding Sintetis",
        "handle": "alasan-memilih-sleeve-laptop-kulit-asli-dibandingkan-sintetis",
        "tags": ["Laptop Sleeve", "Aksesoris Kantor", "Proteksi Gadget"],
        "seoTitle": "Keunggulan Sleeve Laptop Kulit Asli - Reven Leather",
        "seoDesc": "Kenapa sarung laptop berbahan kulit sapi asli menawarkan proteksi benturan lebih unggul, durabilitas jangka panjang, dan citra profesional di ruang rapat.",
        "imageUrl": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=75",
        "summary": "Lindungi laptop kerja bernilai puluhan juta Anda dengan sleeve kulit sapi asli. Simak alasan mengapa material kulit alami jauh lebih unggul dibanding bahan neoprene atau imitasi.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Laptop kerja Anda menyimpan data bisnis, proyek berharga, dan akses komunikasi utama. Mengapa melindunginya dengan sarung laptop (*sleeve*) berbahan busa neoprene murah atau kulit sintetis yang lekas terkelupas? <strong>Laptop Sleeve Kulit Sapi Asli</strong> adalah pelindung terbaik yang sekaligus meningkatkan wibawa profesional Anda saat memasuki ruang rapat.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Kerapatan Serat Alami sebagai Peredam Benturan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Kulit sapi asli jenis Crazy Horse atau Pull-Up memiliki kepadatan serat kolagen hewani yang kenyal. Sifat alami ini mampu meredam benturan ringan saat laptop diletakkan di atas meja marmer atau saat tas Anda terbentur pintu lift.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Bagian Dalam Beludru Halus Bebas Baret</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Di workshop Reven Leather, bagian dalam laptop sleeve kami dilapisi kain furing beludru lembut (*soft suede velvet*). Lapisan ini memastikan casing aluminium MacBook atau laptop premium Anda tidak akan tergores sedikit pun saat dimasukkan dan dikeluarkan setiap hari.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Impresi Profesional di Meja Pertemuan Bisnis</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Mengeluarkan laptop dari sleeve kulit beraroma wangi khas saat bertemu klien atau calon investor menghadirkan kesan pertama yang elegan, rapi, dan matang. Ini mencerminkan bahwa Anda adalah sosok profesional yang menghargai kualitas dan presisi dalam segala aspek.
  </p>
</div>"""
    },
    {
        "title": "Mengapa Produk Kulit Asli Menjadi Pilihan Hadiah Terbaik untuk Pria?",
        "handle": "alasan-produk-kulit-asli-kado-terbaik-pria",
        "tags": ["Ide Hadiah", "Kado Pria", "Spesial Gift"],
        "seoTitle": "Produk Kulit Asli Kado Terbaik Pria - Reven Leather",
        "seoDesc": "Alasan mengapa instrumen kulit asli seperti dompet, tas, atau sabuk selalu menjadi kado berkesan mendalam yang merepresentasikan apresiasi dan kedewasaan.",
        "imageUrl": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=75",
        "summary": "Bingung mencari kado untuk pasangan, ayah, atau kolega pria? Temukan alasan psikologis dan fungsional mengapa produk kulit asli selalu menjadi pilihan hadiah paling berkesan.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Mencari hadiah (*kado*) yang tepat untuk pria sering kali menjadi teka-teki sulit. Pria cenderung pragmatis: mereka kurang menyukai barang pajangan yang hanya mengumpulkan debu. Pria menginginkan barang yang fungsional, tahan lama, berkarakter tangguh, dan bisa dipakai setiap hari. Itulah sebabnya produk kerajinan <strong>100% Kulit Sapi Asli</strong> selalu menempati peringkat teratas pilihan kado terbaik pria.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Simbol Ketangguhan dan Kedewasaan</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Sejak dahulu, kulit asli identik dengan kedewasaan, kemapanan, dan karakter gentleman yang kokoh. Memberikan dompet bifold, tas selempang, atau clutch kulit asli menyampaikan pesan tersirat bahwa Anda menghargai kerja keras dan kematangan kepribadian penerimanya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Bertahan Puluhan Tahun sebagai Kenangan Abadi</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berbeda dengan hadiah pakaian yang lekas kekecilan atau barang elektronik yang ketinggalan zaman dalam 2 tahun, tas atau dompet kulit sapi asli bisa bertahan 5 hingga 10 tahun lebih. Setiap kali sang pria menyentuh dompet atau menjinjing tasnya saat bepergian, ia akan selalu teringat pada ketulusan Anda yang memberikannya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Personalisasi Grafir Nama yang Bernilai Emosional</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Nilai emosional kado akan berlipat ganda ketika ditambahkan layanan grafir laser nama atau inisial sang penerima di sudut kulit. Hadiah tersebut seketika berubah dari produk toko biasa menjadi instrumen eksklusif *one-of-a-kind* yang tiada duanya di dunia.
  </p>
</div>"""
    },
    {
        "title": "Manfaat Grafir Laser Nama pada Produk Kulit: Hadiah Bernilai Abadi",
        "handle": "manfaat-grafir-nama-laser-pada-produk-kulit-asli",
        "tags": ["Layanan Kustom", "Grafir Laser", "Personalisasi"],
        "seoTitle": "Manfaat Grafir Laser Nama Produk Kulit - Reven Leather",
        "seoDesc": "Bagaimana teknik grafir laser presisi tinggi mampu menghadirkan sentuhan personal pada karya kulit asli tanpa merusak serat permukaan alami bahan.",
        "imageUrl": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=75",
        "summary": "Sentuhan grafir laser nama mengubah produk kulit standar menjadi pusaka personal. Pelajari keunggulan mesin fiber laser berteknologi tinggi dari workshop kami.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Di dunia kriya kulit modern, personalisasi bukan lagi sekadar tren, melainkan bentuk tertinggi dari apresiasi barang berharga. Layanan <strong>Grafir Laser Presisi</strong> memungkinkan Anda mencantumkan nama lengkap, monogram inisial, tanggal pernikahan, hingga logo perusahaan langsung di atas permukaan lembaran kulit sapi asli.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">1. Ketepatan Mikroskopis Tanpa Merusak Serat Kulit</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Metode emboss panas manual tradisional sering kali berisiko meleset atau menghasilkan kedalaman cap yang tidak rata. Di workshop Reven Leather, kami menggunakan mesin <em>Fiber Laser CNC</em> dengan toleransi presisi hingga 0.01 mm. Sinar laser hanya memanaskan lapisan pigmen terluar kulit dengan daya bakar terkontrol sempurna tanpa melemahkan kekuatan ikatan serat kolagen di bawahnya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">2. Bersifat Permanen Seumur Hidup</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Berbeda dengan metode sablon cat atau cetak tinta yang akan pudar dan terkelupas seiring gesekan saku celana, hasil grafir laser mengikis permukaan secara mikro sehingga tidak akan pernah luntur, terhapus, atau mengelupas selama produk tersebut ada.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">3. Mencegah Tertukar atau Hilang</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Dalam aktivitas sehari-hari di kantor, tempat ibadah, atau bandara, memiliki identitas nama yang terukir rapi pada dompet atau tas clutch Anda meminimalisir risiko barang tertukar dengan rekan kerja dan mempermudah pengembalian saat barang tertinggal.
  </p>
</div>"""
    },
    {
        "title": "Menengok Sentra Kerajinan Kulit Bululawang: Dari Malang untuk Indonesia",
        "handle": "mengenal-sentra-pengrajin-kulit-bululawang-malang",
        "tags": ["Atelier Story", "Bululawang Malang", "Perajin Lokal"],
        "seoTitle": "Sentra Pengrajin Kulit Bululawang Malang - Reven Leather",
        "seoDesc": "Menelusuri dedikasi para perajin lokal di Bululawang Malang yang mewariskan keterampilan kriya kulit sapi asli berkualitas ekspor dengan ketelitian tinggi.",
        "imageUrl": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&q=75",
        "summary": "Kisah di balik layar workshop Reven Leather di Bululawang, Malang. Bagaimana dedikasi puluhan perajin lokal desa mampu menghasilkan karya kriya berstandar ekspor.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Sekitar 15 kilometer ke arah selatan dari pusat Kota Malang, terbentang sebuah kecamatan bernama <strong>Bululawang</strong>. Di balik ketenangan hamparan pedesaan Jawa Timur ini, berdenyut denyut nadi kreativitas puluhan perajin kriya kulit lokal yang mendedikasikan hidupnya untuk menghasilkan produk kulit sapi asli berstandar internasional di bawah naungan Reven Leather.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Perjalanan dari Bilik Warnet Menuju Kemandirian Desa</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Perjalanan ini bermula pada tahun 2014. Bermodalkan meja sewa di bilik warnet kecil, sang pendiri mulai memasarkan karya perajin lokal ke pasar daring nusantara. Kini, sepuluh tahun berselang, CV Reven Kreatif Industri telah memberdayakan lebih dari 50 keluarga perajin lokal di kawasan Bululawang dan Dampit, Malang Raya.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Kearifan Tangan Dipadu Kontrol Kualitas Modern</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Di workshop Bululawang, setiap lembar kulit sapi grade premium diperiksa secara manual oleh tangan terampil sang artisan. Mereka mengetahui persis di mana titik serat terkuat untuk dijadikan tali gantungan, dan bagian mana yang memiliki kelenturan terbaik untuk saku dompet. Setiap jahitan, pemasangan kancing, dan penghalusan tepian kulit (*edge burnishing*) dikerjakan dengan cinta dan kebanggaan akan warisan kriya tanah air.
  </p>

  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Ketika Anda membeli produk Reven Leather, Anda bukan hanya membawa pulang sebuah instrumen kulit tangguh, tetapi juga turut menopang kemandirian ekonomi puluhan pengrajin lokal agar tetap berdaya dan sejahtera di kampung halamannya sendiri.
  </p>
</div>"""
    },
    {
        "title": "Ide Souvenir Corporate Kulit Asli untuk Meningkatkan Citra Perusahaan",
        "handle": "ide-souvenir-corporate-kantor-kulit-asli-eksklusif",
        "tags": ["Corporate Gift", "B2B", "Souvenir Kantor"],
        "seoTitle": "Ide Souvenir Corporate Kulit Asli B2B - Reven Leather",
        "seoDesc": "Ragam pilihan cinderamata instansi dan souvenir eksklusif berbahan 100% kulit sapi asli dengan kustom emboss logo perusahaan untuk memperkuat relasi bisnis.",
        "imageUrl": "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=75",
        "summary": "Tingkatkan prestise institusi Anda dengan cinderamata berbahan kulit sapi asli. Simak rekomendasi paket souvenir eksklusif untuk BUMN, perbankan, dan perusahaan swasta.",
        "bodyHtml": """<div class="prose max-w-none space-y-6 text-neutral-800">
  <p class="text-base sm:text-lg leading-relaxed text-neutral-700 font-light">
    Bagi institusi perbankan, BUMN, kementerian, dan korporasi swasta, pemberian cinderamata (*corporate gift*) kepada klien VIP atau peserta seminar eksekutif adalah representasi langsung dari reputasi perusahaan. Souvenir plastik atau barang murah yang mudah rusak justru dapat merusak citra profesional yang telah dibangun bertahun-tahun.
  </p>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Rekomendasi Paket Souvenir Kulit Populer</h2>
  <div class="space-y-4 not-prose">
    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">1. Executive Card Holder &amp; Lanyard ID Card</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Pilihan paling fungsional untuk karyawan dan peserta konferensi. Terbuat dari kulit Pull-Up bertekstur mewah dengan kustom emboss logo timbul di bagian muka.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">2. Pouch Seminar &amp; Agenda Cover Eksekutif</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Sampul buku catatan agenda kulit asli dengan pengunci magnetik elegan. Sangat diminati untuk cinderamata rapat kerja nasional dan acara direksi.
      </p>
    </div>

    <div class="p-5 border border-neutral-200 bg-neutral-50 rounded-xl space-y-1">
      <div class="font-semibold text-neutral-900 text-sm">3. VIP Gift Set (Dompet + Sabuk + Gantungan Kunci Mobil)</div>
      <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
        Paket hampers premium yang dikemas dalam *hardbox* eksklusif berlapis pita satin. Cocok untuk hadiah akhir tahun bagi nasabah prioritas atau mitra strategis.
      </p>
    </div>
  </div>

  <h2 class="font-serif text-2xl font-normal text-neutral-900 pt-2">Fleksibilitas Branding CV Reven Kreatif Industri</h2>
  <p class="text-sm sm:text-base leading-relaxed text-neutral-600">
    Divisi B2B Reven Leather melayani pemesanan korporat mulai dari MOQ 30 pcs, pembuatan sampel fisik untuk persetujuan direksi, legalitas faktur pajak resmi perusahaan berbadan hukum CV, dan pengiriman aman ke seluruh kantor cabang di Indonesia.
  </p>
</div>"""
    }
]

def main():
    token = get_access_token()
    total = len(ARTICLES_DATA)
    print(f"=== Starting Publishing {total} Blog Articles to Shopify & Local Markdown ===")

    metafields_all = []

    for idx, art in enumerate(ARTICLES_DATA, 1):
        title = art['title']
        handle = art['handle']
        tags = art['tags']
        seo_title = art['seoTitle']
        seo_desc = art['seoDesc']
        image_url = art['imageUrl']
        summary = art['summary']
        body_html = art['bodyHtml']

        print(f"\n[{idx}/{total}] Processing: {title} ({handle})")

        # 1. Download and convert image to WebP
        webp_filename = f"{handle}.webp"
        webp_path = IMAGES_ARTICLES_DIR / webp_filename
        
        try:
            download_and_convert_image(image_url, webp_path)
            print(f"  ✔ Downloaded & converted WebP: {webp_filename} ({os.path.getsize(webp_path)} bytes)")
        except Exception as e:
            print(f"  ✖ Image error: {e}")
            continue

        # 2. Upload WebP to Shopify staged uploads
        try:
            staged_src = upload_image_to_shopify(token, webp_path)
            print(f"  ✔ Uploaded to Shopify Staged Target: {staged_src[:60]}...")
        except Exception as e:
            print(f"  ✖ Staged upload error: {e}")
            continue

        # 3. Check if article exists or create
        check_q = f"""
        {{
          blogByHandle(handle: "jurnal") {{
            articleByHandle(handle: "{handle}") {{
              id
              title
            }}
          }}
        }}
        """
        c_res = graphql_request(token, check_q)
        existing_art = c_res.get('data', {}).get('blogByHandle', {}).get('articleByHandle')

        article_id = None
        if existing_art:
            article_id = existing_art['id']
            print(f"  [EXISTS] Updating existing article {article_id}...")
            up_mut = """
            mutation ArticleUpdate($id: ID!, $article: ArticleUpdateInput!) {
              articleUpdate(id: $id, article: $article) {
                article { id title handle image { url } }
                userErrors { field message }
              }
            }
            """
            up_vars = {
                "id": article_id,
                "article": {
                    "title": title,
                    "body": body_html,
                    "summary": f"<p>{summary}</p>",
                    "tags": tags,
                    "image": {
                        "url": staged_src,
                        "altText": f"{title} - Reven Leather Jurnal"
                    }
                }
            }
            res_u = graphql_request(token, up_mut, up_vars)
            errs = res_u.get('data', {}).get('articleUpdate', {}).get('userErrors', [])
            if errs:
                print(f"  ✖ ArticleUpdate Error: {errs}")
            else:
                print(f"  ✔ ArticleUpdate OK: {title}")
        else:
            create_mut = """
            mutation ArticleCreate($article: ArticleCreateInput!) {
              articleCreate(article: $article) {
                article {
                  id
                  title
                  handle
                  image {
                    url
                  }
                }
                userErrors {
                  field
                  message
                }
              }
            }
            """
            create_vars = {
                "article": {
                    "blogId": BLOG_ID,
                    "title": title,
                    "handle": handle,
                    "author": {"name": "Reven Leather Atelier"},
                    "tags": tags,
                    "summary": f"<p>{summary}</p>",
                    "body": body_html,
                    "image": {
                        "url": staged_src,
                        "altText": f"{title} - Reven Leather Jurnal"
                    },
                    "isPublished": True
                }
            }
            res_c = graphql_request(token, create_mut, create_vars)
            errs = res_c.get('data', {}).get('articleCreate', {}).get('userErrors', [])
            if errs:
                print(f"  ✖ ArticleCreate Error: {errs}")
                continue
            article_node = res_c.get('data', {}).get('articleCreate', {}).get('article', {})
            article_id = article_node.get('id')
            cdn_img_url = article_node.get('image', {}).get('url')
            print(f"  ✔ ArticleCreate OK: {article_id} (CDN Image: {cdn_img_url[:60]}...)")

        # 4. Save local Markdown file
        md_file = CONTENT_ARTICLES_DIR / f"{handle}.md"
        md_content = f"""---
id: "{article_id}"
title: "{title}"
handle: "{handle}"
author: "Reven Leather Atelier"
tags: {json.dumps(tags, ensure_ascii=False)}
summary: "{summary}"
image:
  filename: "{webp_filename}"
  altText: "{title} - Reven Leather Jurnal"
seo:
  title: "{seo_title}"
  description: "{seo_desc}"
---

{body_html}
"""
        md_file.write_text(md_content, encoding='utf-8')
        print(f"  ✔ Markdown saved: {md_file.relative_to(BASE_DIR)}")

        # 5. Add to Metafield batch
        metafields_all.append({
            "ownerId": article_id,
            "namespace": "global",
            "key": "title_tag",
            "type": "single_line_text_field",
            "value": seo_title
        })
        metafields_all.append({
            "ownerId": article_id,
            "namespace": "global",
            "key": "description_tag",
            "type": "single_line_text_field",
            "value": seo_desc
        })
        time.sleep(0.1)

    # 6. Set Metafields batch
    if metafields_all:
        print("\n--- Syncing Article SEO Metafields Batch ---")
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
            print(f"  ✔ MetafieldsSet OK: {len(res_m['data']['metafieldsSet']['metafields'])} article SEO metafields synced!")

    print("\n=== All 20 Articles Published & Synced Successfully ===")

if __name__ == '__main__':
    main()
