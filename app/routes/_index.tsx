import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData} from 'react-router';
import {HeroBanner} from '~/components/home/HeroBanner';
import {CollectionsGrid} from '~/components/home/CollectionsGrid';
import {BestsellerTabs} from '~/components/home/BestsellerTabs';
import {ScrollingHeroImages} from '~/components/home/ScrollingHeroImages';
import {TrustBento} from '~/components/home/TrustBento';
import {PatinaShowcase} from '~/components/home/PatinaShowcase';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateOrganizationSchema, generateWebSiteSchema} from '~/lib/seo';
import {getBaseUrl, getHreflangLinks} from '~/lib/domain';
import {localizeProducts} from '~/lib/pricing';
import type {ProductCardFragment} from 'storefrontapi.generated';
import heroPosterUrl from '~/assets/videos/reven-hero-bg-poster.webp?url';
import heroPosterMobileUrl from '~/assets/videos/reven-hero-bg-poster-mobile.webp?url';

export function links() {
  return [
    {
      rel: 'preload',
      as: 'image',
      href: heroPosterMobileUrl,
      imageSrcSet: `${heroPosterMobileUrl} 800w, ${heroPosterUrl} 1600w`,
      imageSizes: '(max-width: 767px) 420px, 100vw',
      type: 'image/webp',
      fetchPriority: 'high' as const,
    },
  ];
}

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const isID = data?.locale?.country === 'ID' || data?.locale?.language === 'ID';
  const isAR = data?.locale?.language === 'AR';

  const title = isID
    ? 'Reven Leather - Karya Kulit Sapi Asli Berkualitas Indonesia'
    : isAR
      ? 'ريفين ليزر - منتجات جلدية طبيعية فاخرة يدوية الصنع من الجلد'
      : 'Reven Leather - Handcrafted 100% Full-Grain Leather Goods';

  const description = isID
    ? 'Karya tas, dompet, ransel, dan aksesoris kulit sapi asli 100% full-grain buatan tangan pengrajin Malang. Dilengkapi garansi resmi pengrajin 1 tahun.'
    : isAR
      ? 'صناع الحقائب والمحافظ والإكسسوارات الفاخرة المصنوعة يدوياً من الجلد الطبيعي الأصلي 100% في مالانج بإندونيسيا مع ضمان الحرفي المعتمد لمدة عام كامل.'
      : 'Handcrafted 100% full-grain cowhide leather bags, wallets, backpacks, and accessories by Reven Leather. Backed by an official 1-year craftsman warranty.';

  const canonicalUrl = getBaseUrl(undefined, data?.locale?.country, data?.locale?.language);
  const ogImage = `${canonicalUrl}/logo.webp`;

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    ...getHreflangLinks('/'),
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
    {property: 'og:image:alt', content: title},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: isID ? 'id_ID' : isAR ? 'ar_AR' : 'en_US'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: ogImage},
    {name: 'twitter:image:alt', content: title},
    {name: 'author', content: 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

const HOME_QUERY = `#graphql
  query HomeData($country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    products(first: 4, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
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
    cache: storefront.CacheLong(),
  });

  return {
    products: localizeProducts(
      (data?.products?.nodes || []) as ProductCardFragment[],
      storefront.i18n.country,
    ),
    locale: storefront.i18n,
  };
}

export default function IndexRoute() {
  const {products, locale} = useLoaderData<typeof loader>();
  const baseUrl = getBaseUrl(undefined, locale?.country, locale?.language);

  return (
    <div className="flex flex-col w-full">
      <StructuredData
        schema={[
          generateOrganizationSchema(baseUrl) as any,
          generateWebSiteSchema(baseUrl) as any,
        ]}
      />
      <HeroBanner />
      <CollectionsGrid />
      <BestsellerTabs products={products} />
      <ScrollingHeroImages />
      <TrustBento />
      <PatinaShowcase />
    </div>
  );
}
