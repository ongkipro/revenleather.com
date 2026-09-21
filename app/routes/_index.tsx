import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {HeroBanner} from '~/components/home/HeroBanner';
import {CollectionsGrid} from '~/components/home/CollectionsGrid';
import {BestsellerTabs} from '~/components/home/BestsellerTabs';
import {CraftsmanshipSection} from '~/components/home/CraftsmanshipSection';
import {TrustBento} from '~/components/home/TrustBento';
import {PatinaShowcase} from '~/components/home/PatinaShowcase';
import {JournalSection} from '~/components/home/JournalSection';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateOrganizationSchema} from '~/lib/seo';
import type {ProductCardFragment} from 'storefrontapi.generated';
import type {ArticleItem} from '~/components/home/JournalSection';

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

const HOME_QUERY = `#graphql
  query HomeData($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 16, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
    blog(handle: "jurnal") {
      id
      title
      handle
      articles(first: 3, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          id
          title
          handle
          publishedAt
          excerpt
          tags
          image {
            id
            url
            altText
            width
            height
          }
          authorV2 {
            name
          }
        }
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({context}: LoaderFunctionArgs) {
  const {storefront} = context;

  const data = await storefront.query(HOME_QUERY, {
    variables: {
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
  });

  return {
    products: (data?.products?.nodes || []) as ProductCardFragment[],
    articles: (data?.blog?.articles?.nodes || []) as ArticleItem[],
    blogHandle: data?.blog?.handle || 'jurnal',
  };
}

export default function IndexRoute() {
  const {products, articles, blogHandle} = useLoaderData<typeof loader>();

  return (
    <div className="flex flex-col w-full">
      <StructuredData schema={generateOrganizationSchema() as any} />
      <HeroBanner />
      <CollectionsGrid />
      <BestsellerTabs products={products} />
      <CraftsmanshipSection />
      <TrustBento />
      <PatinaShowcase />
      <JournalSection articles={articles} blogHandle={blogHandle} />
    </div>
  );
}
