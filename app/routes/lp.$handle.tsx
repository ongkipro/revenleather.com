import {lazy, Suspense, useEffect, useState} from 'react';
import {redirect, useLoaderData} from 'react-router';
import type {LoaderFunctionArgs, MetaFunction} from 'react-router';
import {Analytics} from '@shopify/hydrogen';
import {ArrowDown, ArrowRight, Plus} from 'lucide-react';
import logoUrl from '~/assets/logo-header-white.webp?url';
import type {BuyVariant} from '~/components/landing/BuySheet';
import {ProductAccordions} from '~/components/product/ProductAccordions';
import {GIFT_KEYS} from '~/components/product/ObjectionBadges';
import {Button} from '~/components/ui/Button';
import {Link} from '~/components/ui/LocaleLink';
import {calculateDiscount, formatMoney} from '~/lib/currency';
import {ENGRAVING_SECTION, EngravingShowcase} from '~/components/product/EngravingShowcase';
import {HeroGallery} from '~/components/landing/HeroGallery';
import {LandingIcon} from '~/components/landing/LandingIcon';
import {Reviews} from '~/components/landing/Reviews';
import {SaleCountdown} from '~/components/landing/SaleCountdown';
import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import {getLandingPage} from '~/lib/landing-content.server';
import {
  buildLandingDescription,
  buildLandingTitle,
  getLandingHelp,
  LANDING_LABELS,
  type LandingIconName,
} from '~/lib/landing-pages';
import {getBaseUrl, getBrandLogoUrl} from '~/lib/domain';
import {engravingOffer} from '~/lib/engraving';
import {getOgImageUrl} from '~/lib/images';
import {generateFaqSchema, generateProductSchema} from '~/lib/seo';
import {getShippingRule} from '~/lib/shipping';
import {StructuredData} from '~/components/seo/StructuredData';
import {throwMissing, throwOutage} from '~/lib/storefront-errors';
import {useUi} from '~/lib/ui-strings';

const BuySheet = lazy(() =>
  import('~/components/landing/BuySheet').then((m) => ({default: m.BuySheet})),
);

const LANDING_PRODUCT_QUERY = `#graphql
  query LandingProduct($handle: String!, $country: CountryCode, $language: LanguageCode)
  @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      title
      handle
      tags
      vendor
      availableForSale
      category {
        name
      }
      seo {
        title
        description
      }
      descriptionHtml
      images(first: 16) {
        nodes {
          url
        }
      }
      featuredImage {
        id
        url
        altText
      }
      variants(first: 40) {
        nodes {
          id
          title
          sku
          selectedOptions {
            name
            value
          }
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          image {
            id
            url
          }
        }
      }
      freeGift: metafield(namespace: "reven", key: "free_gift") {
        value
      }
      freeEngraving: metafield(namespace: "reven", key: "free_engraving") {
        value
      }
    }
  }
` as const;

export async function loader({params, request, context}: LoaderFunctionArgs) {
  const {storefront} = context;
  const handle = params.handle || '';
  // Ad click IDs must survive a redirect.
  const {search} = new URL(request.url);
  const isArabic = storefront.i18n.language === 'AR';
  const page = getLandingPage(handle, isArabic ? 'EN' : storefront.i18n.language);
  if (!page) throw redirect(`${isArabic ? '/ar' : ''}/products/${encodeURIComponent(handle)}${search}`);
  // Indonesian on .id, English on .com; there is no Arabic landing page.
  if (isArabic) throw redirect(`/lp/${handle}${search}`);

  const data = await storefront
    .query(LANDING_PRODUCT_QUERY, {
      variables: {handle, country: storefront.i18n.country, language: storefront.i18n.language},
      cache: storefront.CacheLong(),
    })
    .catch(throwOutage);
  if (!data?.product) throwMissing(data, 'Product not found');
  const {product} = data;
  // Landing pages offer engraving only where it is free.
  const engraving = engravingOffer(product) === 'free';
  return {page, now: Date.now(), product, engraving, country: storefront.i18n.country as string, language: storefront.i18n.language === 'ID' ? ('ID' as const) : ('EN' as const)};
}

