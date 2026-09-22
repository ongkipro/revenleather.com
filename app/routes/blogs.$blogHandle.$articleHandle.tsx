import React, {useState, useEffect, useMemo} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Link} from 'react-router';
import {
  Home,
  Calendar,
  Clock,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Share2,
  Check,
  BookOpen,
  Heart,
  Copy,
  MessageCircle,
} from 'lucide-react';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateBreadcrumbSchema} from '~/lib/seo';
import {ProductCard} from '~/components/product/ProductCard';
import {PRODUCT_CARD_FRAGMENT} from '~/lib/fragments';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';
import type {ProductCardFragment} from 'storefrontapi.generated';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.article) {
    return [
      {title: 'Artikel Tidak Ditemukan - Reven Leather'},
      {name: 'description', content: 'Artikel yang Anda cari tidak ditemukan.'},
    ];
  }

  const {article, blogHandle} = data;
  const title = article.seo?.title || `${article.title} - Jurnal Reven Leather`;
  const description =
    article.seo?.description ||
    article.excerpt ||
    'Koleksi artikel inspiratif dan panduan perawatan produk kulit sapi asli dari Reven Leather Atelier.';
  const imageUrl = article.image?.url;
  const canonicalUrl = `https://revenleather.com/blogs/${blogHandle}/${article.handle}`;

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'article'},
    {property: 'og:url', content: canonicalUrl},
    {property: 'og:site_name', content: 'Reven Leather'},
    {property: 'og:locale', content: 'id_ID'},
    ...(imageUrl ? [{property: 'og:image', content: imageUrl}] : []),
    {property: 'article:published_time', content: article.publishedAt},
    {property: 'article:author', content: article.authorV2?.name || 'Reven Leather Atelier'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    ...(imageUrl ? [{name: 'twitter:image', content: imageUrl}] : []),
    {name: 'author', content: article.authorV2?.name || 'Reven Leather'},
    {name: 'publisher', content: 'Reven Leather'},
  ];
};

const ARTICLE_QUERY = `#graphql
  query ArticleDetail(
    $blogHandle: String!
    $articleHandle: String!
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      id
      title
      handle
      articleByHandle(handle: $articleHandle) {
        id
        title
        handle
        publishedAt
        contentHtml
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
        seo {
          title
          description
        }
      }
      articles(first: 6, sortKey: PUBLISHED_AT, reverse: true) {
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
        }
      }
    }
    products(first: 8, sortKey: BEST_SELLING) {
      nodes {
        ...ProductCard
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
` as const;

export async function loader({params, context}: LoaderFunctionArgs) {
  const {blogHandle = 'jurnal', articleHandle} = params;
  const {storefront} = context;

  if (!articleHandle) {
    throw new Response('Handle artikel diperlukan', {status: 400});
  }

  try {
    const data = await storefront.query(ARTICLE_QUERY, {
      variables: {
        blogHandle,
        articleHandle,
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });

    const article = data?.blog?.articleByHandle;
    if (!article) {
      throw new Response('Artikel tidak ditemukan', {status: 404});
    }

    const relatedArticles = (data?.blog?.articles?.nodes || [])
      .filter((a: any) => a.handle !== articleHandle)
      .slice(0, 3);

    const allProducts = (data?.products?.nodes || []) as ProductCardFragment[];
    // 4 produk acak
    const randomProducts = [...allProducts]
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);

    return {
      blog: data.blog,
      article,
      relatedArticles,
      randomProducts,
      blogHandle,
    };
  } catch (e) {
    console.error(e);
    throw new Response('Gagal memuat artikel', {status: 500});
  }
}

