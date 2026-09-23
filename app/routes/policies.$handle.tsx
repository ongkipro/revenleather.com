import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {ShieldCheck} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {Breadcrumb} from '~/components/ui/Breadcrumb';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const handle = data?.handle || '';
  const rawTitle = data?.title || 'Kebijakan';
  const title = `${rawTitle} - Reven Leather`;
  const description =
    'Kebijakan resmi, jaminan mutu, garansi 1 tahun, dan syarat layanan kerajinan 100% kulit sapi asli Reven Leather.';
  const canonicalUrl = `https://revenleather.com/policies/${handle}`;
  const ogImage =
    'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png';

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'article'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: 'id_ID'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

const POLICIES_QUERY = `#graphql
  query ShopPolicies(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    shop {
      privacyPolicy {
        id
        title
        body
      }
      refundPolicy {
        id
        title
        body
      }
      termsOfService {
        id
        title
        body
      }
      shippingPolicy {
        id
        title
        body
      }
    }
  }
` as const;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  let title = 'Kebijakan Layanan';
  let body = '';

  try {
    const data = await storefront.query(POLICIES_QUERY, {
      variables: {
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });

    const shop = data?.shop;

    if (handle === 'kebijakan-privasi' || handle === 'privacy-policy') {
      title = shop?.privacyPolicy?.title || 'Kebijakan Privasi';
      body =
        shop?.privacyPolicy?.body ||
        `<h3>1. Pengantar & Komitmen Privasi</h3>
<p>CV Reven Kreatif Industri (Reven Leather) berkomitmen penuh melindungi dan menghormati privasi data pribadi setiap pelanggan kami sesuai ketentuan Undang-Undang Perlindungan Data Pribadi (UU PDP) Republik Indonesia No. 27 Tahun 2022. Kebijakan ini menjelaskan bagaimana data Anda dikumpulkan, digunakan, dan dilindungi saat berbelanja di situs resmi kami.</p>

<h3>2. Data yang Kami Kumpulkan</h3>
<p>Saat Anda melakukan transaksi atau mendaftar di revenleather.com, kami mengumpulkan data yang diperlukan untuk pemenuhan pesanan:</p>
<ul>
  <li><strong>Informasi Kontak & Identitas:</strong> Nama lengkap, nomor telepon (WhatsApp), dan alamat surat elektronik (email).</li>
  <li><strong>Informasi Pengiriman:</strong> Alamat lengkap tujuan pengiriman, kelurahan, kecamatan, kota/kabupaten, dan kode pos.</li>
  <li><strong>Data Transaksi:</strong> Rincian item pesanan, nilai transaksi, dan bukti status konfirmasi pembayaran dari gateway pembayaran resmi.</li>
  <li><strong>Data Grafir Kustom:</strong> Teks nama atau inisial yang Anda kirimkan untuk layanan personalisasi laser.</li>
</ul>

<h3>3. Penggunaan Data Pribadi</h3>
<p>Data pribadi Anda murni digunakan untuk tujuan operasional berikut:</p>
<ul>
  <li>Memproses, mengemas, dan memberangkatkan paket pesanan Anda melalui mitra ekspedisi resmi (JNE, SiCepat, J&T).</li>
  <li>Mengirimkan notifikasi nomor resi pengiriman dan status klaim garansi resmi 1 tahun.</li>
  <li>Layanan purna jual, perbaikan, dan bantuan konsultasi pelanggan melalui customer service resmi.</li>
</ul>
<p>Kami <strong>tidak pernah dan tidak akan pernah</strong> memperjualbelikan, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga manapun di luar kepentingan logistik pengiriman pesanan Anda.</p>

<h3>4. Keamanan Transaksi & Pembayaran</h3>
<p>Seluruh transaksi pembayaran diproses melalui saluran gateway terenkripsi standar industri berlisensi Bank Indonesia (PCI-DSS compliant). Kami tidak pernah menyimpan data sensitif nomor kartu kredit atau PIN perbankan Anda.</p>

<h3>5. Hak Akses & Penghapusan Data</h3>
<p>Anda berhak setiap saat meminta salinan data pribadi yang tersimpan atau mengajukan permohonan penghapusan riwayat data kontak Anda dengan menghubungi tim kami di <strong>info@revenleather.com</strong> atau WhatsApp resmi kami.</p>`;
    } else if (handle === 'syarat-ketentuan' || handle === 'terms-of-service') {
      title = shop?.termsOfService?.title || 'Syarat & Ketentuan Layanan';
      body =
        shop?.termsOfService?.body ||
        `<h3>1. Ketentuan Umum</h3>
<p>Selamat datang di platform resmi Reven Leather. Situs ini dikelola oleh <strong>CV Reven Kreatif Industri</strong> yang berkedudukan di Bululawang, Kabupaten Malang, Jawa Timur. Dengan mengakses dan melakukan transaksi di situs kami, Anda dianggap telah membaca, memahami, dan menyetujui seluruh Syarat dan Ketentuan yang berlaku.</p>

<h3>2. Karakter Produk & Keaslian Material</h3>
<p>Seluruh produk Reven Leather dibuat dari <strong>100% kulit sapi asli alami</strong> (Crazy Horse, Pull-Up, dan Nappa). Karena menggunakan lembaran kulit alami asli, tekstur pori, guratan urat, dan sedikit variasi warna organik antar lembaran adalah bukti keotentikan bahan alami dan bukan merupakan cacat produksi.</p>

<h3>3. Pemesanan & Pembayaran</h3>
<p>Pesanan dianggap terkonfirmasi setelah dana pembayaran terverifikasi oleh sistem pembayaran atau setelah konfirmasi pesanan COD divalidasi oleh sistem kami. Harga yang tercantum dalam mata uang Rupiah (IDR) adalah harga nett yang berlaku pada saat transaksi dilakukan.</p>

<h3>4. Layanan Personalisasi & Grafir Laser</h3>
<p>Pesanan dengan kustom grafir laser nama/inisial bersifat permanen dan personal. Pembeli bertanggung jawab penuh atas ketepatan ejaan huruf atau angka yang diberikan. Produk yang telah digrafir nama personal tidak dapat ditukar model atau dibatalkan sepihak kecuali terdapat cacat fungsi jahitan/hardware yang dilindungi garansi.</p>

<h3>5. Hak Kekayaan Intelektual</h3>
<p>Seluruh logo merek dagang "Reven Leather", desain produk, foto studio, tipografi, dan materi tertulis di situs ini merupakan hak cipta eksklusif CV Reven Kreatif Industri yang dilindungi oleh hukum Hak Kekayaan Intelektual Republik Indonesia. Dilarang keras menduplikasi atau memanfaatkan materi komersial kami tanpa izin tertulis.</p>

<h3>6. Yurisdiksi Hukum</h3>
<p>Syarat dan Ketentuan ini diatur dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap perselisihan yang timbul akan diselesaikan secara musyawarah mufakat di domisili Kabupaten Malang, Jawa Timur.</p>`;
    } else if (handle === 'kebijakan-pengembalian' || handle === 'refund-policy') {
      title = shop?.refundPolicy?.title || 'Kebijakan Pengembalian & Garansi';
      body =
        shop?.refundPolicy?.body ||
        `<h3>1. Jaminan Keaslian 10x Lipat</h3>
<p>Reven Leather menjamin keaslian seluruh material kulit sapi kami tanpa kompromi. Apabila produk yang Anda terima dapat dibuktikan secara ilmiah/laboratorium bukan merupakan kulit sapi asli, kami memberikan garansi uang kembali 100% senilai 10x lipat dari harga pembelian produk.</p>

<h3>2. Penukaran Cacat Produksi (7 Hari Kerja)</h3>
<p>Apabila produk yang diterima mengalami cacat bawaan produksi (misal: jahitan terlepas saat unboxing, resleting macet parah, kancing logam lepas), Anda berhak mendapatkan <strong>penukaran unit baru</strong> dengan ketentuan:</p>
<ul>
  <li>Konfirmasi kendala diajukan maksimal <strong>7 (tujuh) hari kalender</strong> sejak paket berstatus diterima menurut tracking ekspedisi.</li>
  <li>Menyertakan rekaman <em>video unboxing</em> tanpa jeda saat membuka paket pertama kali.</li>
  <li>Produk belum pernah dipakai beraktivitas di luar dan kelengkapan (dustbag, tag garansi) masih utuh.</li>
  <li>Seluruh ongkos kirim penukaran cacat produksi ditanggung sepenuhnya oleh Reven Leather.</li>
</ul>

<h3>3. Garansi Resmi Servis Gratis 1 Tahun</h3>
<p>Setiap produk dilindungi oleh Garansi Resmi 1 Tahun dari CV Reven Kreatif Industri yang mencakup perbaikan gratis jahitan nilon yang terlepas, pergantian zipper/resleting yang rusak, serta perbaikan aksesoris logam pada pemakaian normal.</p>

<h3>4. Pengecualian Garansi & Penukaran</h3>
<p>Garansi dan pengembalian tidak berlaku untuk:</p>
<ul>
  <li>Kerusakan akibat kelalaian pemakaian (tersayat benda tajam, terbakar, terkena bahan kimia korosif, terkena tumpahan tinta).</li>
  <li>Kerusakan karena penyimpanan di tempat lembap yang memicu jamur tebal akibat tidak mengikuti panduan perawatan.</li>
  <li>Produk kustom grafir laser nama tidak dapat ditukar model karena preferensi selera subjektif.</li>
</ul>`;
    } else if (handle === 'kebijakan-pengiriman' || handle === 'shipping-policy') {
      title = shop?.shippingPolicy?.title || 'Kebijakan Pengiriman';
      body =
        shop?.shippingPolicy?.body ||
        `<h3>1. Sentra Pengiriman & Waktu Kerja</h3>
<p>Seluruh produk Reven Leather dikemas secara eksklusif dan diberangkatkan dari sentra workshop kami di <strong>Bululawang, Kabupaten Malang, Jawa Timur (65171)</strong>. Operasional pengemasan dan pick-up logistik berlangsung setiap hari <strong>Senin hingga Sabtu</strong> (pukul 08.00 – 17.00 WIB). Operasional libur pada hari Minggu dan Hari Libur Nasional.</p>

<h3>2. Batas Waktu Pemesanan (Cut-Off Time)</h3>
<ul>
  <li><strong>Pesanan Terkonfirmasi Sebelum 15.00 WIB:</strong> Dikemas dan diserahkan ke kurir ekspedisi pada hari yang sama.</li>
  <li><strong>Pesanan Setelah 15.00 WIB:</strong> Diberangkatkan pada jadwal keberangkatan ekspedisi hari kerja berikutnya.</li>
  <li><strong>Pesanan Grafir Kustom:</strong> Memerlukan tambahan waktu pengerjaan laser presisi 1 (satu) hari kerja sebelum keberangkatan.</li>
</ul>

<h3>3. Mitra Ekspedisi Resmi</h3>
<p>Kami bermitra dengan penyedia jasa pengiriman terpercaya berskala nasional:</p>
<ul>
  <li><strong>JNE Express</strong> (Reguler, YES / Yakin Esok Sampai, JTR Cargo)</li>
  <li><strong>SiCepat Ekspres</strong> (SiUntung, BEST, Cargo)</li>
  <li><strong>J&T Express</strong> (Reguler & Layanan Bayar di Tempat / COD)</li>
</ul>

<h3>4. Estimasi Durasi Pengiriman</h3>
<ul>
  <li><strong>Malang Raya & Jawa Timur:</strong> 1 – 2 hari kerja.</li>
  <li><strong>Jabodetabek, Jawa Barat, Jawa Tengah:</strong> 2 – 3 hari kerja.</li>
  <li><strong>Luar Pulau Jawa (Sumatera, Bali, Kalimantan, Sulawesi):</strong> 3 – 5 hari kerja.</li>
  <li><strong>Indonesia Timur (Maluku, NTT, NTB, Papua):</strong> 4 – 7 hari kerja.</li>
</ul>

<h3>5. Asuransi & Pelacakan Resi</h3>
<p>Nomor resi resmi otomatis dikirimkan melalui notifikasi WhatsApp/SMS pada malam hari setelah kurir selesai melakukan pemindaian sistem barcode di sentra sortir Malang. Seluruh paket pengiriman barang bernilai tinggi telah diproteksi standar asuransi ekspedisi untuk menjamin keamanan dari risiko hilang atau rusak saat transit.</p>`;
    }
  } catch (e) {
    console.error(e);
  }

  return {title, body, handle};
}