const productUrl = ({product, country, language}: {product: {handle: string}; country: string; language: string}) =>
  `${getBaseUrl(undefined, country, language)}/products/${product.handle}`;

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data) return [{title: 'Reven Leather'}, {name: 'robots', content: 'noindex'}];
  const baseUrl = getBaseUrl(undefined, data.country, data.language);
  const canonicalUrl = productUrl(data);
  const rawTitle = data.product.title.replace(/^Reven\s+/i, '').trim();
  const warranty = data.page.box.some((item) => item.icon === 'warranty');
  const shown = data.product.variants.nodes[0];
  const shipping = shown ? getShippingRule(shown.price.currencyCode) : undefined;
  const freeShipping = Boolean(shipping && shown && Number(shown.price.amount) >= shipping.freeFrom);
  const title = buildLandingTitle({
    productTitle: rawTitle,
    leather: data.page.points[0],
    warranty,
    language: data.language,
  });
  const description = buildLandingDescription({
    lead: data.page.lead,
    engraving: data.engraving,
    warranty,
    freeShipping,
    language: data.language,
  });
  const rawOgImage =
    (/^https?:\/\//i.test(data.page.hero) ? data.page.hero : null) ||
    data.product.featuredImage?.url ||
    data.product.images.nodes[0]?.url ||
    getBrandLogoUrl(baseUrl);
  const ogImage = getOgImageUrl(rawOgImage);
  const ogImageAlt = (data.page.heroAlt || data.product.featuredImage?.altText || rawTitle).slice(0, 125);
  const isShopifyOg = ogImage.includes('cdn.shopify.com');
  const variantNumericId = shown?.id.split('/').pop();

  return [
    {title},
    {name: 'description', content: description},
    // Readable for search and AI, but the product page is the one to rank: same product, one address.
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:type', content: 'product'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:locale', content: data.language === 'ID' ? 'id_ID' : 'en_US'},
    {property: 'og:locale:alternate', content: data.language === 'ID' ? 'en_US' : 'id_ID'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:site_name', content: 'Reven Leather'},
    ...(ogImage
      ? [
          {property: 'og:image', content: ogImage},
          {property: 'og:image:secure_url', content: ogImage},
          ...(isShopifyOg
            ? [
                {property: 'og:image:type', content: 'image/jpeg'},
                {property: 'og:image:width', content: '1200'},
                {property: 'og:image:height', content: '630'},
              ]
            : []),
          {property: 'og:image:alt', content: ogImageAlt},
        ]
      : []),
    {property: 'product:brand', content: 'Reven Leather'},
    ...(shown
      ? [
          {property: 'product:price:amount', content: shown.price.amount},
          {property: 'product:price:currency', content: shown.price.currencyCode},
        ]
      : []),
    {property: 'product:availability', content: data.product.availableForSale ? 'in stock' : 'out of stock'},
    {property: 'product:condition', content: 'new'},
    ...(variantNumericId ? [{property: 'product:retailer_item_id', content: variantNumericId}] : []),
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    ...(ogImage
      ? [
          {name: 'twitter:image', content: ogImage},
          {name: 'twitter:image:alt', content: ogImageAlt},
        ]
      : []),
  ];
};

// The palette of page.revenleather.com. Space and background separate the parts, not rules.
// Sizes follow the column (cqw), not the screen.
const pad = 'px-[clamp(1rem,5cqw,1.5rem)]';
const kicker = 'text-xs font-bold uppercase tracking-[0.2em]';
const heading = 'mt-3 font-serif font-medium text-[clamp(1.75rem,8.4cqw,2.5rem)] leading-[1.08] tracking-[-0.015em] text-balance';
const espresso = 'bg-[#1A1411] text-[#F4EEE6]';
const caramel = 'text-[#E5A970]';
const walnut = 'text-[#8A5A3B]';

