import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {ShieldCheck, Award, Sparkles} from 'lucide-react';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `${data?.title || 'Halaman'} - Reven Leather`},
    {name: 'description', content: 'Informasi resmi dari Reven Leather.'},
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

  let title = 'Tentang Reven Leather';
  let body = '';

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
    }
  } catch (e) {
    console.error(e);
  }

  // Curated editorial fallbacks for standard pages
  if (handle === 'tentang-kami') {
    title = 'Tentang Reven Leather';
    body = `
      <p>Reven Leather didirikan dengan satu filosofi teguh: menciptakan mahakarya kerajinan kulit sapi asli Indonesia berkualitas standar internasional tanpa kompromi.</p>
      <p>Setiap lembar kulit sapi yang kami gunakan dipilih secara cermat dari penyamak kulit terbaik, dipotong secara presisi, dan dijahit dengan dedikasi tinggi oleh para artisan lokal berpengalaman. Kami meyakini bahwa produk kulit asli bukan sekadar aksesoris, melainkan investasi jangka panjang yang merefleksikan karakter tangguh dan karisma penggunanya.</p>
    `;
  } else if (handle === 'garansi-resmi') {
    title = 'Ketentuan Garansi Resmi 1 Tahun';
    body = `
      <p>Kami menjamin seluruh produk Reven Leather terbuat dari 100% kulit sapi asli pilihan. Jika terbukti bukan kulit asli, kami memberikan garansi uang kembali 100%.</p>
      <p>Selain jaminan keaslian bahan, setiap produk dilindungi Garansi Resmi 1 Tahun untuk perbaikan jahitan lepas, resleting macet/rusak, dan kerusakan aksesoris logam. Kami siap melayani perbaikan tanpa biaya melalui Customer Care resmi kami.</p>
    `;
  }

  return {title, body, handle};
}

export default function PageRoute() {
  const {title, body} = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-canvas py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-full bg-accent-cognac/10 text-accent-cognac flex items-center justify-center mx-auto mb-4">
            <Award className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-text-primary font-normal">
            {title}
          </h1>
        </div>

        <div
          className="prose prose-sm sm:prose text-text-secondary max-w-none leading-relaxed bg-surface p-6 sm:p-10 rounded-2xl border border-border-subtle shadow-xs space-y-4"
          dangerouslySetInnerHTML={{__html: body}}
        />
      </div>
    </div>
  );
}
