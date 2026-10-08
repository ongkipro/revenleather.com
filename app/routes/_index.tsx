import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {HeroBanner} from '~/components/home/HeroBanner';
import {CollectionsGrid} from '~/components/home/CollectionsGrid';
import {BestsellerTabs} from '~/components/home/BestsellerTabs';
import {ScrollingHeroImages} from '~/components/home/ScrollingHeroImages';
import {TrustBento} from '~/components/home/TrustBento';
import {PatinaShowcase} from '~/components/home/PatinaShowcase';
import {JournalSection} from '~/components/home/JournalSection';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateOrganizationSchema, generateWebSiteSchema} from '~/lib/seo';
import type {ProductCardFragment} from 'storefrontapi.generated';
import type {ArticleItem} from '~/components/home/JournalSection';

export const meta: MetaFunction = () => {
  const title = 'Reven Leather - Handcrafted Full-Grain Leather Goods';
  const description =
    'Makers of handcrafted 100% full-grain cowhide leather bags, wallets, backpacks, and accessories. Built to endure with an official 1-year craftsman warranty. Free worldwide shipping over $85.';
  const canonicalUrl = 'https://revenleather.com';
  const ogImage =
    'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png';

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {
      name: 'robots',
      content:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    {
      name: 'googlebot',
      content:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:image', content: ogImage},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: 'en_US'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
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
      <StructuredData
        schema={[
          generateOrganizationSchema() as any,
          generateWebSiteSchema() as any,
        ]}
      />
      <HeroBanner />
      <CollectionsGrid />
      <BestsellerTabs products={products} />
      <ScrollingHeroImages />
      <TrustBento />
      <PatinaShowcase />
      <JournalSection articles={articles} blogHandle={blogHandle} />
    </div>
  );
}
