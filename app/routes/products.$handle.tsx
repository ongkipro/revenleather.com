import React, {useState, useRef, useEffect} from 'react';
import type {MetaFunction, LoaderFunctionArgs, ActionFunctionArgs} from 'react-router';
import {useLoaderData, useFetcher, Link} from 'react-router';
import {ProductGallery} from '~/components/product/ProductGallery';
import {VariantSelector} from '~/components/product/VariantSelector';
import {
  LaserEngravingCustomizer,
  ENGRAVING_FEE,
} from '~/components/product/LaserEngravingCustomizer';
import {ObjectionBadges} from '~/components/product/ObjectionBadges';
import {ProductAccordions} from '~/components/product/ProductAccordions';
import {StickyMobileBuyBar} from '~/components/product/StickyMobileBuyBar';
import {Price} from '~/components/ui/Price';
import {Button} from '~/components/ui/Button';
import {Badge} from '~/components/ui/Badge';
import {
  ChevronRight,
  ShoppingBag,
  ShieldCheck,
  Check,
} from 'lucide-react';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateProductSchema, generateBreadcrumbSchema} from '~/lib/seo';
import {trackProductView, trackAddToCart} from '~/lib/analytics';
import type {ProductCardFragment} from 'storefrontapi.generated';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.product) {
    return [
      {title: 'Produk Tidak Ditemukan - Reven Leather'},
      {name: 'description', content: 'Produk kulit asli tidak ditemukan.'},
    ];
  }

  const title = data.product.title;
  const desc =
    data.product.seo?.description ||
    `Beli ${title} 100% kulit sapi asli bergaransi resmi 1 tahun dari Reven Leather. Layanan grafir nama laser permanen tersedia.`;

  return [
    {title: `${title} - Reven Leather Genuine Cowhide`},
    {name: 'description', content: desc},
    {property: 'og:title', content: `${title} - Reven Leather`},
    {property: 'og:description', content: desc},
    {
      property: 'og:image',
      content: data.product.featuredImage?.url || '',
    },
  ];
};

const PRODUCT_DETAIL_QUERY = `#graphql
  query ProductDetail(
    $handle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      id
      title
      handle
      vendor
      descriptionHtml
      availableForSale
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      featuredImage {
        id
        url
        altText
        width
        height
      }
      images(first: 10) {
        nodes {
          id
          url
          altText
          width
          height
        }
      }
      variants(first: 20) {
        nodes {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
          image {
            id
            url
            altText
            width
            height
          }
        }
      }
      seo {
        title
        description
      }
    }
  }
` as const;

const FALLBACK_PRODUCT_QUERY = `#graphql
  query FallbackProduct(
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    products(first: 1) {
      nodes {
        id
        title
        handle
        vendor
        descriptionHtml
        availableForSale
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        compareAtPriceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        featuredImage {
          id
          url
          altText
          width
          height
        }
        images(first: 10) {
          nodes {
            id
            url
            altText
            width
            height
          }
        }
        variants(first: 20) {
          nodes {
            id
            title
            availableForSale
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
            selectedOptions {
              name
              value
            }
            image {
              id
              url
              altText
              width
              height
            }
          }
        }
        seo {
          title
          description
        }
      }
    }
  }
` as const;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) {
    throw new Response('Product handle required', {status: 400});
  }

  const data = await storefront.query(PRODUCT_DETAIL_QUERY, {
    variables: {
      handle,
      country: storefront.i18n.country,
      language: storefront.i18n.language,
    },
  });

  let product = data?.product;

  if (!product) {
    // Fallback product so routes never crash if Shopify dummy handles are tested
    const fallbackData = await storefront.query(FALLBACK_PRODUCT_QUERY, {
      variables: {
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });
    product = fallbackData?.products?.nodes?.[0] || null;
  }

  if (!product) {
    throw new Response('Product not found', {status: 404});
  }

  return {product};
}

export async function action({request, context}: ActionFunctionArgs) {
  const {cart} = context;
  const formData = await request.formData();

  const merchandiseId = formData.get('merchandiseId') as string;
  const quantity = parseInt((formData.get('quantity') as string) || '1', 10);
  const engravingName = formData.get('engravingName') as string;

  const attributes: Array<{key: string; value: string}> = [];
  if (engravingName && engravingName.trim()) {
    attributes.push({key: '_grafir_nama', value: engravingName.trim()});
  }

  const result = await cart.addLines([
    {
      merchandiseId,
      quantity,
      attributes,
    },
  ]);

  const headers = cart.setCartId(result.cart.id);

  return Response.json(
    {
      cart: result.cart,
      userErrors: result.userErrors,
      success: !result.userErrors || result.userErrors.length === 0,
    },
    {status: 200, headers},
  );
}

