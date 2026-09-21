import React, {useState} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Link} from 'react-router';
import {
  Calendar,
  Clock,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Share2,
  Bookmark,
  Check,
  Award,
  ShieldCheck,
  Truck,
  MessageCircle,
  BookOpen,
} from 'lucide-react';
import {StructuredData} from '~/components/seo/StructuredData';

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
    {link: [{rel: 'canonical', href: canonicalUrl}]},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'article'},
    {property: 'og:url', content: canonicalUrl},
    ...(imageUrl ? [{property: 'og:image', content: imageUrl}] : []),
    {property: 'article:published_time', content: article.publishedAt},
    {property: 'article:author', content: article.authorV2?.name || 'Reven Leather Atelier'},
    {property: 'twitter:card', content: 'summary_large_image'},
    {property: 'twitter:title', content: title},
    {property: 'twitter:description', content: description},
    ...(imageUrl ? [{property: 'twitter:image', content: imageUrl}] : []),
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
      articles(first: 4, sortKey: PUBLISHED_AT, reverse: true) {
        nodes {
          id
          title
          handle
          publishedAt
          excerpt
          tags
          image {
            url
            altText
          }
        }
      }
    }
  }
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

    const relatedArticles =
      (data?.blog?.articles?.nodes || [])
        .filter((a: any) => a.handle !== articleHandle)
        .slice(0, 3);

    return {
      blog: data.blog,
      article,
      relatedArticles,
      blogHandle,
    };
  } catch (e) {
    console.error(e);
    throw new Response('Gagal memuat artikel', {status: 500});
  }
}

export default function ArticleRoute() {
  const {article, relatedArticles, blogHandle} = useLoaderData<typeof loader>();
  const [copied, setCopied] = useState(false);

  const dateFormatted = new Date(article.publishedAt).toLocaleDateString(
    'id-ID',
    {day: 'numeric', month: 'long', year: 'numeric'},
  );

  const primaryTag = article.tags?.[0] || 'Kriya Kulit';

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

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt || '',
        url: window.location.href,
      }).catch(() => {});
    } else if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <article className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-10 md:py-16 select-none">
      <StructuredData schema={articleSchema as any} />

      {/* Medium Reading Container - Optimal Line Length */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-8 flex-wrap"
        >
          <Link to="/" className="hover:text-neutral-900 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <Link
            to={`/blogs/${blogHandle}`}
            className="hover:text-neutral-900 transition-colors"
          >
            Jurnal
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <span className="text-neutral-900 font-medium truncate max-w-[220px]">
            {article.title}
          </span>
        </nav>

        {/* Medium-style Article Header */}
        <header className="space-y-4 mb-8">
          {/* Topic Tag */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-accent-cognac font-medium">
              #{primaryTag}
            </span>
          </div>

          {/* Article Main Headline */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-neutral-900 tracking-tight leading-[1.25]">
            {article.title}
          </h1>

          {/* Subtitle / Excerpt */}
          {article.excerpt && (
            <p className="font-light text-base sm:text-lg text-neutral-600 leading-relaxed pt-1">
              {article.excerpt}
            </p>
          )}

          {/* Medium Author Row Bar */}
          <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-4">
            {/* Author Avatar + Meta */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#582F0E] text-[#E5BA82] flex items-center justify-center font-serif text-base font-bold shadow-xs shrink-0">
                R
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-neutral-900">
                    {article.authorV2?.name || 'Reven Leather Atelier'}
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full bg-[#C29B4A]/15 text-accent-cognac text-[9px] font-mono uppercase tracking-wider font-semibold">
                    Artisan
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-light">
                  <time dateTime={article.publishedAt}>{dateFormatted}</time>
                  <span>•</span>
                  <span>4 menit baca</span>
                </div>
              </div>
            </div>

            {/* Actions: Share & Copy */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Bagikan artikel"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-200 hover:border-neutral-900 text-neutral-700 hover:text-neutral-900 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer bg-white"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Bagikan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image - Clean with Minimal Caption */}
        {article.image && (
          <figure className="mb-10 sm:mb-12">
            <div className="rounded-2xl overflow-hidden bg-[#F5F2ED] aspect-[16/10] shadow-sm">
              <img
                src={article.image.url}
                alt={article.image.altText || article.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            {article.image.altText && (
              <figcaption className="text-center text-xs text-neutral-400 font-light italic pt-2">
                {article.image.altText}
              </figcaption>
            )}
          </figure>
        )}

        {/* Medium-Grade Body Content */}
        <div className="prose prose-neutral max-w-none prose-p:font-serif prose-p:text-[18px] sm:prose-p:text-[19px] prose-p:leading-[1.85] prose-p:text-neutral-800 prose-p:font-light prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:text-neutral-900 prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:text-neutral-900 prose-h3:mt-8 prose-h3:mb-3 prose-blockquote:border-l-2 prose-blockquote:border-accent-cognac prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:font-serif prose-blockquote:text-xl prose-blockquote:text-neutral-700 prose-blockquote:my-8 prose-li:font-serif prose-li:text-[18px] prose-li:leading-relaxed prose-li:text-neutral-800 prose-img:rounded-xl prose-img:shadow-sm">
          <div dangerouslySetInnerHTML={{__html: article.contentHtml}} />
        </div>

        {/* Tags Row */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-12 pt-6 border-t border-neutral-200/80 flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono text-neutral-400">Topik:</span>
            {article.tags.map((tag: string) => (
              <Link
                key={tag}
                to={`/blogs/${blogHandle}`}
                className="px-3 py-1 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-mono transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        {/* Medium-style Author Bio Footer Box */}
        <div className="mt-12 p-6 sm:p-8 bg-white border border-neutral-200/80 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#582F0E] text-[#E5BA82] flex items-center justify-center font-serif text-xl font-bold shadow-xs shrink-0">
              R
            </div>
            <div className="space-y-1">
              <div className="font-serif text-base font-normal text-neutral-900">
                Ditulis oleh Tim Artisan Reven Leather
              </div>
              <p className="text-xs text-neutral-500 font-light leading-relaxed max-w-md">
                Pusat kerajinan kulit sapi murni Bululawang, Malang. Berdedikasi melestarikan kriya berkualitas tinggi sejak 2014.
              </p>
            </div>
          </div>

          <Link
            to="/pages/tentang-kami"
            className="px-5 py-2.5 rounded-full border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors text-xs font-mono uppercase tracking-wider shrink-0"
          >
            Profil Atelier
          </Link>
        </div>

        {/* Related Articles - Medium Story Cards */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-10 border-t border-neutral-200/80 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-normal text-neutral-900">
                Bacaan Selanjutnya
              </h3>
              <Link
                to={`/blogs/${blogHandle}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-accent-cognac hover:text-[#582F0E] transition-colors font-medium"
              >
                <span>Lihat Semua Jurnal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedArticles.map((rel: any) => (
                <Link
                  key={rel.id}
                  to={`/blogs/${blogHandle}/${rel.handle}`}
                  className="group flex flex-col bg-transparent"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#F5F2ED] mb-3">
                    {rel.image ? (
                      <img
                        src={rel.image.url}
                        alt={rel.image.altText || rel.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-400">
                        <BookOpen className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 mb-1">
                    {new Date(rel.publishedAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <h4 className="font-serif text-sm font-normal text-neutral-900 group-hover:text-accent-cognac transition-colors line-clamp-2 leading-snug">
                    {rel.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back Link to Journal */}
        <div className="mt-12 text-center">
          <Link
            to={`/blogs/${blogHandle}`}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Indeks Jurnal</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
