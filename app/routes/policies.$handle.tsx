import React from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {ShieldCheck} from 'lucide-react';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `${data?.title || 'Kebijakan'} - Reven Leather`},
    {name: 'description', content: 'Kebijakan resmi dan syarat layanan Reven Leather.'},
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
        '<p>Reven Leather sangat menghormati dan menjaga kerahasiaan data pribadi pelanggan kami. Informasi yang Anda berikan hanya digunakan untuk pemrosesan pengiriman pesanan dan layanan purna jual.</p>';
    } else if (handle === 'syarat-ketentuan' || handle === 'terms-of-service') {
      title = shop?.termsOfService?.title || 'Syarat dan Ketentuan Layanan';
      body =
        shop?.termsOfService?.body ||
        '<p>Dengan melakukan pemesanan di Reven Leather, Anda menyetujui seluruh ketentuan layanan, garansi resmi 1 tahun, dan proses pengiriman yang berlaku.</p>';
    } else if (handle === 'kebijakan-pengembalian' || handle === 'refund-policy') {
      title = shop?.refundPolicy?.title || 'Kebijakan Pengembalian & Garansi';
      body =
        shop?.refundPolicy?.body ||
        '<p>Kami menyediakan jaminan garansi uang kembali 100% jika produk terbukti bukan kulit sapi asli. Untuk cacat produksi, pelanggan berhak mendapatkan penukaran unit baru dalam 7 hari sejak produk diterima.</p>';
    }
  } catch (e) {
    console.error(e);
  }

  return {title, body, handle};
}

export default function PolicyRoute() {
  const {title, body} = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-canvas py-12 md:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-full bg-surface-elevated border border-border-subtle flex items-center justify-center mx-auto mb-4 text-accent-cognac">
            <ShieldCheck className="w-6 h-6" />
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
