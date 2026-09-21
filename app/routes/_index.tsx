import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {HeroBanner} from '~/components/home/HeroBanner';
import {CollectionsGrid} from '~/components/home/CollectionsGrid';
import {BestsellerTabs} from '~/components/home/BestsellerTabs';
import {CraftsmanshipSection} from '~/components/home/CraftsmanshipSection';
import {TrustBento} from '~/components/home/TrustBento';
import {PatinaShowcase} from '~/components/home/PatinaShowcase';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateOrganizationSchema} from '~/lib/seo';
import type {ProductCardFragment} from 'storefrontapi.generated';

export const meta: MetaFunction = () => {
  return [
    {title: 'Reven Leather - Handcrafted Genuine Leather Goods'},
    {
      name: 'description',
      content:
        'Koleksi tas, clutch, dompet, dan aksesoris 100% kulit sapi asli pilihan berkarakter tangguh dengan garansi servis resmi 1 tahun.',
    },
  ];
};

const HOME_PRODUCTS_QUERY = `#graphql
  query HomeProducts($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 16, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;

  const data = await storefront.query(HOME_PRODUCTS_QUERY, {
    variables: {
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
  });

  return {
    products: (data?.products?.nodes || []) as ProductCardFragment[],
  };
}

export default function IndexRoute() {
  const {products} = useLoaderData<typeof loader>();

  return (
    <div className="flex flex-col w-full">
      <StructuredData schema={generateOrganizationSchema() as any} />
      <HeroBanner />
      <CollectionsGrid />
      <BestsellerTabs products={products} />
      <CraftsmanshipSection />
      <TrustBento />
      <PatinaShowcase />
    </div>
  );
}