export default function LandingRoute() {
  const {page, now, product, engraving, country, language} = useLoaderData<typeof loader>();
  const t = LANDING_LABELS[language];
  const ui = useUi();
  const variants = product.variants.nodes;
  const [selected, setSelected] = useState<BuyVariant | null>(variants.length === 1 ? variants[0] : null);
  const [open, setOpen] = useState(false);
  const [hasOpenedSheet, setHasOpenedSheet] = useState(false);
  const openSheet = () => {
    setHasOpenedSheet(true);
    setOpen(true);
  };
  const [engrave, setEngrave] = useState(false);
  const [name, setName] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);

  // Hide the fixed buy bar while a text input has focus (iOS virtual keyboard).
  useEffect(() => {
    const isTextEntry = (el: EventTarget | null) =>
      el instanceof HTMLTextAreaElement ||
      (el instanceof HTMLInputElement &&
        !['checkbox', 'radio', 'button', 'submit', 'reset', 'range'].includes(el.type));
    const onFocusIn = (e: FocusEvent) => {
      if (isTextEntry(e.target)) setIsInputFocused(true);
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!isTextEntry(e.target)) return;
      queueMicrotask(() => setIsInputFocused(isTextEntry(document.activeElement)));
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  // Shopify answers in the currency and at the price of the buyer's market, as on the product page.
  const shown = selected ?? variants[0];
  const {currencyCode} = shown.price;
  const price = formatMoney(shown.price.amount, currencyCode);
  const discount = calculateDiscount(shown.price.amount, shown.compareAtPrice?.amount);
  const before = discount !== null && shown.compareAtPrice ? formatMoney(shown.compareAtPrice.amount, currencyCode) : null;
  const save = t.save.replace('{n}', String(discount));
  const title = product.title.replace(/^Reven\s+/i, '');
  const giftKey = GIFT_KEYS[product.freeGift?.value as keyof typeof GIFT_KEYS];
  const gift = giftKey ? ui[giftKey] : undefined;
  const [lead, ...features] = page.features.items;
  // Known in USD and IDR only; elsewhere the page states the general rule.
  const shipping = getShippingRule(currencyCode);
  const freeShipping = Boolean(shipping && Number(shown.price.amount) >= shipping.freeFrom);
  const warranty = page.box.some((item) => item.icon === 'warranty');
  const help = getLandingHelp(language, country, {freeShipping, engraving, warranty});
  const pointIcons: LandingIconName[] = ['hide', warranty ? 'warranty' : 'certificate', 'stitch'];
  const points = page.points.map((text, i) => ({icon: pointIcons[i], text}));
  // Colour and size together: "6 colors" would be wrong, and the sizes differ in price.
  const sized = shown.selectedOptions.length > 1;
  const priceVaries = !selected && variants.some((variant) => variant.price.amount !== shown.price.amount);
  if (freeShipping) points[2] = {icon: 'shipping', text: t.freeShipping};
  const questions = [...page.faq, ...help.faq];
  // Our own first photo replaces Shopify's, which shows the same scene.
  const photos = [page.hero, ...product.images.nodes.filter((_, i) => i !== (page.heroIndex ?? 0)).map((image) => image.url)];

  const bonus = gift && (
    <p className="ms-auto flex items-center gap-2.5 text-end">
      <span>
        <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#E6DDD2]">{t.bonus}</span>
        <span className="block mt-0.5 text-[0.8125rem] @min-[350px]:text-sm font-bold leading-tight text-balance">{gift}</span>
      </span>
      <LandingIcon name="gift" className={`hidden @min-[350px]:block w-8 h-8 ${caramel}`} />
    </p>
  );

  const url = productUrl({product, country, language});
  const schemaImages = [
    ...(/^https?:\/\//i.test(page.hero) ? [page.hero] : []),
    ...product.images.nodes.map((image) => image.url),
  ];
  const schema = generateProductSchema({
    title,
    description: product.seo.description || page.lead,
    url,
    images: schemaImages,
    productGroupId: product.id.split('/').pop() || product.handle,
    category: product.category?.name,
    material: page.points[0],
    country,
    shipping,
    variants: variants.map((variant) => ({
      sku: variant.sku,
      title: variant.title,
      price: Number(variant.price.amount),
      currency: variant.price.currencyCode,
      availableForSale: variant.availableForSale,
      url: `${url}?variant=${variant.id.split('/').pop()}`,
      image: variant.image?.url,
      color: variant.selectedOptions.find((option) => /^(colou?r|warna)$/i.test(option.name))?.value,
    })),
  });

  return (
    <div className="flex-1 bg-surface-elevated touch-manipulation">
      <StructuredData schema={[schema, generateFaqSchema(questions)]} />
      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: shown.price.amount,
              vendor: product.vendor,
              variantId: shown.id,
              variantTitle: shown.title,
              quantity: 1,
            },
          ],
        }}
      />

      <div data-landing="" className="@container mx-auto w-full max-w-[480px] min-h-full bg-canvas text-[#1A1411] overflow-x-clip">
        <header className={`relative ${espresso} pb-8`}>
          {/* Over the photo, as on page.revenleather.com. */}
          <Link to="/" className="absolute z-10 top-0 left-1/2 -translate-x-1/2 h-13 px-3 flex items-center gap-2.5 whitespace-nowrap">
            {/* The lower part of the file repeats the name; only the mark is shown. */}
            <img src={logoUrl} alt="" width={160} height={163} fetchPriority="low" className="h-7 w-auto aspect-[160/163] object-cover object-top" />
            <span className="text-sm font-bold tracking-[0.2em]">REVEN LEATHER</span>
          </Link>
          <div aria-hidden="true" className={`pointer-events-none absolute z-10 inset-x-5 top-13 flex items-center gap-2 ${caramel}`}>
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-current opacity-60" />
            <span className="w-1.5 h-1.5 rotate-45 bg-current" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-current opacity-60" />
          </div>

          <HeroGallery photos={photos} heroSrcSet={page.srcSets[page.hero]} alt={page.heroAlt}>
            <div className={`${pad} pt-[4.25rem] flex items-start justify-between gap-3`}>
              {before && (
                <p>
                  <span className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#E6DDD2]">{t.discount}</span>
                  <span className="mt-0.5 flex items-baseline gap-2 tabular-nums">
                    <span className={`text-[clamp(1.75rem,8.8cqw,2.375rem)] leading-none font-extrabold tracking-[-0.03em] ${caramel}`}>{discount}%</span>
                    <s className="text-[0.8125rem] font-semibold text-[#E6DDD2] whitespace-nowrap">{before}</s>
                  </span>
                </p>
              )}
              {page.sale && before ? <SaleCountdown sale={page.sale} now={now} label={t.sale} fallback={bonus} /> : bonus}
            </div>
          </HeroGallery>

          {engraving && (
            <a data-engraving="" href={`#${ENGRAVING_SECTION}`} className="mx-[clamp(1rem,5cqw,1.5rem)] mt-4 px-4 py-3 flex items-center gap-3 bg-[#E5A970] text-[#1A1411]">
              <LandingIcon name="engraving" className="w-8 h-8 shrink-0" />
              <span className="leading-tight">
                <span className="block text-[1.0625rem] font-extrabold tracking-[-0.01em]">{t.engraving}</span>
                <span className="block mt-0.5 text-[0.8125rem] font-semibold">{t.engravingHint}</span>
              </span>
              <ArrowDown className="w-5 h-5 ms-auto shrink-0" aria-hidden="true" />
            </a>
          )}

          <div className={`${pad} pt-4`}>
            <h1 className={`${kicker} ${caramel}`}>{title}</h1>
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="font-serif font-medium text-[clamp(1.3125rem,6.6cqw,2rem)] leading-[1.1] tracking-[-0.015em]">
                {page.headline[0]}
                <br />
                {page.headline[1]}
                <br />
                <em className={caramel}>{page.headline[2]}</em>
              </p>
              <p className="shrink-0 text-end tabular-nums">
                <span className="block text-xs font-semibold text-[#D8CEC2]">{priceVaries ? t.priceFrom : t.price}</span>
                <span data-price="" className={`block mt-0.5 text-[clamp(1.1875rem,6.1cqw,1.75rem)] leading-tight font-extrabold tracking-[-0.02em] ${caramel}`}>
                  {price}
                </span>
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#F4EEE6]/85">{page.lead}</p>
            <ul className="mt-6 grid grid-cols-3 gap-2 text-center text-xs leading-snug">
              {points.map((point) => (
                <li key={point.text} className="flex flex-col items-center gap-2">
                  <LandingIcon name={point.icon} className={`w-7 h-7 ${caramel}`} />
                  {point.text}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {engraving && (
          <EngravingShowcase
            name={name}
            onNameChange={(value) => {
              setName(value);
              setEngrave(Boolean(value.trim()));
            }}
          />
        )}

        <section className={`${pad} pt-12 pb-7`}>
          <p className={`${kicker} ${walnut}`}>{t.details}</p>
          <h2 className={heading}>{page.story.title}</h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-text-secondary">{page.story.text}</p>
        </section>
        <div className="grid grid-cols-2 gap-0.5">
          {page.details.map((src, i) => (
            <figure key={src} className={`relative overflow-hidden ${espresso}`}>
              <img src={src} srcSet={page.srcSets[src]} sizes="(min-width: 480px) 240px, 50vw" alt="" width={900} height={900} loading="lazy" fetchPriority="low" decoding="async" className="w-full aspect-square object-cover origin-bottom scale-[1.12]" />
              <figcaption className="absolute inset-x-0 bottom-0 pt-12 px-3 pb-3 bg-gradient-to-t from-[#1A1411] via-[#1A1411]/75 to-transparent text-[0.8125rem] font-medium leading-snug">
                {page.captions[i]}
              </figcaption>
            </figure>
          ))}
          {page.lifestyle.map((src, i) => (
            <img key={src} src={src} srcSet={page.srcSets[src]} sizes="(min-width: 480px) 240px, 50vw" alt={page.lifestyleAlts[i]} width={768} height={960} loading="lazy" fetchPriority="low" decoding="async" className="w-full aspect-[4/5] object-cover" />
          ))}
        </div>

        <section className={`${pad} pt-14 pb-12`}>
          <p className={`${kicker} ${walnut}`}>{t.features}</p>
          <h2 className={heading}>{page.features.title}</h2>
          <div className={`${espresso} mt-7 p-5 flex items-start gap-4`}>
            <LandingIcon name={lead.icon} className={`w-10 h-10 ${caramel}`} />
            <div>
              <h3 className="text-base font-bold leading-snug">{lead.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#F4EEE6]/80">{lead.text}</p>
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8">
            {features.map((item) => (
              <li key={item.title}>
                <LandingIcon name={item.icon} className={`w-9 h-9 ${walnut}`} />
                <h3 className="mt-3 text-base font-bold leading-snug tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-text-secondary">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {variants.length > 1 && (
          <section className={`${pad} pt-12 pb-12 bg-[#EAE2D3]`}>
            <p className={`${kicker} text-[#7A4D31]`}>{sized ? t.options : t.colors}</p>
            <h2 className={heading}>{(sized ? t.optionsTitle : t.colorsTitle).replace('{n}', String(variants.length))}</h2>
            <p className="mt-2 text-sm text-text-secondary">{sized ? t.optionsNote : t.colorsNote}</p>
            <div className={`mt-7 grid ${variants.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-x-2 gap-y-6`}>
              {variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  disabled={!variant.availableForSale}
                  onClick={() => {
                    setSelected(variant);
                    openSheet();
                  }}
                  className="flex flex-col items-center gap-2.5 text-center text-[0.8125rem] font-bold leading-tight touch-manipulation cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <LeatherSwatch
                    title={variant.title}
                    texture={page.leathers[variant.id.split('/').pop() || '']}
                    className={`w-[clamp(4rem,21cqw,5.5rem)] aspect-square rounded-[50%]! shadow-[0_6px_14px_rgba(26,20,17,0.18)] ${
                      variant.id === selected?.id ? 'outline-2 outline-offset-3 outline-[#1A1411]' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(26,20,17,0.25),inset_0_-8px_14px_rgba(26,20,17,0.35),inset_0_5px_8px_rgba(255,255,255,0.18)]"
                    />
                  </LeatherSwatch>
                  <span>
                    {variant.title}
                    {!variant.availableForSale && <span className="block mt-1 font-medium">{t.soldOut}</span>}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section className={`${espresso} ${pad} pt-12 pb-12`}>
          <p className={`${kicker} ${caramel}`}>{t.offer}</p>
          <h2 className={heading}>{engraving ? t.offerTitleEngraving : before ? t.offerTitle : t.offerTitlePlain}</h2>
          <div className="mt-6 flex items-end justify-between gap-3 tabular-nums">
            <p className="font-serif font-semibold text-[clamp(2.5rem,13cqw,3.5rem)] leading-none tracking-[-0.02em] lining-nums">{price}</p>
            {before && (
              <p className="text-end">
                <span className={`block text-sm font-bold ${caramel}`}>{save}</span>
                <s className="block text-base text-[#D8CEC2]">{before}</s>
              </p>
            )}
          </div>
          <h3 className="mt-9 text-sm font-bold">{t.included}</h3>
          <ul className="mt-4 space-y-4 text-[0.9375rem] leading-snug">
            {[...(engraving ? [{icon: 'engraving' as const, title: t.engravingItem}] : []), ...page.box, ...(gift ? [{icon: 'gift' as const, title: product.freeGift?.value === 'leather_gift' ? `${gift}: ${t.giftNote}` : gift}] : [])].map((item) => (
              <li key={item.title} className="flex items-center gap-3.5">
                <LandingIcon name={item.icon} className={`w-7 h-7 ${caramel}`} />
                {item.title}
              </li>
            ))}
          </ul>
          <h3 className="mt-9 text-sm font-bold">{t.service}</h3>
          <ul className="mt-4 space-y-4 text-[0.9375rem] leading-snug">
            {help.service.map((item) => (
              <li key={item.title} className="flex items-start gap-3.5">
                <LandingIcon name={item.icon} className={`w-7 h-7 ${caramel}`} />
                <span>
                  <span className="block font-bold">{item.title}</span>
                  <span className="block mt-0.5 text-sm text-[#F4EEE6]/80">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section data-ways="" className={`${pad} pt-12 pb-12 bg-[#EAE2D3] [content-visibility:auto] [contain-intrinsic-size:auto_600px]`}>
          <p className={`${kicker} text-[#7A4D31]`}>{t.ways}</p>
          <h2 className={`${heading} mb-6`}>{page.waysTitle}</h2>
          <ul className="space-y-3">
            {page.waysText.map((way, i) => (
              <li key={way.moment} className="bg-white shadow-[0_6px_18px_rgba(26,20,17,0.06)]">
                <img src={page.ways[i]} srcSet={page.srcSets[page.ways[i]]} sizes="(min-width: 480px) 432px, 90vw" alt={`${title} - ${way.moment}: ${way.title}`.slice(0, 125)} width={640} height={480} loading="lazy" fetchPriority="low" decoding="async" className="w-full aspect-[4/3] object-cover" />
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#7A4D31]">{way.moment}</p>
                  <h3 className="mt-1 text-base font-bold leading-snug">{way.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{way.text}</p>
                  <p className="mt-3.5 flex items-center gap-2.5 text-[0.8125rem] font-semibold leading-snug">
                    <LandingIcon name={way.icon} className="w-6 h-6 text-[#7A4D31]" />
                    {way.promise}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {page.reviews?.length ? (
          <section data-reviews="" className={`${pad} pt-12 pb-12 bg-[#EAE2D3] [content-visibility:auto] [contain-intrinsic-size:auto_600px]`}>
            <p className={`${kicker} text-[#7A4D31]`}>{t.reviews}</p>
            <h2 className={`${heading} mb-6`}>{t.reviewsTitle}</h2>
            <Reviews reviews={page.reviews} language={language} variants={variants} leathers={page.leathers} starsLabel={t.stars} />
          </section>
        ) : null}

        <section className={`${pad} pt-12 pb-8 [content-visibility:auto] [contain-intrinsic-size:auto_600px]`}>
          <p className={`${kicker} ${walnut}`}>{t.product}</p>
          <h2 className={`${heading} mb-4`}>{t.productTitle}</h2>
          <div className="[&_p]:text-sm!">
            <ProductAccordions descriptionHtml={product.descriptionHtml} language={language} giftLabel={gift} />
          </div>
        </section>

        <section className={`${pad} pt-6 pb-12 [content-visibility:auto] [contain-intrinsic-size:auto_600px]`}>
          <p className={`${kicker} ${walnut}`}>{t.faq}</p>
          <h2 className={`${heading} mb-6`}>{t.faqTitle}</h2>
          <div className="space-y-2">
            {questions.map(({q, a}) => (
              <details key={q} className="group bg-surface-warm">
                <summary className="min-h-12 px-4 py-3 flex items-center justify-between gap-4 list-none [&::-webkit-details-marker]:hidden text-sm font-semibold leading-snug cursor-pointer touch-manipulation">
                  <h3>{q}</h3>
                  <Plus className="w-4 h-4 shrink-0 text-text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="px-4 pb-4 text-sm leading-relaxed text-text-secondary">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${pad} py-12 bg-[#EAE2D3] text-center`}>
          <h2 className="font-serif font-medium text-[clamp(1.75rem,8.4cqw,2.5rem)] leading-[1.08] tracking-[-0.015em] text-balance">
            {page.closing[0]} <em className="block text-[#7A4D31]">{page.closing[1]}</em>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">{t.payment}</p>
        </section>

        <footer className="px-4 pt-5 pb-[calc(6rem+env(safe-area-inset-bottom,0px))] text-center text-xs text-text-secondary">
          <p>© Reven Leather</p>
        </footer>
      </div>

      {/* The only buy button on the page, so it is always there. Outside the column: a size
          container can become the frame of fixed children in Safari. */}
      <div
        data-buy-bar=""
        className={`fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-[480px] ${
          isInputFocused ? 'hidden' : 'flex'
        } items-center justify-between gap-3 ${espresso} shadow-[0_-8px_24px_rgba(26,20,17,0.28)] ps-4 pe-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom,0px))]`}
      >
        <p className="min-w-0 tabular-nums leading-tight">
          {before && (
            <span className="flex items-center gap-2 text-xs">
              <span className={`font-bold whitespace-nowrap ${caramel}`}>{save}</span>
              <s className="hidden min-[360px]:inline text-[#D8CEC2]">{before}</s>
            </span>
          )}
          <span className="block mt-0.5 text-xl font-extrabold tracking-[-0.015em] text-white whitespace-nowrap">{price}</span>
        </p>
        <Button
          type="button"
          onClick={openSheet}
          className="group w-[52%] shrink-0 h-13 px-3 bg-[linear-gradient(135deg,#9A6440_0%,#7C4E30_100%)] hover:bg-[linear-gradient(135deg,#8A5838_0%,#6C4228_100%)] text-white text-sm tracking-[0.08em] font-bold whitespace-nowrap touch-manipulation"
        >
          {t.buy}
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </Button>
      </div>

      {hasOpenedSheet && (
        <Suspense fallback={null}>
          <BuySheet engraving={engraving} engrave={engrave} onEngraveChange={setEngrave} name={name} onNameChange={setName} open={open} onOpenChange={setOpen} product={product} selected={selected} onSelect={setSelected} leathers={page.leathers} language={language} />
        </Suspense>
      )}
    </div>
  );
}
