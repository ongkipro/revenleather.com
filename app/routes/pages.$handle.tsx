import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Link} from 'react-router';
import {
  ShieldCheck,
  Award,
  ChevronRight,
  Truck,
  MessageCircle,
  ArrowRight,
  MapPin,
  Clock,
  Mail,
  Sparkles,
  Layers,
  Calendar,
  ExternalLink,
  Quote,
  CheckCircle2,
} from 'lucide-react';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const title = data?.seo?.title || `${data?.title || 'Halaman'} - Reven Leather`;
  const description =
    data?.seo?.description ||
    'Pusat kerajinan produk 100% kulit sapi asli Indonesia bergaransi resmi 1 tahun dari Reven Leather.';

  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'article'},
    {property: 'twitter:card', content: 'summary_large_image'},
    {property: 'twitter:title', content: title},
    {property: 'twitter:description', content: description},
  ];
};

const PAGE_QUERY = `#graphql
  query Page(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    page(handle: $handle) {
      id
      title
      body
      seo {
        title
        description
      }
    }
  }
` as const;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Page handle required', {status: 400});
  }

  let title = 'Reven Leather';
  let body = '';
  let seo: {title?: string | null; description?: string | null} | null | undefined = undefined;

  try {
    const data = await storefront.query(PAGE_QUERY, {
      variables: {
        handle,
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });

    if (data?.page) {
      title = data.page.title;
      body = data.page.body;
      seo = data.page.seo;
    }
  } catch (e) {
    console.error(e);
  }

  if (handle === 'tentang-kami') {
    title = 'Tentang Kami';
    seo = {
      title: 'Tentang Kami Profil Pengrajin Kulit Asli - Reven Leather',
      description:
        'Mengenal profil dan dedikasi Reven Leather asal Bululawang Malang dalam menghadirkan produk 100% kulit sapi asli berkarakter tangguh bergaransi 1 tahun.',
    };
  } else if (handle === 'kisah-kami') {
    title = 'Kisah Kami';
    seo = {
      title: 'Kisah Kami Perjalanan Brand Reven Leather - Reven Leather',
      description:
        'Perjalanan otentik Reven Leather sejak 2014 dari bilik warnet di Malang hingga sukses memberdayakan puluhan perajin desa dan ekspor ke mancanegara.',
    };
  } else if (handle === 'keahlian-dan-material') {
    title = 'Material & Craftsmanship';
    seo = {
      title: 'Material & Craftsmanship Kulit Sapi Asli - Reven Leather',
      description:
        'Kenali karakter material kulit Crazy Horse, Pull-Up, dan Nappa pilihan Reven Leather dengan presisi jahitan nilon dan aksen logam solid anti karat.',
    };
  } else if (handle === 'hubungi-kami') {
    title = 'Hubungi Kami';
    seo = {
      title: 'Hubungi Kami Workshop & Layanan Pelanggan - Reven Leather',
      description:
        'Hubungi tim layanan pelanggan dan workshop Reven Leather di Bululawang Malang. Layanan konsultasi produk kulit asli, garansi resmi, dan pesanan custom B2B.',
    };
  } else if (handle === 'garansi-resmi') {
    title = 'Garansi Resmi';
    seo = {
      title: 'Ketentuan Garansi Resmi 1 Tahun Produk - Reven Leather',
      description:
        'Jaminan perlindungan resmi 1 tahun untuk seluruh produk Reven Leather: garansi keaslian 100% kulit sapi alami, perbaikan jahitan, dan resleting gratis.',
    };
  }

  return {title, body, handle, seo};
}

