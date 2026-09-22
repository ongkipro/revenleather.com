import React, {useState, useMemo} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Link} from 'react-router';
import {
  Home,
  ChevronRight,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import {StructuredData} from '~/components/seo/StructuredData';
import {generateBreadcrumbSchema} from '~/lib/seo';
import {getOptimizedShopifyImage} from '~/lib/images';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const blogHandle = data?.blog?.handle || 'jurnal';
  const rawTitle = data?.blog?.title || 'Jurnal';
  const title =
    data?.blog?.seo?.title ||
    `${rawTitle} - Catatan Kriya & Karakter Kulit Asli | Reven Leather`;
  const description =
    data?.blog?.seo?.description ||
    'Eksplorasi wawasan mendalam seputar anatomi kulit sapi asli (Crazy Horse, Pull-Up, Nappa), tips perawatan bebas jamur, dan etika busana pria dari artisan Reven Leather.';
  const canonicalUrl = `https://revenleather.com/blogs/${blogHandle}`;
  const ogImage =
    'https://cdn.shopify.com/s/files/1/0951/4172/4454/files/reven-leather-logo.png';

  return [
    {title},
    {name: 'description', content: description},
    {tagName: 'link', rel: 'canonical', href: canonicalUrl},
    {name: 'robots', content: 'index, follow, max-image-preview:large'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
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

const BLOG_QUERY = `#graphql
  query BlogDetail(
    $blogHandle: String!
    $first: Int = 50
    $country: CountryCode
    $language: LanguageCode
  ) @inContext(country: $country, language: $language) {
    blog(handle: $blogHandle) {
      id
      title
      handle
      seo {
        title
        description
      }
      articles(first: $first, sortKey: PUBLISHED_AT, reverse: true) {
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
` as const;

interface ArticleNode {
  id: string;
  title: string;
  handle: string;
  publishedAt: string;
  excerpt?: string | null;
  tags?: string[];
  image?: {
    id?: string | null;
    url: string;
    altText?: string | null;
  } | null;
  authorV2?: {
    name?: string | null;
  } | null;
}

export async function loader({params, context}: LoaderFunctionArgs) {
  const {blogHandle = 'jurnal'} = params;
  const {storefront} = context;

  try {
    const data = await storefront.query(BLOG_QUERY, {
      variables: {
        blogHandle,
        first: 50,
        country: storefront.i18n.country,
        language: storefront.i18n.language,
      },
    });

    if (!data?.blog) {
      throw new Response('Blog tidak ditemukan', {status: 404});
    }

    return {
      blog: data.blog,
      blogHandle,
    };
  } catch (e) {
    console.error(e);
    throw new Response('Gagal memuat jurnal', {status: 500});
  }
}

export default function BlogIndexRoute() {
  const {blog, blogHandle} = useLoaderData<typeof loader>();
  const [selectedTag, setSelectedTag] = useState<string>('Semua');
  const [visibleCount, setVisibleCount] = useState<number>(10);

  const articles: ArticleNode[] = blog.articles?.nodes || [];

  // Extract unique tags
  const allTags: string[] = useMemo(() => {
    return [
      'Semua',
      ...Array.from(
        new Set(articles.flatMap((a: ArticleNode) => a.tags || []).filter(Boolean)),
      ),
    ];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (selectedTag === 'Semua') return articles;
    return articles.filter((a: ArticleNode) => a.tags?.includes(selectedTag));
  }, [articles, selectedTag]);

  const handleTagSelect = (tag: string) => {
    setSelectedTag(tag);
    setVisibleCount(10);
  };

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = filteredArticles.length > visibleCount;
  const remainingCount = filteredArticles.length - visibleCount;

  // Schema Blog Structured Data
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: blog.title || 'Jurnal Reven Leather',
    description:
      blog.seo?.description ||
      'Catatan kriya, panduan karakter kulit sapi asli, dan gaya hidup dari Reven Leather Atelier.',
    url: `https://revenleather.com/blogs/${blogHandle}`,
    publisher: {
      '@type': 'Organization',
      name: 'Reven Leather',
      logo: {
        '@type': 'ImageObject',
        url: 'https://cdn.shopify.com/s/files/1/0779/4281/6822/files/logo-reven.png',
      },
    },
    blogPost: articles.slice(0, 10).map((a) => ({
      '@type': 'BlogPosting',
      headline: a.title,
      url: `https://revenleather.com/blogs/${blogHandle}/${a.handle}`,
      datePublished: a.publishedAt,
      image: a.image?.url,
    })),
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    {name: 'Beranda', url: 'https://revenleather.com'},
    {name: blog.title || 'Jurnal', url: `https://revenleather.com/blogs/${blogHandle}`},
  ]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-8 sm:py-12 select-none">
      <StructuredData schema={[blogSchema as any, breadcrumbSchema as any]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
          <span className="text-[#1A1614] font-medium truncate min-w-0 flex-1">Jurnal Atelier</span>
        </nav>

        {/* Minimalist Editorial Header - No Frame, No Card */}
        <header className="pb-6 sm:pb-8 mb-6 sm:mb-8 border-b border-neutral-200/60">
          <div className="space-y-2 sm:space-y-3">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-medium block">
              Atelier Chronicles • Stories of Craft
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-neutral-900 font-normal tracking-tight leading-tight">
              Jurnal Reven Leather
            </h1>
            <p className="text-neutral-600 text-xs sm:text-sm font-light leading-relaxed max-w-2xl">
              Eksplorasi wawasan seputar anatomi kulit sapi murni Nusantara, panduan perawatan pusaka kulit bebas jamur, dan dedikasi kriya tangan perajin Bululawang, Malang.
            </p>
          </div>

          {/* Minimalist Horizontal Tag Pills Bar */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pt-6 pb-2 scrollbar-none">
            {allTags.slice(0, 10).map((tag) => {
              const isActive = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagSelect(tag)}
                  className={`px-3.5 py-1.5 rounded-none text-xs font-mono uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer shrink-0 border ${
                    isActive
                      ? 'bg-[#1A1614] text-[#FAF8F5] border-[#1A1614]'
                      : 'bg-[#FAF8F5] text-neutral-700 border-[#DCD5C8] hover:border-[#1A1614]'
                  }`}
                >
                  {tag === 'Semua' ? 'Semua Topik' : `#${tag}`}
                </button>
              );
            })}
          </div>
        </header>

        {/* Story Feed - Strictly No Card, No Frame, No Box Shadow */}
        <main className="space-y-0">
          {displayedArticles.length === 0 ? (
            <div className="py-16 text-center text-neutral-400 font-serif text-base">
              Tidak ada tulisan dalam topik ini.
            </div>
          ) : (
            displayedArticles.map((article: ArticleNode, idx: number) => {
              const dateStr = new Date(article.publishedAt).toLocaleDateString(
                'id-ID',
                {day: 'numeric', month: 'short', year: 'numeric'},
              );
              const primaryTag = article.tags?.[0] || 'Kriya';

              return (
                <article
                  key={article.id}
                  className="py-6 sm:py-8 border-b border-neutral-200/60 first:pt-0 group"
                >
                  {/* Author & Meta Row */}
                  <div className="flex items-center gap-2 text-xs text-neutral-500 font-light mb-2.5 flex-wrap">
                    <div className="w-5 h-5 rounded-none overflow-hidden bg-[#582F0E] shrink-0 border border-neutral-300/50">
                      <img
                        src="/images/artisan-portrait.jpg"
                        alt={article.authorV2?.name || 'Reven Artisan'}
                        width={20}
                        height={20}
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <span className="font-mono text-[11px] text-neutral-800 font-medium">
                      {article.authorV2?.name || 'Reven Artisan'}
                    </span>
                    <span className="text-neutral-300">•</span>
                    <span className="text-[11px] font-mono text-neutral-400">
                      {dateStr}
                    </span>
                  </div>

                  {/* Content + Thumbnail Layout (Fluid, No Overlap on Mobile) */}
                  <div className="flex items-start justify-between gap-4 sm:gap-6">
                    {/* Left Text Block */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <h2 className="font-serif text-lg sm:text-2xl font-normal text-neutral-900 group-hover:text-accent-cognac transition-colors leading-snug line-clamp-2 break-words">
                        <Link to={`/blogs/${blogHandle}/${article.handle}`}>
                          {article.title}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2 font-light hidden sm:block">
                        {article.excerpt ||
                          'Pelajari panduan komparasi mendalam seputar karakter fisik, daya tahan, dan estetika kriya kulit sapi asli Nusantara.'}
                      </p>

                      {/* Footer Row: Tag + Reading Time + Read Link */}
                      <div className="pt-2 flex items-center gap-2.5 sm:gap-3 text-xs flex-wrap">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-accent-cognac font-medium">
                          #{primaryTag}
                        </span>
                        <span className="text-neutral-300">•</span>
                        <span className="text-[11px] font-mono text-neutral-400">
                          4 min baca
                        </span>
                        <span className="text-neutral-300">•</span>
                        <Link
                          to={`/blogs/${blogHandle}/${article.handle}`}
                          className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#1A1614] group-hover:text-[#8F4820] transition-colors font-medium"
                        >
                          <span>Baca Catatan</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>

                    {/* Right Thumbnail Image - No border, no box shadow */}
                    <Link
                      to={`/blogs/${blogHandle}/${article.handle}`}
                      className="w-24 h-20 sm:w-36 sm:h-28 lg:w-44 lg:h-32 shrink-0 rounded-none overflow-hidden bg-[#F5F2ED] border border-[#DCD5C8] block group-hover:opacity-95 transition-opacity"
                    >
                      {article.image ? (
                        <img
                          src={getOptimizedShopifyImage(article.image.url, 360)}
                          alt={article.image.altText || article.title}
                          width={176}
                          height={128}
                          loading={idx < 3 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-400">
                          <BookOpen className="w-5 h-5" />
                        </div>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </main>

        {/* Load More Button - Flat Minimalist Luxury */}
        {hasMore && (
          <div className="pt-10 sm:pt-14 pb-8 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 10)}
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-none border border-[#1A1614] bg-transparent hover:bg-[#1A1614] text-[#1A1614] hover:text-[#FAF8F5] text-xs font-mono uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer shadow-xs active:scale-[0.99]"
            >
              <span>Muat Tulisan Lainnya</span>
              <span className="text-[#8F4820] group-hover:text-[#C29B4A] font-semibold">({remainingCount})</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A]" />
            </button>
            <span className="text-[11px] font-mono text-neutral-400 mt-2.5">
              Menampilkan {displayedArticles.length} dari {filteredArticles.length} esai kriya
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
