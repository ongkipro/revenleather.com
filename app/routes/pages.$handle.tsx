import React, {useState} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Link} from 'react-router';
import {
  Home,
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
  ExternalLink,
  Quote,
  Plus,
  Minus,
  Check,
  PackageCheck,
  Flame,
  Droplets,
  Wind,
  SunMedium,
  PenTool,
  Briefcase,
} from 'lucide-react';

import {StructuredData} from '~/components/seo/StructuredData';
import {generateBreadcrumbSchema, generateWebPageSchema} from '~/lib/seo';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const handle = data?.handle || '';
  const rawTitle = data?.title || 'Halaman';
  const title = data?.seo?.title || `${rawTitle} - Reven Leather`;
  const description =
    data?.seo?.description ||
    'Pusat kerajinan produk 100% kulit sapi asli Indonesia bergaransi resmi 1 tahun dari Reven Leather.';
  const canonicalUrl = `https://revenleather.com/pages/${handle}`;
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
    title = 'Material & Keahlian';
    seo = {
      title: 'Material & Keahlian Kulit Sapi Asli - Reven Leather',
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
  } else if (handle === 'perawatan-kulit') {
    title = 'Perawatan Kulit';
    seo = {
      title: 'Panduan Cara Merawat Produk Kulit Asli - Reven Leather',
      description:
        'Panduan lengkap merawat tas, dompet, dan aksesoris kulit asli Crazy Horse, Pull-Up, dan Nappa agar awet, bebas jamur, dan semakin menawan alami.',
    };
  } else if (handle === 'faq') {
    title = 'Pertanyaan Umum';
    seo = {
      title: 'Pertanyaan Umum Seputar Belanja & Garansi - Reven Leather',
      description:
        'Temukan jawaban lengkap seputar keaslian 100% kulit sapi, metode pembayaran, kurir pengiriman, layanan grafir nama, hingga klaim garansi resmi.',
    };
  } else if (handle === 'layanan-kustom') {
    title = 'Layanan Kustom';
    seo = {
      title: 'Layanan Kustom Grafir & Souvenir Kulit B2B - Reven Leather',
      description:
        'Layanan kustom grafir laser nama dan produksi pesanan korporat souvenir kulit asli berkualitas untuk merchandise instansi dengan standar pengrajin Malang.',
    };
  } else if (handle === 'pengiriman') {
    title = 'Pengiriman';
    seo = {
      title: 'Informasi Pengiriman & Jadwal Kurir Toko - Reven Leather',
      description:
        'Informasi lengkap jadwal pengiriman, ekspedisi rekanan (JNE, SiCepat, J&T), estimasi tiba dari Malang, proteksi paket aman, dan ketentuan COD.',
    };
  }

  return {title, body, handle, seo};
}