export default function ArticleRoute() {
  const {article, relatedArticles, randomProducts, blogHandle} =
    useLoaderData<typeof loader>();
  const [copied, setCopied] = useState(false);
  const [applauseCount, setApplauseCount] = useState(38);
  const [hasApplauded, setHasApplauded] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [shareUrl, setShareUrl] = useState('');

  const dateFormatted = new Date(article.publishedAt).toLocaleDateString(
    'id-ID',
    {day: 'numeric', month: 'long', year: 'numeric'},
  );

  const primaryTag = article.tags?.[0] || 'Kriya Kulit';

  // Dynamic Reading Time (words / 200 wpm)
  const readingTimeMinutes = useMemo(() => {
    if (!article.contentHtml) return 3;
    const cleanText = article.contentHtml.replace(/<[^>]*>/g, ' ');
    const words = cleanText.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }, [article.contentHtml]);

  // Scroll Reading Progress (Fixed Bar at Top)
  useEffect(() => {
    const updateProgress = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(
          100,
          Math.max(0, (window.scrollY / totalHeight) * 100),
        );
        setReadingProgress(progress);
      }
    };
    window.addEventListener('scroll', updateProgress, {passive: true});
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  // Client-safe URL and Local Appreciation State
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
      const saved = localStorage.getItem(`applause_${article.handle}`);
      if (saved) {
        setApplauseCount(parseInt(saved, 10));
        setHasApplauded(true);
      }
    }
  }, [article.handle]);

  const handleApplaud = () => {
    const newCount = applauseCount + 1;
    setApplauseCount(newCount);
    setHasApplauded(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`applause_${article.handle}`, newCount.toString());
    }
  };

  const currentUrl =
    shareUrl ||
    `https://revenleather.com/blogs/${blogHandle}/${article.handle}`;
  const encodedUrl = encodeURIComponent(currentUrl);
  const encodedTitle = encodeURIComponent(article.title);
  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodedTitle}%0A${encodedUrl}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = () => {
    if (typeof window !== 'undefined' && navigator.share) {
      navigator
        .share({
          title: article.title,
          text: article.excerpt || article.title,
          url: currentUrl,
        })
        .catch(() => {});
    } else {
      handleCopyLink();
    }
  };

  // Schema.org Article Structured Data
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt || article.seo?.description,
    image: article.image?.url ? [article.image.url] : [],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      '@type': 'Organization',
      name: article.authorV2?.name || 'Reven Leather Atelier',
      url: 'https://revenleather.com/pages/tentang-kami',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Reven Leather',
      logo: {
        '@type': 'ImageObject',
        url: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/logo-reven.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://revenleather.com/blogs/${blogHandle}/${article.handle}`,
    },
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Beranda', url: 'https://revenleather.com'},
    {name: 'Jurnal', url: `https://revenleather.com/blogs/${blogHandle}`},
    {name: article.title, url: `https://revenleather.com/blogs/${blogHandle}/${article.handle}`},
  ]);

  return (
    <article className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-8 sm:py-12 select-none relative">
      <StructuredData schema={[articleSchema as any, breadcrumbSchema as any]} />

      {/* Reading Progress Indicator (Fixed 2.5px Top Bar) */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-[#8F4820] z-50 transition-all duration-150 ease-out"
        style={{width: `${readingProgress}%`}}
        role="progressbar"
        aria-valuenow={Math.round(readingProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      {/* 1. NARROW READING CONTAINER - Medium Ergonomic Measure max-w-[700px] */}
      <div className="max-w-[700px] mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#8C867E] whitespace-nowrap overflow-hidden mb-6 sm:mb-8"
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
          <Link
            to={`/blogs/${blogHandle}`}
            className="hover:text-[#8F4820] transition-colors duration-150 shrink-0 font-medium"
          >
            Jurnal
          </Link>
          <ChevronRight className="w-3 h-3 text-[#C29B4A]/80 shrink-0" strokeWidth={1.75} />
          <span className="text-[#1A1614] font-medium truncate min-w-0 flex-1">
            {article.title}
          </span>
        </nav>

        {/* Medium-style Article Header */}
        <header className="space-y-3 mb-6 sm:mb-8">
          <div className="flex items-center gap-2">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-medium">
              #{primaryTag}
            </span>
          </div>

          <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal text-neutral-900 tracking-tight leading-[1.22] break-words">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="font-light text-sm sm:text-base lg:text-lg text-neutral-600 leading-relaxed pt-1">
              {article.excerpt}
            </p>
          )}

          {/* Author Row - Fluid Mobile Layout (No Overlap) */}
          <div className="pt-4 border-t border-neutral-200/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-none overflow-hidden bg-[#582F0E] shrink-0 border border-neutral-300/60 shadow-xs">
                <img
                  src="/images/artisan-portrait.jpg"
                  alt={article.authorV2?.name || 'Artisan Reven Leather'}
                  width={40}
                  height={40}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-mono text-xs font-semibold text-neutral-900">
                    {article.authorV2?.name || 'Reven Leather Atelier'}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-none bg-[#C29B4A]/15 text-accent-cognac text-[9px] font-mono uppercase tracking-wider font-semibold">
                    Artisan
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-400 font-light">
                  <time dateTime={article.publishedAt}>{dateFormatted}</time>
                  <span>•</span>
                  <span>{readingTimeMinutes} menit baca</span>
                </div>
              </div>
            </div>
          </div>

          {/* Story Action Bar (Top) - Medium Signature Toolbar */}
          <div className="pt-3 pb-3 border-y border-neutral-200/70 flex items-center justify-between gap-3 text-xs font-mono text-neutral-600">
            {/* Left: Interactive Claps / Appreciation */}
            <button
              type="button"
              onClick={handleApplaud}
              aria-label="Apresiasi artikel"
              className="group inline-flex items-center gap-1.5 hover:text-red-600 transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                  hasApplauded
                    ? 'fill-red-500 text-red-500'
                    : 'text-neutral-400 group-hover:text-red-500'
                }`}
              />
              <span className="font-semibold">{applauseCount}</span>
            </button>

            {/* Right: Sharing Suite (WhatsApp, X, Copy Link, Native Share) */}
            <div className="flex items-center gap-1 sm:gap-2">
              <a
                href={whatsappShareUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Bagikan ke WhatsApp"
                className="inline-flex items-center justify-center w-7 h-7 rounded-none hover:bg-emerald-50 hover:text-emerald-600 text-neutral-500 transition-colors"
                title="Bagikan ke WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>

              <a
                href={twitterShareUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Bagikan ke X"
                className="inline-flex items-center justify-center w-7 h-7 rounded-none hover:bg-neutral-100 hover:text-neutral-900 text-neutral-500 transition-colors"
                title="Bagikan ke X"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Salin tautan"
                className="inline-flex items-center gap-1 px-2 h-7 rounded-none hover:bg-neutral-100 hover:text-neutral-900 text-neutral-500 transition-colors cursor-pointer"
                title="Salin tautan artikel"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600 font-semibold text-[10px]">
                      Tersalin
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span className="text-[10px] hidden sm:inline">Salin</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                aria-label="Buka menu bagikan"
                className="inline-flex items-center justify-center w-7 h-7 rounded-none hover:bg-neutral-100 hover:text-neutral-900 text-neutral-500 transition-colors cursor-pointer"
                title="Opsi bagikan lainnya"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {article.image && (
          <figure className="mb-8 sm:mb-10">
            <div className="rounded-none overflow-hidden bg-[#F5F2ED] aspect-[16/10]">
              <img
                src={getOptimizedShopifyImage(article.image.url, 800)}
                srcSet={getShopifySrcSet(article.image.url, [400, 700, 900])}
                sizes="(max-width: 768px) 100vw, 700px"
                alt={article.image.altText || article.title}
                width={700}
                height={438}
                loading="eager"
                // @ts-ignore
                fetchpriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            {article.image.altText && (
              <figcaption className="text-center text-xs text-neutral-400 font-light italic pt-2">
                {article.image.altText}
              </figcaption>
            )}
          </figure>
        )}

        {/* Medium-Grade Body Content - Directly on Canvas, No Wrapper Card */}
        <div className="prose prose-neutral max-w-none break-words overflow-hidden [&_table]:w-full [&_table]:overflow-x-auto [&_table]:block [&_img]:max-w-full [&_img]:h-auto prose-p:font-serif prose-p:text-[17px] sm:prose-p:text-[19px] prose-p:leading-[1.85] prose-p:text-neutral-800 prose-p:font-light prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:text-neutral-900 prose-h2:tracking-tight prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:text-neutral-900 prose-h3:mt-8 prose-h3:mb-3 prose-blockquote:border-l-2 prose-blockquote:border-accent-cognac prose-blockquote:pl-5 prose-blockquote:italic prose-blockquote:font-serif prose-blockquote:text-lg sm:prose-blockquote:text-xl prose-blockquote:text-neutral-700 prose-blockquote:my-8 prose-li:font-serif prose-li:text-[17px] sm:prose-li:text-[19px] prose-li:leading-relaxed prose-li:text-neutral-800 prose-img:rounded-none prose-a:text-[#8F4820] prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-[#582F0E]">
          <div dangerouslySetInnerHTML={{__html: article.contentHtml}} />
        </div>

        {/* Bottom Story Action & Share Bar (Signature Medium Feature) */}
        <div className="mt-12 pt-6 pb-6 border-y border-neutral-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleApplaud}
              aria-label="Apresiasi artikel ini"
              className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none border border-neutral-300 hover:border-accent-cognac text-neutral-700 hover:text-accent-cognac text-xs font-mono transition-all cursor-pointer bg-white"
            >
              <Heart
                className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                  hasApplauded ? 'fill-red-500 text-red-500' : 'text-neutral-500'
                }`}
              />
              <span className="font-semibold">{applauseCount}</span>
              <span className="text-neutral-400 font-light">Apresiasi</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-600 flex-wrap">
            <span className="text-neutral-400 mr-1">Bagikan:</span>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Bagikan ke WhatsApp"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-neutral-300 hover:border-emerald-600 hover:text-emerald-600 text-neutral-700 transition-colors bg-white cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>

            <a
              href={twitterShareUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Bagikan ke X"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-neutral-300 hover:border-neutral-900 hover:text-neutral-900 text-neutral-700 transition-colors bg-white cursor-pointer"
            >
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>X</span>
            </a>

            <button
              type="button"
              onClick={handleCopyLink}
              aria-label="Salin tautan artikel"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none border border-neutral-300 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 transition-colors bg-white cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 font-semibold text-xs">
                    Tersalin!
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-neutral-500" />
                  <span className="text-xs">Salin Tautan</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tags Row - Pure Clean Typography, No Frame, No Border, No BG */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-8 flex items-center gap-3 flex-wrap">
            <span className="text-xs font-mono text-neutral-400">Topik:</span>
            {article.tags.map((tag: string) => (
              <Link
                key={tag}
                to={`/blogs/${blogHandle}`}
                className="text-xs font-mono text-neutral-600 hover:text-accent-cognac transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Author Bio - Flat Minimalist Luxury */}
        <div className="mt-10 p-6 rounded-none bg-neutral-100/70 border border-neutral-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-none overflow-hidden bg-[#582F0E] shrink-0 border border-neutral-300/60 shadow-xs">
              <img
                src="/images/artisan-portrait.jpg"
                alt="Tim Artisan Reven Leather"
                width={48}
                height={48}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="space-y-0.5">
              <div className="font-serif text-sm sm:text-base font-normal text-neutral-900">
                Ditulis oleh Tim Artisan Reven Leather
              </div>
              <p className="text-xs text-neutral-500 font-light leading-relaxed max-w-md">
                Pusat kerajinan kulit sapi murni Bululawang, Malang. Berdedikasi menghadirkan karya berkualitas tinggi bergaransi resmi 1 tahun.
              </p>
            </div>
          </div>

          <Link
            to="/pages/tentang-kami"
            className="px-5 py-2.5 rounded-none border border-[#1A1614] text-[#1A1614] hover:bg-[#1A1614] hover:text-[#FAF8F5] transition-all duration-300 text-xs font-mono uppercase tracking-[0.2em] shrink-0"
          >
            Profil Atelier
          </Link>
        </div>
      </div>

      {/* 2. RELATED ARTICLES SECTION - 3 Articles Styled Exactly Like Homepage */}
      {relatedArticles.length > 0 && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20 pt-10 sm:pt-14 border-t border-[#DCD5C8]/80">
          <div className="flex items-end justify-between mb-8 sm:mb-10 gap-4">
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-neutral-900">
                Bacaan Kriya Terkait
              </h3>
              <div className="w-10 h-px bg-[#C29B4A]/60 mt-2" />
            </div>

            <Link
              to={`/blogs/${blogHandle}`}
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#1A1614] hover:text-[#8F4820] transition-colors shrink-0"
            >
              <span>Semua Esai</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* 3 Articles Grid Matching Homepage Journal Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedArticles.map((rel: any) => {
              const dateStr = new Date(rel.publishedAt).toLocaleDateString(
                'id-ID',
                {day: 'numeric', month: 'short', year: 'numeric'},
              );
              const primaryRelTag = rel.tags?.[0] || 'Kriya';

              return (
                <article
                  key={rel.id}
                  className="group flex flex-col bg-transparent"
                >
                  <Link
                    to={`/blogs/${blogHandle}/${rel.handle}`}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-[#F5F2ED] border border-[#DCD5C8] block mb-3"
                  >
                    {rel.image ? (
                      <img
                        src={getOptimizedShopifyImage(rel.image.url, 400)}
                        alt={rel.image.altText || rel.title}
                        width={400}
                        height={250}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-400">
                        <BookOpen className="w-6 h-6" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#1A1614] bg-[#FAF8F5]/95 backdrop-blur-xs px-2.5 py-1 border border-[#DCD5C8] font-medium shadow-xs">
                        #{primaryRelTag}
                      </span>
                    </div>
                  </Link>

                  <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#8F4820] uppercase mb-1.5 font-medium">
                    <span>{dateStr}</span>
                    <span className="text-[#A69B89]">•</span>
                    <span>4 MIN BACA</span>
                  </div>

                  <h4 className="font-serif text-base sm:text-lg font-normal text-neutral-900 group-hover:text-accent-cognac transition-colors line-clamp-2 leading-snug mb-1.5">
                    <Link to={`/blogs/${blogHandle}/${rel.handle}`}>
                      {rel.title}
                    </Link>
                  </h4>

                  <p className="text-xs text-neutral-600 line-clamp-2 font-light leading-relaxed mb-3 flex-1">
                    {rel.excerpt ||
                      'Pelajari panduan komparasi mendalam seputar karakter kriya kulit sapi asli Nusantara.'}
                  </p>

                  <div className="pt-2 border-t border-[#DCD5C8]/40">
                    <Link
                      to={`/blogs/${blogHandle}/${rel.handle}`}
                      className="inline-flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-[0.2em] text-[#1A1614] group-hover:text-[#8F4820] transition-colors font-medium"
                    >
                      <span>Baca Catatan</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. RANDOM PRODUK 4 LIST - Styled Like Collection / Bestseller Section */}
      {randomProducts.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20 pt-10 sm:pt-14 border-t border-neutral-200/60">
          <div className="flex items-end justify-between mb-8 sm:mb-10 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-medium block">
                Curated Atelier Selection
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-neutral-900">
                Koleksi Mahakarya Pilihan
              </h3>
            </div>

            <Link
              to="/collections/all"
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-900 hover:text-accent-cognac transition-colors pb-0.5 border-b border-neutral-900/20 hover:border-accent-cognac shrink-0"
            >
              <span>Semua Koleksi</span>
              <ArrowRight className="w-3.5 h-3.5 text-accent-cognac transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {randomProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Back to Index Link */}
      <div className="mt-14 sm:mt-16 text-center">
        <Link
          to={`/blogs/${blogHandle}`}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Indeks Jurnal</span>
        </Link>
      </div>
    </article>
  );
}