export default function PageRoute() {
  const {title, body, handle} = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-10 md:py-20 select-none">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs text-neutral-500 mb-8 sm:mb-12 font-light"
        >
          <Link to="/" className="hover:text-neutral-900 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <span className="text-neutral-400">Atelier Story</span>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <span className="text-neutral-900 font-medium">{title}</span>
        </nav>

        {/* Editorial Page Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C29B4A]/10 text-accent-cognac text-[11px] font-mono font-semibold tracking-[0.22em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Reven Leather Atelier</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-neutral-900 font-normal tracking-tight leading-tight">
            {title}
          </h1>
          <div className="w-16 h-0.5 bg-[#C29B4A]/40 mx-auto mt-6" />
        </div>

        {/* Dynamic Page Editorial Content */}
        {handle === 'tentang-kami' && (
          <div className="space-y-12">
            {/* Lead Story Card */}
            <div className="p-7 sm:p-12 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-6">
              <p className="font-serif text-xl sm:text-2xl text-neutral-900 leading-relaxed font-normal">
                Di tengah maraknya produk kulit sintetis yang lekas rusak dan mencemari lingkungan,{' '}
                <span className="text-accent-cognac font-medium">Reven Leather</span> lahir dengan sebuah keyakinan: pria berkarakter layak memiliki instrumen harian yang jujur pada materialnya, kokoh, dan bertambah menawan seiring berjalannya waktu.
              </p>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-light">
                Bernaung di bawah <strong>CV Reven Kreatif Industri</strong> di Bululawang, Kabupaten Malang, Jawa Timur, kami mendedikasikan seluruh karya kami untuk mengolah 100% lembaran kulit sapi asli pilihan Nusantara.
              </p>
            </div>

            {/* 3 Value Pillars */}
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 mb-6">
                Tiga Pilar Nilai Brand
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#C29B4A]/10 text-accent-cognac flex items-center justify-center font-serif font-bold text-sm">
                    01
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-900">
                    100% Kulit Sapi Asli
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Murni lembaran kulit sapi alami tanpa kompromi sintetis PU/PVC: Crazy Horse, Pull-Up, dan Nappa Grade A.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#C29B4A]/10 text-accent-cognac flex items-center justify-center font-serif font-bold text-sm">
                    02
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-900">
                    Perajin Lokal Berdaya
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Dikerjakan dengan presisi tangan oleh artisan lokal di Bululawang dan Dampit, Malang Raya yang mandiri di desa sendiri.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#C29B4A]/10 text-accent-cognac flex items-center justify-center font-serif font-bold text-sm">
                    03
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-900">
                    Evolusi Patina Alami
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    <em>More Than Leather, It’s Character</em>. Kulit menyerap minyak alami tangan Anda dan memancarkan kilau patina unik.
                  </p>
                </div>
              </div>
            </div>

            {/* Dedication Statistics Grid */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0E0C0A] text-white shadow-xl">
              <div className="text-center mb-8">
                <span className="text-[10px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                  Jejak Dedikasi Kami
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mt-1">
                  Karya Nyata dari Bululawang untuk Dunia
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="space-y-1">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A] font-normal">
                    2014
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">Awal Perjalanan</div>
                  <div className="text-[11px] text-neutral-500 font-light">Bilik warnet Bululawang</div>
                </div>
                <div className="space-y-1">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A] font-normal">
                    100%
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">Kulit Sapi Asli</div>
                  <div className="text-[11px] text-neutral-500 font-light">Jaminan garansi 10x lipat</div>
                </div>
                <div className="space-y-1">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A] font-normal">
                    1 Tahun
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">Garansi Servis</div>
                  <div className="text-[11px] text-neutral-500 font-light">Kartu garansi fisik resmi</div>
                </div>
                <div className="space-y-1">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A] font-normal">
                    6 Negara
                  </div>
                  <div className="text-xs text-neutral-300 font-medium">Jangkauan Ekspor</div>
                  <div className="text-[11px] text-neutral-500 font-light">ASEAN &amp; Asia Timur</div>
                </div>
              </div>
            </div>

            {/* Standar Mutu Detail */}
            <div className="p-7 sm:p-10 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-4">
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                Standar Mutu Tanpa Kompromi
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed font-light">
                Ketahanan struktural menjadi prioritas mutlak kami: benang nilon berpilin lapis lilin anti-putus yang tahan terhadap kelembapan tropis, ritsleting paduan logam kuningan anti-karat standar ekspor, serta tepian potongan kulit yang dihaluskan secara manual menggunakan lilin lebah murni (<em>beeswax</em>).
              </p>
            </div>
          </div>
        )}

        {handle === 'kisah-kami' && (
          <div className="space-y-12">
            {/* Story Card */}
            <div className="p-7 sm:p-12 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-6">
              <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                Sebuah Ikhtiar dari Bululawang
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-light">
                Tahun 2014, di sebuah sudut gang di Bululawang, Kabupaten Malang, <strong>Galih Tri Pamungkas</strong> (usia 20 tahun) bersama sepupunya <strong>Fajar Teguh Pribadi</strong> mengamati kenyataan pahit: banyak perajin kulit tradisional di kampung mereka kehilangan pesanan dan terpaksa merantau ke luar pulau demi menafkahi keluarga.
              </p>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-light">
                Tanpa modal uang tunai, mereka memulai dari hal paling mendasar: meminjam contoh dompet kulit dari perajin, memotretnya di teras rumah beralas kayu dengan kamera ponsel seadanya, lalu menyewa bilik warnet malam hari untuk mengunggahnya ke forum digital dan marketplace.
              </p>

              {/* Founder Quote */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#FAF8F5] border-l-4 border-accent-cognac relative mt-8">
                <Quote className="w-8 h-8 text-[#C29B4A]/30 absolute top-4 right-4" />
                <p className="font-serif text-base sm:text-lg text-neutral-800 italic leading-relaxed">
                  “Kami tidak memulai dengan pabrik megah. Kami memulai dengan sepeda motor tua yang mengangkut paket satu per satu ke agen ekspedisi di malam hari, dengan janji pada perajin bahwa karya mereka berharga dan dicari orang.”
                </p>
                <div className="mt-4 text-xs font-mono font-medium text-accent-cognac uppercase tracking-wider">
                  — Galih Tri Pamungkas, Pendiri Reven Leather
                </div>
              </div>
            </div>

            {/* Timeline Milestones */}
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 mb-6">
                Tonggak Perjalanan Reven Leather
              </h3>
              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs flex items-start gap-4">
                  <div className="px-3 py-1.5 rounded-xl bg-[#C29B4A]/10 text-accent-cognac font-mono text-xs font-bold shrink-0">
                    2014
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-neutral-900">Langkah Pertama</h4>
                    <p className="text-xs text-neutral-600 font-light mt-1">
                      Bermodalkan tekad dan kamera ponsel di bilik warnet Bululawang, mempromosikan karya perajin lokal ke seluruh Nusantara.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs flex items-start gap-4">
                  <div className="px-3 py-1.5 rounded-xl bg-[#C29B4A]/10 text-accent-cognac font-mono text-xs font-bold shrink-0">
                    2016
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-neutral-900">Memulangkan Perajin Perantau</h4>
                    <p className="text-xs text-neutral-600 font-light mt-1">
                      Pesanan mulai stabil. Puluhan perajin yang merantau ke luar daerah dipulangkan agar bisa berkarya mandiri dekat keluarga di desa.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs flex items-start gap-4">
                  <div className="px-3 py-1.5 rounded-xl bg-[#C29B4A]/10 text-accent-cognac font-mono text-xs font-bold shrink-0">
                    2019
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-neutral-900">Badan Hukum &amp; Workshop Mandiri</h4>
                    <p className="text-xs text-neutral-600 font-light mt-1">
                      Meresmikan badan hukum CV Reven Kreatif Industri dan mendirikan workshop mandiri di Desa Karangrejo, Bululawang.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs flex items-start gap-4">
                  <div className="px-3 py-1.5 rounded-xl bg-accent-cognac text-white font-mono text-xs font-bold shrink-0">
                    KINI
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-neutral-900">Menembus Pasar Internasional</h4>
                    <p className="text-xs text-neutral-600 font-light mt-1">
                      Memberdayakan puluhan artisan lokal serta melayani pengiriman ekspor ke Malaysia, Singapura, Thailand, Brunei, dan China.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {handle === 'keahlian-dan-material' && (
          <div className="space-y-12">
            <div className="p-7 sm:p-12 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-6">
              <p className="font-serif text-xl sm:text-2xl text-neutral-900 leading-relaxed font-normal">
                Kulit sapi asli adalah material organik yang bernyawa. Setiap lembarannya memiliki sejarah—kerutan alami, pori-pori bernapas, dan kepadatan serat yang tidak akan pernah bisa ditiru oleh pabrik plastik sintetis manapun.
              </p>
            </div>

            {/* 3 Leather Characters */}
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 mb-6">
                Tiga Karakter Kulit Utama Reven
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-3">
                  <div className="px-2.5 py-1 rounded-md bg-[#C29B4A]/15 text-accent-cognac font-mono text-[10px] font-bold uppercase tracking-wider inline-block">
                    Ikonik &amp; Vintage
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-900">
                    Crazy Horse Leather
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Diresapi lapisan lilin alami (<em>micro-wax</em>) melalui penyamakan panas. Menghasilkan efek goresan vintage dramatis yang memudar saat diusap, serta membentuk lapisan kilau patina antik yang menawan.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-3">
                  <div className="px-2.5 py-1 rounded-md bg-[#C29B4A]/15 text-accent-cognac font-mono text-[10px] font-bold uppercase tracking-wider inline-block">
                    Lentur &amp; Dinamis
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-900">
                    Pull-Up Leather
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Diolah dengan minyak alami khusus menghasilkan tekstur luar biasa lentur (<em>supple</em>). Ketika ditekuk, warnanya berpendar lebih cerah sebelum kembali ke rona asli, menciptakan kedalaman warna yang hidup.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-3">
                  <div className="px-2.5 py-1 rounded-md bg-[#C29B4A]/15 text-accent-cognac font-mono text-[10px] font-bold uppercase tracking-wider inline-block">
                    Halus &amp; Formal
                  </div>
                  <h4 className="font-serif text-lg font-semibold text-neutral-900">
                    Nappa &amp; Milled Leather
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Diproses melalui drum penyamakan berputar untuk menonjolkan tekstur butiran (<em>grain</em>) alami tanpa polesan berlebih. Menghadirkan karakter lembut dan berwibawa untuk gaya formal eksekutif.
                  </p>
                </div>
              </div>
            </div>

            {/* Craftsmanship Details */}
            <div className="p-7 sm:p-10 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                Presisi Pengerjaan Tangan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="font-semibold text-sm text-neutral-900">Benang Nilon Tugas Berat</div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Benang nilon berpilin lapis lilin anti-putus yang tahan terhadap kelembapan tropis dan gesekan harian.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="font-semibold text-sm text-neutral-900">Logam Anti-Karat</div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Ritsleting YKK original dan hardware paduan logam solid bersepuh antik yang tidak pudar atau berkarat.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="font-semibold text-sm text-neutral-900">Hand-Burnished Edges</div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Tepian potongan kulit dihaluskan bertahap dengan amplas mikro dan segel lilin lebah murni (<em>beeswax</em>).
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {handle === 'garansi-resmi' && (
          <div className="space-y-12">
            <div className="p-7 sm:p-12 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-4">
              <p className="font-serif text-xl sm:text-2xl text-neutral-900 leading-relaxed font-normal">
                Kepercayaan Anda adalah amanah kami. Setiap produk yang diproduksi di workshop kami di Bululawang dilindungi komitmen purna jual yang nyata:
              </p>
            </div>

            {/* 4 Guarantees */}
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 mb-6">
                4 Jaminan Perlindungan Utama
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-accent-cognac font-serif font-bold text-base">
                    <Award className="w-5 h-5 text-[#C29B4A]" />
                    <span>Garansi Keaslian 10x Lipat</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Jika terbukti produk kami menggunakan bahan sintetis atau bukan kulit sapi asli, kami mengembalikan uang Anda 10x lipat tanpa berbelit.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-accent-cognac font-serif font-bold text-base">
                    <ShieldCheck className="w-5 h-5 text-[#C29B4A]" />
                    <span>Kartu Garansi Fisik 1 Tahun</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Perbaikan gratis atas kerusakan resleting, jahitan terlepas, dan kaitan logam selama 12 bulan penuh dari tanggal pembelian.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-accent-cognac font-serif font-bold text-base">
                    <Sparkles className="w-5 h-5 text-[#C29B4A]" />
                    <span>Cacat Pabrik Langsung Ganti Baru</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Bila paket tiba dalam kondisi cacat produksi, langsung kami kirimkan unit pengganti baru tanpa biaya tambahan sepeser pun.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white border border-black/[0.06] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-accent-cognac font-serif font-bold text-base">
                    <Truck className="w-5 h-5 text-[#C29B4A]" />
                    <span>100% Asuransi Pengiriman</span>
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    Jaminan penggantian penuh jika pesanan Anda mengalami kendala atau hilang selama proses ekspedisi kurir.
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Steps Claim */}
            <div className="p-7 sm:p-10 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                4 Langkah Mudah Klaim Garansi
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF8F5]">
                  <span className="w-7 h-7 rounded-full bg-accent-cognac text-white font-mono text-xs flex items-center justify-center font-bold shrink-0">
                    1
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-neutral-900">Hubungi WhatsApp Layanan Garansi</div>
                    <p className="text-xs text-neutral-600 font-light mt-0.5">
                      Chat langsung ke nomor resmi:{' '}
                      <a
                        href="https://wa.me/6285852289466"
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent-cognac font-semibold underline"
                      >
                        +62 858-5228-9466
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF8F5]">
                  <span className="w-7 h-7 rounded-full bg-accent-cognac text-white font-mono text-xs flex items-center justify-center font-bold shrink-0">
                    2
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-neutral-900">Sertakan Bukti &amp; Kartu Garansi</div>
                    <p className="text-xs text-neutral-600 font-light mt-0.5">
                      Kirimkan foto/video bagian yang membutuhkan perbaikan beserta foto Kartu Garansi Fisik Anda.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF8F5]">
                  <span className="w-7 h-7 rounded-full bg-accent-cognac text-white font-mono text-xs flex items-center justify-center font-bold shrink-0">
                    3
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-neutral-900">Kirimkan Produk ke Workshop</div>
                    <p className="text-xs text-neutral-600 font-light mt-0.5">
                      Kirim produk ke Workshop Resmi CV Reven Kreatif Industri di Bululawang, Malang.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF8F5]">
                  <span className="w-7 h-7 rounded-full bg-accent-cognac text-white font-mono text-xs flex items-center justify-center font-bold shrink-0">
                    4
                  </span>
                  <div>
                    <div className="text-xs font-semibold text-neutral-900">Servis Tangan Artisan &amp; Kirim Kembali</div>
                    <p className="text-xs text-neutral-600 font-light mt-0.5">
                      Tim artisan kami memperbaiki jahitan/hardware dan mengirimkan kembali produk sempurna ke alamat Anda.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {handle === 'hubungi-kami' && (
          <div className="space-y-12">
            <div className="p-7 sm:p-12 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-4">
              <p className="font-serif text-xl sm:text-2xl text-neutral-900 leading-relaxed font-normal">
                Ada pertanyaan seputar produk, perawatan bahan kulit, klaim garansi, atau pemesanan kustom korporat? Tim resmi kami siap melayani Anda.
              </p>
            </div>

            {/* 4 Dedicated WhatsApp Channels */}
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 mb-6">
                Saluran WhatsApp Layanan Pelanggan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <a
                  href="https://wa.me/6281233445636"
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-accent-cognac shadow-xs transition-all flex items-start justify-between group"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-cognac uppercase tracking-wider font-semibold">
                      Model &amp; Stok
                    </span>
                    <h4 className="font-semibold text-sm text-neutral-900 group-hover:text-accent-cognac transition-colors">
                      Konsultasi Produk 1
                    </h4>
                    <p className="text-xs text-neutral-500 font-light font-mono">
                      +62 812-3344-5636
                    </p>
                  </div>
                  <MessageCircle className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href="https://wa.me/6281360020852"
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-accent-cognac shadow-xs transition-all flex items-start justify-between group"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-cognac uppercase tracking-wider font-semibold">
                      Spesifikasi &amp; Ukuran
                    </span>
                    <h4 className="font-semibold text-sm text-neutral-900 group-hover:text-accent-cognac transition-colors">
                      Konsultasi Produk 2
                    </h4>
                    <p className="text-xs text-neutral-500 font-light font-mono">
                      +62 813-6002-0852
                    </p>
                  </div>
                  <MessageCircle className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href="https://wa.me/6288295894822"
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-accent-cognac shadow-xs transition-all flex items-start justify-between group"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-cognac uppercase tracking-wider font-semibold">
                      Korporat &amp; B2B
                    </span>
                    <h4 className="font-semibold text-sm text-neutral-900 group-hover:text-accent-cognac transition-colors">
                      Pemesanan Custom / Souvenir
                    </h4>
                    <p className="text-xs text-neutral-500 font-light font-mono">
                      +62 882-9589-4822
                    </p>
                  </div>
                  <MessageCircle className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href="https://wa.me/6285852289466"
                  target="_blank"
                  rel="noreferrer"
                  className="p-6 rounded-2xl bg-white border border-black/[0.06] hover:border-accent-cognac shadow-xs transition-all flex items-start justify-between group"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-cognac uppercase tracking-wider font-semibold">
                      Klaim &amp; Servis
                    </span>
                    <h4 className="font-semibold text-sm text-neutral-900 group-hover:text-accent-cognac transition-colors">
                      Layanan Garansi 1 Tahun
                    </h4>
                    <p className="text-xs text-neutral-500 font-light font-mono">
                      +62 858-5228-9466
                    </p>
                  </div>
                  <MessageCircle className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

            {/* Workshop Address & Operational Hours */}
            <div className="p-7 sm:p-10 rounded-3xl bg-white border border-black/[0.06] shadow-xs space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                Kantor &amp; Workshop Resmi
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-neutral-600 font-light leading-relaxed">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-semibold">
                    <MapPin className="w-4 h-4 text-accent-cognac" />
                    <span>CV Reven Kreatif Industri</span>
                  </div>
                  <p>
                    Jl. Pahlawan I No. 90, Dusun Krajan RT 04 / RW 02, Desa Karangrejo, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171, Indonesia.
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#C29B4A]/10 text-accent-cognac font-medium hover:bg-[#C29B4A]/20 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Petunjuk Arah Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-neutral-900 block">Jam Operasional:</span>
                      <span>Senin – Sabtu: 08.00 – 17.00 WIB (Minggu &amp; Libur Nasional Tutup)</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                    <div>
                      <span className="font-medium text-neutral-900 block">Email Resmi:</span>
                      <a href="mailto:revenleather@gmail.com" className="underline hover:text-neutral-900">
                        revenleather@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Generic Page Fallback */}
        {body && !['tentang-kami', 'kisah-kami', 'keahlian-dan-material', 'garansi-resmi', 'hubungi-kami'].includes(handle) && (
          <div className="bg-white p-6 sm:p-10 md:p-12 rounded-3xl border border-black/[0.06] shadow-xs">
            <div
              className="prose prose-neutral max-w-none leading-relaxed prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl prose-h3:text-xl prose-p:text-neutral-700"
              dangerouslySetInnerHTML={{__html: body}}
            />
          </div>
        )}

        {/* Trust Badges Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-black/[0.06] text-center">
          <div className="p-4 bg-white rounded-2xl border border-black/[0.05] shadow-xs">
            <Award className="w-5 h-5 text-[#C29B4A] mx-auto mb-2" />
            <div className="font-serif text-xs font-semibold text-neutral-900">100% Kulit Asli</div>
            <div className="text-[11px] text-neutral-500 mt-0.5 font-light">Garansi Keaslian 10x</div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-black/[0.05] shadow-xs">
            <ShieldCheck className="w-5 h-5 text-[#C29B4A] mx-auto mb-2" />
            <div className="font-serif text-xs font-semibold text-neutral-900">Garansi 1 Tahun</div>
            <div className="text-[11px] text-neutral-500 mt-0.5 font-light">Kartu Fisik Servis Gratis</div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-black/[0.05] shadow-xs">
            <Truck className="w-5 h-5 text-[#C29B4A] mx-auto mb-2" />
            <div className="font-serif text-xs font-semibold text-neutral-900">Kirim Seluruh RI</div>
            <div className="text-[11px] text-neutral-500 mt-0.5 font-light">Asuransi Pengiriman Aman</div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-black/[0.05] shadow-xs">
            <MessageCircle className="w-5 h-5 text-[#C29B4A] mx-auto mb-2" />
            <div className="font-serif text-xs font-semibold text-neutral-900">Layanan WhatsApp</div>
            <div className="text-[11px] text-neutral-500 mt-0.5 font-light">Konsultasi Responsif</div>
          </div>
        </div>

        {/* Bottom CTA to Catalog */}
        <div className="mt-10 p-7 md:p-10 bg-[#0E0C0A] text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="text-center sm:text-left space-y-1.5">
            <div className="font-serif text-xl sm:text-2xl font-normal text-[#C29B4A]">
              Jelajahi Karya Kulit Asli Nusantara
            </div>
            <div className="text-xs text-neutral-400 font-light max-w-md">
              Temukan tas selempang, clutch, dompet, ransel, dan aksesoris kulit berkarakter tangguh bergaransi resmi 1 tahun.
            </div>
          </div>
          <Link
            to="/collections/all"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent-cognac hover:bg-[#783915] text-white rounded-full text-xs font-medium tracking-wider uppercase transition-colors shrink-0 shadow-lg"
          >
            <span>Katalog Produk</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