export default function PolicyRoute() {
  const {title, body, handle} = useLoaderData<typeof loader>();

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Beranda', url: 'https://revenleather.com'},
    {name: title, url: `https://revenleather.com/policies/${handle}`},
  ]);
  const pageSchema = generateWebPageSchema({
    title,
    description: `Kebijakan resmi ${title} dari Reven Leather.`,
    url: `https://revenleather.com/policies/${handle}`,
  });

  return (
    <div className="min-h-screen bg-canvas py-8 md:py-14">
      <StructuredData schema={[pageSchema as any, breadcrumbSchema as any]} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb className="mb-6 sm:mb-8" items={[{label: title}]} />
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-none bg-[#FAF8F5] border border-[#DCD5C8] flex items-center justify-center mx-auto mb-4 text-[#8F4820]">
            <ShieldCheck className="w-6 h-6 text-[#C29B4A]" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1614] font-normal">
            {title}
          </h1>
          <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3" />
        </div>

        <div
          className="prose prose-sm sm:prose max-w-none text-[#5E564E] leading-relaxed bg-[#FAF8F5] p-6 sm:p-10 rounded-none border border-[#DCD5C8] space-y-4"
          dangerouslySetInnerHTML={{__html: body}}
        />
      </div>
    </div>
  );
}