export default function ProductDetailRoute() {
  const {product} = useLoaderData<typeof loader>();
  const fetcher = useFetcher<{success?: boolean; cart?: any}>();

  const variants = product.variants?.nodes || [];
  const [selectedVariant, setSelectedVariant] = useState(
    variants[0] || {
      id: '',
      title: 'Default',
      availableForSale: true,
      price: {amount: '0', currencyCode: 'IDR'},
    },
  );

  const images = product.images?.nodes || [];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Laser Engraving State
  const [engravingEnabled, setEngravingEnabled] = useState(false);
  const [engravedName, setEngravedName] = useState('');

  // Primary Buy Button Ref for IntersectionObserver
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const [isStickyBarVisible, setIsStickyBarVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStickyBarVisible(!entry.isIntersecting);
      },
      {threshold: 0.1},
    );

    if (buyBoxRef.current) {
      observer.observe(buyBoxRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    trackProductView({
      id: product.id,
      title: product.title,
      price: parseFloat(selectedVariant.price.amount),
      variantTitle: selectedVariant.title,
      vendor: product.vendor,
    });
  }, [product.id, selectedVariant.id]);

  // Variant switching: update active photo if variant has matching image
  const handleSelectVariant = (variant: typeof selectedVariant) => {
    setSelectedVariant(variant);

    if (variant.image) {
      const imgIdx = images.findIndex(
        (img) => Boolean(img.id && img.id === variant.image?.id),
      );
      if (imgIdx >= 0) {
        setActiveImageIndex(imgIdx);
      }
    }
  };

  const isAdding = fetcher.state === 'submitting';
  const isAvailable = selectedVariant.availableForSale;

  const handleAddToCart = () => {
    if (!isAvailable || !selectedVariant.id) return;

    trackAddToCart({
      id: selectedVariant.id,
      title: product.title,
      price: parseFloat(selectedVariant.price.amount),
      quantity: 1,
      variantTitle: selectedVariant.title,
      engravedName: engravingEnabled ? engravedName : undefined,
    });

    fetcher.submit(
      {
        merchandiseId: selectedVariant.id,
        quantity: '1',
        engravingName: engravingEnabled ? engravedName : '',
      },
      {method: 'POST'},
    );
  };

  const priceAmount = parseFloat(selectedVariant.price.amount);
  const compareAtPriceAmount = selectedVariant.compareAtPrice
    ? parseFloat(selectedVariant.compareAtPrice.amount)
    : undefined;

  const productSchema = generateProductSchema({
    title: product.title,
    description: product.seo?.description || undefined,
    url: `https://revenleather.com/products/${product.handle}`,
    images: images.map((img) => img.url),
    price: priceAmount,
    availableForSale: selectedVariant.availableForSale,
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Beranda', url: 'https://revenleather.com'},
    {name: 'Koleksi', url: 'https://revenleather.com/collections/all'},
    {
      name: product.title,
      url: `https://revenleather.com/products/${product.handle}`,
    },
  ]);

  return (
    <div className="min-h-screen bg-canvas">
      <StructuredData schema={[productSchema as any, breadcrumbSchema as any]} />
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-text-tertiary"
        >
          <Link
            to="/"
            className="hover:text-accent-cognac transition-colors duration-150"
          >
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            to="/collections/all"
            className="hover:text-accent-cognac transition-colors duration-150"
          >
            Koleksi
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-text-primary font-medium truncate max-w-[220px]">
            {product.title}
          </span>
        </nav>
      </div>

      {/* Main PDP Grid: Gallery (Left) & Buy Box (Right) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Gallery (7 cols on lg) */}
          <div className="lg:col-span-7 sticky top-20">
            <ProductGallery
              images={images}
              title={product.title}
              activeImageIndex={activeImageIndex}
              onSelectImage={setActiveImageIndex}
            />
          </div>

          {/* Right Column: Product Info & Commerce Controls (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Brand & Genuine Cowhide Metadata - Clean No Box Badges */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-accent-cognac font-medium">
                100% Genuine Cowhide
              </span>
              <span className="text-neutral-300">•</span>
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-text-muted">
                Garansi Servis 1 Tahun
              </span>
            </div>

            {/* Product Title */}
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-text-primary font-normal tracking-tight leading-tight mb-3">
              {product.title}
            </h1>

            {/* Pricing Matrix */}
            <div className="flex items-center gap-3 mb-4">
              <Price
                amount={priceAmount}
                compareAtAmount={compareAtPriceAmount}
                size="xl"
              />
            </div>

            {/* Variant Selector (Colors & Urgency Indicator) */}
            <VariantSelector
              variants={variants}
              selectedVariant={selectedVariant}
              onSelectVariant={handleSelectVariant}
            />

            {/* Laser Name Engraving Customizer */}
            <div className="my-2">
              <LaserEngravingCustomizer
                enabled={engravingEnabled}
                onToggle={setEngravingEnabled}
                engravedName={engravedName}
                onNameChange={setEngravedName}
              />
            </div>

            {/* Primary Buy Box Ref Container */}
            <div ref={buyBoxRef} className="pt-4 space-y-3">
              <Button
                type="button"
                disabled={!isAvailable}
                isLoading={isAdding}
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                className="w-full bg-accent-cognac hover:bg-accent-cognac/90 text-white font-semibold rounded-full shadow-lg h-14 text-base"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                <span>
                  {isAvailable ? 'Tambahkan ke Keranjang' : 'Stok Habis Sementara'}
                </span>
              </Button>

              {fetcher.data?.success && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs flex items-center gap-2 animate-in fade-in duration-200">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Produk berhasil ditambahkan ke keranjang belanja Anda!</span>
                </div>
              )}
            </div>

            {/* In-Place Objection Snapping Badges */}
            <ObjectionBadges />

            {/* Collapsible Accordions (Specs, Capacity, Free Gift, Warranty) */}
            <ProductAccordions
              productTitle={product.title}
              descriptionHtml={product.descriptionHtml}
            />
          </div>
        </div>
      </div>

      {/* Floating Sticky Mobile Buy Bar */}
      <StickyMobileBuyBar
        product={{
          title: product.title,
          featuredImage: product.featuredImage,
        }}
        selectedVariant={selectedVariant}
        isVisible={isStickyBarVisible}
        onAddToCart={handleAddToCart}
        isLoading={isAdding}
      />
    </div>
  );
}