export default function PageRoute() {
  const {title, body, handle, seo} = useLoaderData<typeof loader>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const getPageKicker = () => {
    switch (handle) {
      case 'tentang-kami':
        return 'ATELIER BULULAWANG // EST. 2014';
      case 'kisah-kami':
        return 'JEJAK LANGKAH // SEBUAH IKHTIAR';
      case 'keahlian-dan-material':
        return 'KNOWLEDGE OF LEATHER // ANATOMI MATERIAL';
      case 'garansi-resmi':
        return 'KOMITMEN ATELIER // PURNA JUAL';
      case 'hubungi-kami':
        return 'ATELIER DIRECT // KONTAK RESMI';
      case 'perawatan-kulit':
        return 'LEATHER CARE // PANDUAN MERAWAT';
      case 'faq':
        return 'KNOWLEDGE BASE // PERTANYAAN UMUM';
      case 'layanan-kustom':
        return 'BESPOKE & CORPORATE // GRAFIR & B2B';
      case 'pengiriman':
        return 'LOGISTIK RESMI // EKSPEDISI';
      default:
        return 'REVEN LEATHER ATELIER';
    }
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Beranda', url: 'https://revenleather.com'},
    {name: title, url: `https://revenleather.com/pages/${handle}`},
  ]);
  const pageSchema = generateWebPageSchema({
    title,
    description: seo?.description || undefined,
    url: `https://revenleather.com/pages/${handle}`,
  });

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-12 sm:py-20 select-none">
      <StructuredData schema={[pageSchema as any, breadcrumbSchema as any]} />
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#8C867E] whitespace-nowrap overflow-hidden mb-8 sm:mb-12"
        >
          <Link
            to="/"
            className="text-[#8C867E] hover:text-[#8F4820] transition-colors duration-150 shrink-0 flex items-center justify-center p-0.5 rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C29B4A]"
            aria-label="Beranda"
            title="Beranda"
          >
            <Home className="w-3.5 h-3.5 stroke-[1.75]" />
          </Link>
          <ChevronRight className="w-3 h-3 text-[#C29B4A]/80 shrink-0" strokeWidth={1.75} />
          <span className="text-[#8C867E] shrink-0">Tentang Kami</span>
          <ChevronRight className="w-3 h-3 text-[#C29B4A]/80 shrink-0" strokeWidth={1.75} />
          <span className="text-[#1A1614] font-medium truncate min-w-0 flex-1">{title}</span>
        </nav>

        {/* Editorial Page Header - Pure Typography, No Frames */}
        <header className="mb-14 sm:mb-20 text-center sm:text-left border-b border-[#C29B4A]/25 pb-10 sm:pb-14">
          <div className="text-[11px] font-mono font-medium tracking-[0.28em] text-[#C29B4A] uppercase mb-4">
            {getPageKicker()}
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-neutral-900 font-normal tracking-tight leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 font-serif italic text-lg sm:text-2xl text-neutral-700 leading-relaxed max-w-2xl">
            {handle === 'tentang-kami' &&
              'Dedikasi mengolah 100% lembaran kulit sapi asli Nusantara menjadi instrumen harian pria berkarakter.'}
            {handle === 'kisah-kami' &&
              'Sebuah perjalanan dari bilik warnet Bululawang 2014 memulangkan puluhan perajin perantau ke desa.'}
            {handle === 'keahlian-dan-material' &&
              'Mengenal jiwa tiga karakter kulit sapi alami pilihan: Crazy Horse, Pull-Up, dan Nappa.'}
            {handle === 'garansi-resmi' &&
              'Jaminan keaslian 10x lipat dan kartu garansi fisik 1 tahun untuk setiap jahitan dan logam pengerjaan.'}
            {handle === 'hubungi-kami' &&
              'Saluran langsung ke workshop kami di Malang untuk konsultasi produk, kustom, dan purna jual.'}
            {handle === 'perawatan-kulit' &&
              'Panduan menjaga kelembutan serat, aroma alami, dan kilau patina klasik kulit sapi asli tropis.'}
            {handle === 'faq' &&
              'Jawaban transparan seputar keaslian kulit, cara order, garansi, grafir kustom, dan pengiriman.'}
            {handle === 'layanan-kustom' &&
              'Personalisasi grafir laser nama dan produksi pesanan souvenir kulit instansi berkualitas tinggi.'}
            {handle === 'pengiriman' &&
              'Informasi pengemasan aman, jadwal ekspedisi rekanan, dan perlindungan asuransi paket.'}
          </p>
        </header>

        {/* 1. TENTANG KAMI */}
        {handle === 'tentang-kami' && (
          <article className="space-y-16 sm:space-y-20">
            {/* Manifesto Paragraph */}
            <section className="space-y-6">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Di tengah maraknya produk kulit sintetis yang lekas terkelupas dan mencemari lingkungan,{' '}
                <strong className="font-medium text-neutral-900">Reven Leather</strong> lahir dari sebuah keyakinan teguh: pria berkarakter layak memiliki instrumen harian yang jujur pada materialnya, kokoh, dan bertambah bernilai seiring berjalannya waktu.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Bernaung di bawah <strong>CV Reven Kreatif Industri</strong> di Desa Karangrejo, Kecamatan Bululawang, Kabupaten Malang, Jawa Timur, kami mengabdikan seluruh proses pengerjaan untuk mengolah 100% lembaran kulit sapi asli kualitas terbaik tanpa oplosan sintetis.
              </p>
            </section>

            {/* 3 Value Pillars - Flat Editorial Columns */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                TIGA PRINSIP UTAMA // PILAR BRAND
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                <div className="space-y-3">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A]/80 font-light">
                    01
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900">
                    100% Kulit Sapi Asli
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Murni lembaran kulit sapi alami grade pilihan. Kami menolak penggunaan kulit sintetis PU, PVC, atau imitasi yang mudah getas dan pecah.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A]/80 font-light">
                    02
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900">
                    Perajin Lokal Berdaya
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Diproduksi langsung oleh tangan-tangan terampil artisan lokal Bululawang dan Dampit, Malang Raya, menghidupkan kemandirian ekonomi desa.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="font-serif text-3xl sm:text-4xl text-[#C29B4A]/80 font-light">
                    03
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900">
                    Evolusi Patina Alami
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    <em>More Than Leather, It’s Character</em>. Seiring pemakaian, kulit menyerap minyak alami tangan dan menumbuhkan kilau patina antik yang unik bagi pemiliknya.
                  </p>
                </div>
              </div>
            </section>

            {/* Dedication Statistics - Flat Atelier Registry */}
            <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold mb-8">
                CATATAN JEJAK // DEDIKASI NYATA
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    2014
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Tahun Berdiri
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Berawal dari bilik warnet desa Bululawang
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    100%
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Kulit Sapi Murni
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Jaminan garansi uang kembali 10x lipat
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    1 Tahun
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Garansi Servis
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Kartu fisik resmi reparasi gratis
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-serif text-4xl sm:text-5xl text-neutral-900 font-normal">
                    6 Negara
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#C29B4A]">
                    Pasar Ekspor
                  </div>
                  <div className="text-xs text-neutral-500 font-light">
                    Karya Nusantara ke Asia Tenggara &amp; Timur
                  </div>
                </div>
              </div>
            </section>

            {/* Standar Mutu Detail */}
            <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                Standar Pengerjaan Tanpa Kompromi
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Ketahanan konstruksi adalah tolok ukur utama kami. Setiap lembaran dijahit menggunakan benang nilon berpilin lapis lilin (<em>waxed thread</em>) anti-putus yang tahan kelembapan tropis. Ritsleting menggunakan paduan logam kuningan anti-karat berstandar ekspor, dan tepian kulit dihaluskan secara bertahap dengan segel lilin lebah murni (<em>beeswax burnish</em>).
              </p>
            </section>
          </article>
        )}

        {/* 2. KISAH KAMI */}
        {handle === 'kisah-kami' && (
          <article className="space-y-16 sm:space-y-20">
            {/* Story Lede */}
            <section className="space-y-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                Sebuah Ikhtiar dari Bululawang
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                Tahun 2014, di sebuah sudut gang kecil di Bululawang, Kabupaten Malang, <strong>Galih Tri Pamungkas</strong> (usia 20 tahun) bersama sepupunya <strong>Fajar Teguh Pribadi</strong> mengamati keprihatinan bersama: banyak perajin kulit tradisional di kampung halaman mereka kehilangan pesanan dan terpaksa merantau ke luar pulau demi menafkahi keluarga.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Tanpa modal uang tunai, mereka memulai dari hal paling mendasar: meminjam contoh dompet kulit dari perajin setempat, memotretnya di teras rumah beralas kayu dengan kamera ponsel seadanya, lalu menyewa bilik warnet malam hari untuk memperkenalkan karya tersebut ke pasar digital Nusantara.
              </p>
            </section>

            {/* Founder Quote - Flat Editorial Pull Quote */}
            <section className="border-y border-[#C29B4A]/30 py-8 sm:py-12 my-10 space-y-4">
              <Quote className="w-8 h-8 text-[#C29B4A]/50" />
              <p className="font-serif italic text-xl sm:text-2xl md:text-3xl text-neutral-900 leading-relaxed font-normal">
                “Kami tidak memulai dengan pabrik megah. Kami memulai dengan sepeda motor tua yang mengangkut paket satu per satu ke agen ekspedisi di malam hari, dengan sebuah janji sederhana pada perajin: bahwa karya tangan mereka berharga dan dicari orang.”
              </p>
              <div className="text-xs font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase pt-2">
                — Galih Tri Pamungkas, Pendiri Reven Leather
              </div>
            </section>

            {/* Timeline - Flat Vertical Editorial List */}
            <section className="space-y-10">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                TONGGAK PERJALANAN // KRONIK ATELIER
              </div>
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 border-b border-[#E8E2D8]">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#C29B4A] tracking-wider">
                    2014
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Langkah Pertama di Bilik Warnet
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Bermodalkan kamera ponsel dan tekad mandiri di Bululawang, mempromosikan hasil karya perajin lokal ke seluruh penjuru Nusantara.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 border-b border-[#E8E2D8]">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#C29B4A] tracking-wider">
                    2016
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Memulangkan Perajin Perantau
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Pesanan mulai stabil. Puluhan perajin yang merantau ke luar daerah dipulangkan agar bisa berkarya secara mandiri di desa sendiri dekat keluarga tercinta.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-8 border-b border-[#E8E2D8]">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#C29B4A] tracking-wider">
                    2019
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Badan Hukum &amp; Workshop Mandiri
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Meresmikan badan hukum CV Reven Kreatif Industri dan mendirikan workshop terpadu di Desa Karangrejo, Bululawang.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8">
                  <div className="md:col-span-3 font-mono text-sm font-semibold text-[#8F4820] tracking-wider">
                    SEKARANG
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900">
                      Menembus Pasar Internasional
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                      Memberdayakan puluhan artisan lokal serta melayani pengiriman ekspor ke Malaysia, Singapura, Thailand, Brunei, dan China.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 3. MATERIAL & KEAHLIAN */}
        {handle === 'keahlian-dan-material' && (
          <article className="space-y-16 sm:space-y-20">
            {/* Lede Philosophy */}
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Kulit sapi asli adalah material organik yang bernyawa. Setiap lembarannya memiliki sidik jari alam—kerutan alami, pori-pori bernapas, dan kepadatan serat yang tidak akan pernah bisa ditiru oleh pabrik plastik sintetis manapun.
              </p>
            </section>

            {/* 3 Leather Types - Flat Editorial Columns */}
            <section className="space-y-10 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                TIGA KARAKTER KULIT UTAMA // ATELIER SELECTION
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase block">
                    IKONIK &amp; VINTAGE
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-neutral-900">
                    Crazy Horse Leather
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Diresapi lapisan lilin alami (<em>micro-wax</em>) melalui penyamakan panas. Menghasilkan efek goresan vintage dramatis yang memudar saat diusap, serta membentuk lapisan kilau patina antik yang unik seiring waktu.
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase block">
                    LENTUR &amp; DINAMIS
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-neutral-900">
                    Pull-Up Leather
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Diolah dengan minyak alami khusus menghasilkan tekstur luar biasa lentur (<em>supple</em>). Ketika ditekuk, warnanya berpendar lebih cerah sebelum kembali ke rona asli, menciptakan kedalaman warna yang hidup.
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-medium text-[#C29B4A] tracking-[0.2em] uppercase block">
                    HALUS &amp; FORMAL
                  </span>
                  <h2 className="font-serif text-2xl font-normal text-neutral-900">
                    Nappa &amp; Milled Leather
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Diproses melalui drum penyamakan berputar untuk menonjolkan tekstur butiran (<em>grain</em>) alami tanpa polesan berlebih. Menghadirkan karakter lembut dan berwibawa untuk gaya formal eksekutif.
                  </p>
                </div>
              </div>
            </section>

            {/* Presisi Konstruksi - Flat Specification List */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                ANATOMI KETAHANAN // STANDAR PRODUKSI
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-neutral-900 font-normal">
                    Benang Nilon Tugas Berat
                  </h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Benang nilon berpilin lapis lilin anti-putus yang tahan terhadap kelembapan tropis, air hujan, dan tarikan harian.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-neutral-900 font-normal">
                    Logam Kuningan Solid
                  </h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Ritsleting YKK original dan hardware paduan logam kuningan padat bersepuh antik yang tidak luntur atau berkarat.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-lg text-neutral-900 font-normal">
                    Hand-Burnished Edges
                  </h3>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Tepian potongan kulit dihaluskan bertahap dengan amplas mikro dan segel lilin lebah murni (<em>beeswax</em>).
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 4. GARANSI RESMI */}
        {handle === 'garansi-resmi' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Kepercayaan Anda adalah amanah kehormatan kami. Setiap produk yang diproduksi di workshop kami di Bululawang dilindungi komitmen purna jual yang nyata dan transparan.
              </p>
            </section>

            {/* 4 Guarantees - Flat Editorial Grid */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                EMPAT JAMINAN PERLINDUNGAN // RESMI REVEN
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Award className="w-4 h-4 text-[#C29B4A]" />
                    <span>Jaminan Keaslian 10x Lipat</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    100% Kulit Sapi Alami Murni
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Jika terbukti produk kami menggunakan bahan sintetis atau bukan kulit sapi asli, kami mengembalikan uang Anda 10x lipat tanpa berbelit.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-[#C29B4A]" />
                    <span>Kartu Garansi Fisik 1 Tahun</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Perbaikan Gratis Komponen Utama
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Perbaikan gratis atas kerusakan resleting, jahitan terlepas, dan kaitan logam selama 12 bulan penuh sejak tanggal pembelian.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#C29B4A]" />
                    <span>Cacat Pabrik Langsung Ganti</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Penggantian Unit Baru
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Bila paket tiba dalam kondisi cacat produksi, langsung kami kirimkan unit pengganti baru tanpa biaya tambahan sepeser pun.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Truck className="w-4 h-4 text-[#C29B4A]" />
                    <span>Proteksi Pengiriman Penuh</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Asuransi Pengiriman Aman
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Jaminan penggantian penuh jika pesanan Anda mengalami kendala kerusakan fisik atau hilang selama proses ekspedisi kurir.
                  </p>
                </div>
              </div>
            </section>

            {/* 4 Steps Claim - Flat Sequential Steps */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                PROSEDUR KLAIM // EMPAT TAHAPAN MUDAH
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    TAHAP 01
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    WhatsApp Layanan Garansi
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Hubungi nomor resmi:{' '}
                    <a
                      href="https://wa.me/6285852289466"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#8F4820] font-medium underline underline-offset-4"
                    >
                      +62 858-5228-9466
                    </a>
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    TAHAP 02
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Sertakan Bukti &amp; Kartu
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Kirimkan foto/video bagian yang membutuhkan perbaikan beserta foto Kartu Garansi Fisik Anda.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    TAHAP 03
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Kirim ke Workshop
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Kirim produk ke Workshop Resmi CV Reven Kreatif Industri di Bululawang, Malang.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="font-mono text-xs text-[#C29B4A] font-semibold">
                    TAHAP 04
                  </div>
                  <h4 className="font-serif text-base text-neutral-900 font-medium">
                    Servis &amp; Kirim Kembali
                  </h4>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Artisan kami memperbaiki jahitan/hardware dan mengirimkan kembali produk sempurna ke alamat Anda.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 5. HUBUNGI KAMI */}
        {handle === 'hubungi-kami' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Ada pertanyaan seputar produk, perawatan bahan kulit, klaim garansi, atau pemesanan kustom korporat? Tim pengrajin dan konsultan kami siap melayani Anda.
              </p>
            </section>

            {/* 4 WhatsApp Channels - Flat List */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                SALURAN WHATSAPP // KONSULTASI LANGSUNG
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
                <a
                  href="https://wa.me/6281233445636"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    MODEL &amp; KETERSEDIAAN
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Konsultasi Produk 1
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 812-3344-5636
                  </p>
                </a>

                <a
                  href="https://wa.me/6281360020852"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    SPESIFIKASI &amp; UKURAN
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Konsultasi Produk 2
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 813-6002-0852
                  </p>
                </a>

                <a
                  href="https://wa.me/6288295894822"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    KORPORAT &amp; B2B
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Pemesanan Custom / Souvenir
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 882-9589-4822
                  </p>
                </a>

                <a
                  href="https://wa.me/6285852289466"
                  target="_blank"
                  rel="noreferrer"
                  className="group block space-y-1.5 pb-6 border-b border-[#E8E2D8] hover:border-[#C29B4A] transition-colors"
                >
                  <span className="text-[10px] font-mono text-[#C29B4A] uppercase tracking-[0.2em] font-semibold">
                    KLAIM &amp; SERVIS
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors">
                      Layanan Garansi 1 Tahun
                    </h3>
                    <MessageCircle className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-neutral-500">
                    +62 858-5228-9466
                  </p>
                </a>
              </div>
            </section>

            {/* Workshop Address & Operating Hours - Flat Layout */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                KANTOR &amp; WORKSHOP RESMI // BULULAWANG
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                <div className="space-y-3">
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    CV Reven Kreatif Industri
                  </h3>
                  <p>
                    Jl. Pahlawan I No. 90, Dusun Krajan RT 04 / RW 02, Desa Karangrejo, Kec. Bululawang, Kabupaten Malang, Jawa Timur 65171, Indonesia.
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://maps.google.com/?q=CV+Reven+Kreatif+Industri+Bululawang+Malang"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#8F4820] font-medium underline underline-offset-4 hover:text-neutral-900 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#C29B4A]" />
                      <span>Petunjuk Arah Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-neutral-900 font-medium">
                      <Clock className="w-4 h-4 text-[#C29B4A]" />
                      <span>Jam Operasional Workshop</span>
                    </div>
                    <p className="pl-6 text-neutral-600">
                      Senin – Sabtu: 08.00 – 17.00 WIB<br />
                      <span className="text-neutral-400">Minggu &amp; Libur Nasional Tutup</span>
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-neutral-900 font-medium">
                      <Mail className="w-4 h-4 text-[#C29B4A]" />
                      <span>Email Korespondensi</span>
                    </div>
                    <p className="pl-6">
                      <a href="mailto:revenleather@gmail.com" className="text-[#8F4820] underline underline-offset-4">
                        revenleather@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 6. PERAWATAN KULIT */}
        {handle === 'perawatan-kulit' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Kulit sapi asli adalah material hidup yang akan menua bersama Anda. Dengan perawatan sederhana yang tepat, tas dan dompet Reven Leather Anda tidak hanya awet berpuluh tahun, namun akan memancarkan kilau patina antik yang tak ternilai harganya.
              </p>
            </section>

            {/* 4 Care Rules - Flat Editorial Grid */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                EMPAT KAIDAH RAWAT // ATELIER LEATHER CARE
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-12">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Droplets className="w-4 h-4 text-[#C29B4A]" />
                    <span>01 // Pembersihan Debu &amp; Keringat</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Gunakan Lap Mikrofiber Kering
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Bersihkan permukaan kulit secara berkala menggunakan kain mikrofiber atau spons kering. Jangan sekali-kali mencuci dengan deterjen, alkohol, atau tisu basah beralkohol yang dapat merusak minyak alami kulit.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#C29B4A]" />
                    <span>02 // Nutrisi Berkala (Balm)</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Oleskan Leather Conditioner Alami
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Setiap 3–6 bulan sekali, oleskan tipis balsam kulit (<em>leather balm / mink oil / beeswax</em>) untuk menjaga kelenturan serat dan mencegah kulit menjadi kering atau kaku di ruangan ber-AC.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Wind className="w-4 h-4 text-[#C29B4A]" />
                    <span>03 // Penanganan Terkena Hujan</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Keringkan Alami di Suhu Ruang
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Jika terkena air hujan, seka segera dengan kain kering lembut dan angin-anginkan di tempat teduh. Jangan pernah menjemur di bawah matahari terik langsung atau mengeringkannya dengan <em>hair dryer</em> panas.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <SunMedium className="w-4 h-4 text-[#C29B4A]" />
                    <span>04 // Penyimpanan Bebas Jamur</span>
                  </div>
                  <h3 className="font-serif text-xl text-neutral-900 font-normal">
                    Simpan dalam Dustbag Bernapas
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Simpan produk di tempat bersirkulasi udara baik menggunakan sarung kain (<em>dustbag</em>). Hindari kantong plastik tertutup rapat dan masukkan gel silika untuk menjaga kelembapan stabil di iklim tropis.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 7. FAQ (PERTANYAAN UMUM) */}
        {handle === 'faq' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Kumpulan informasi dan jawaban transparan seputar produk kulit sapi asli, garansi purna jual, metode pembayaran, hingga pesanan kustom di Reven Leather.
              </p>
            </section>

            {/* Flat FAQ List */}
            <section className="border-t border-[#E8E2D8] pt-12 sm:pt-16 space-y-8">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                PERTANYAAN TERPILIH // TANYA JAWAB ATELIER
              </div>

              <div className="space-y-6">
                {[
                  {
                    q: 'Bagaimana cara membuktikan keaslian 100% kulit sapi produk Reven?',
                    a: 'Kulit sapi asli Reven memiliki aroma khas penyamakan alami, pori-pori yang bernapas dan tidak seragam, serta lapisan serat suede di bagian dalam. Saat ditekuk (khusus pull-up), timbul gradasi warna cerah alami. Uji bakar sekilas juga membuktikan bahwa kulit asli tidak meleleh seperti plastik sintetis.',
                  },
                  {
                    q: 'Apa saja cakupan perlindungan Garansi Resmi 1 Tahun?',
                    a: 'Garansi resmi 1 tahun mencakup perbaikan gratis untuk jahitan yang terlepas, kerusakan kepala ritsleting (zipper), dan kaitan logam (hardware). Kartu garansi fisik kami sertakan di dalam setiap kotak paket pengiriman.',
                  },
                  {
                    q: 'Apakah bisa memesan grafir nama atau inisial sendiri?',
                    a: 'Sangat bisa. Kami menyediakan layanan grafir laser nama, inisial, maupun tanggal spesial pada produk dompet, clutch, tas, maupun id card holder untuk sentuhan personal yang eksklusif.',
                  },
                  {
                    q: 'Metode pembayaran apa saja yang diterima dan apakah bisa COD?',
                    a: 'Kami menerima transfer bank, QRIS, Virtual Account, dan pembayaran di tempat (COD) ke seluruh Indonesia melalui kurir rekanan terpercaya.',
                  },
                  {
                    q: 'Berapa lama estimasi pengiriman pesanan dari workshop Malang?',
                    a: 'Untuk wilayah Pulau Jawa dan Bali estimasi pengiriman 1–3 hari kerja. Untuk luar Pulau Jawa estimasi 2–5 hari kerja tergantung jangkauan ekspedisi kurir.',
                  },
                ].map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="border-b border-[#E8E2D8] pb-6">
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        className="w-full flex items-center justify-between text-left py-2 group focus:outline-none"
                      >
                        <h3 className="font-serif text-lg sm:text-xl text-neutral-900 group-hover:text-[#8F4820] transition-colors pr-4">
                          {item.q}
                        </h3>
                        <span className="text-[#C29B4A] shrink-0">
                          {isOpen ? (
                            <Minus className="w-5 h-5 stroke-[1.5]" />
                          ) : (
                            <Plus className="w-5 h-5 stroke-[1.5]" />
                          )}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed max-w-3xl">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </article>
        )}

        {/* 8. LAYANAN KUSTOM */}
        {handle === 'layanan-kustom' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Selain koleksi instrumen siap pakai, Reven Leather melayani personalisasi nama menggunakan laser presisi tinggi serta produksi massal souvenir kulit asli untuk korporat, BUMN, perbankan, dan instansi kedinasan.
              </p>
            </section>

            {/* 2 Custom Services - Flat Editorial Grid */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                DUA LAYANAN KUSTOM // PERSONALISASI &amp; B2B
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <PenTool className="w-4 h-4 text-[#C29B4A]" />
                    <span>01 // Personalisasi Satuan</span>
                  </div>
                  <h2 className="font-serif text-2xl text-neutral-900 font-normal">
                    Grafir Laser Nama &amp; Inisial
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Sempurnakan hadiah untuk orang terkasih atau jadikan instrumen harian Anda lebih personal. Dikerjakan dengan teknologi sinar laser mikron yang presisi tanpa merusak ketahanan serat kulit.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/products/grafir-nama"
                      className="inline-flex items-center gap-1.5 text-xs text-[#8F4820] font-medium underline underline-offset-4 hover:text-neutral-900"
                    >
                      <span>Lihat Produk Grafir Nama</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[#8F4820] font-mono text-xs font-semibold uppercase tracking-wider">
                    <Briefcase className="w-4 h-4 text-[#C29B4A]" />
                    <span>02 // Pengadaan Korporat B2B</span>
                  </div>
                  <h2 className="font-serif text-2xl text-neutral-900 font-normal">
                    Souvenir &amp; Merchandise Instansi
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                    Melayani pembuatan clutch eksekutif, id card holder, pouch seminar, dan binder agenda 100% kulit asli berlogo perusahaan dengan legalitas faktur pajak resmi (CV Reven Kreatif Industri).
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://wa.me/6288295894822"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#8F4820] font-medium underline underline-offset-4 hover:text-neutral-900"
                    >
                      <span>Hubungi Tim Spesialis B2B</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 9. PENGIRIMAN */}
        {handle === 'pengiriman' && (
          <article className="space-y-16 sm:space-y-20">
            <section className="space-y-4">
              <p className="text-base sm:text-xl text-neutral-800 font-light leading-relaxed">
                Setiap karya yang keluar dari workshop kami dikemas dengan standar perlindungan ketat, dilapisi pelindung benturan, serta dikirim menggunakan ekspedisi terpercaya bergaransi aman.
              </p>
            </section>

            {/* Logistics Specs - Flat Editorial List */}
            <section className="space-y-8 border-t border-[#E8E2D8] pt-12 sm:pt-16">
              <div className="text-[11px] font-mono tracking-[0.25em] text-[#C29B4A] uppercase font-semibold">
                PROTOKOL PENGIRIMAN // LOGISTIK WORKSHOP
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-medium">
                    <Clock className="w-4 h-4 text-[#C29B4A]" />
                    <span className="font-serif text-lg">Jadwal Kirim Harian</span>
                  </div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Pesanan yang terkonfirmasi sebelum pukul 15.00 WIB dikirim pada hari yang sama (Senin–Sabtu). Hari Minggu &amp; libur nasional libur.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-medium">
                    <Truck className="w-4 h-4 text-[#C29B4A]" />
                    <span className="font-serif text-lg">Ekspedisi Rekanan</span>
                  </div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Bekerja sama dengan ekspedisi resmi JNE, SiCepat, dan J&amp;T dengan nomor resi otomatis yang dapat dipantau 24/7.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-neutral-900 font-medium">
                    <PackageCheck className="w-4 h-4 text-[#C29B4A]" />
                    <span className="font-serif text-lg">Kemasan Eksklusif</span>
                  </div>
                  <p className="text-xs text-neutral-600 font-light leading-relaxed">
                    Setiap unit dilindungi kain pembungkus (<em>dustbag</em>), kotak kardus kokoh bersegel garansi resmi, dan lapisan luar tahan cuaca.
                  </p>
                </div>
              </div>
            </section>
          </article>
        )}

        {/* 10. CMS Generic Fallback Page */}
        {body &&
          ![
            'tentang-kami',
            'kisah-kami',
            'keahlian-dan-material',
            'garansi-resmi',
            'hubungi-kami',
            'perawatan-kulit',
            'faq',
            'layanan-kustom',
            'pengiriman',
          ].includes(handle) && (
            <div className="border-t border-[#E8E2D8] pt-10">
              <div
                className="prose prose-neutral max-w-none leading-relaxed prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl prose-h3:text-xl prose-p:text-neutral-700 prose-p:font-light"
                dangerouslySetInnerHTML={{__html: body}}
              />
            </div>
          )}

        {/* Editorial Trust Hallmarks - Flat Horizontal Line, No Cards */}
        <section className="mt-20 sm:mt-24 pt-10 sm:pt-14 border-t border-[#C29B4A]/25">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-left">
            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                JAMINAN KEASLIAN
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                100% Kulit Sapi Alami
              </div>
              <div className="text-xs text-neutral-500 font-light">
                Garansi uang kembali 10x
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                PURNA JUAL RESMI
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                Garansi Servis 1 Tahun
              </div>
              <div className="text-xs text-neutral-500 font-light">
                Kartu fisik reparasi gratis
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                PENGIRIMAN AMAN
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                Kirim Seluruh Nusantara
              </div>
              <div className="text-xs text-neutral-500 font-light">
                Proteksi asuransi penuh
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono tracking-[0.2em] text-[#C29B4A] uppercase font-semibold">
                LAYANAN ATELIER
              </div>
              <div className="font-serif text-base text-neutral-900 font-normal">
                WhatsApp Responsif
              </div>
              <div className="text-xs text-neutral-500 font-light">
                Konsultasi &amp; bantuan ramah
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Editorial Catalog Invitation - Flat Minimalist Luxury, No AI Box */}
        <section className="mt-16 sm:mt-20 pt-10 border-t border-[#E8E2D8] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1">
            <div className="font-serif italic text-xl sm:text-2xl text-neutral-900 font-normal">
              Dibuat dengan tangan, diwariskan dengan rasa.
            </div>
            <div className="text-xs text-neutral-500 font-light">
              Jelajahi seluruh karya kulit asli pilihan dari atelier Bululawang.
            </div>
          </div>
          <Link
            to="/collections/all"
            className="group inline-flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-[#1A1614] hover:text-[#8F4820] font-medium transition-colors shrink-0"
          >
            <span>Buka Katalog Koleksi</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
