import React, {useState, useMemo} from 'react';
import type {MetaFunction, LoaderFunctionArgs} from 'react-router';
import {useLoaderData, Link} from 'react-router';
import {
  Calendar,
  Clock,
  ChevronRight,
  ArrowRight,
  Sparkles,
  BookOpen,
  Share2,
  Bookmark,
  ShieldCheck,
  Award,
  Truck,
  MessageCircle,
} from 'lucide-react';
import {StructuredData} from '~/components/seo/StructuredData';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const title =
    data?.blog?.seo?.title ||
    `${data?.blog?.title || 'Jurnal'} - Catatan Kriya & Karakter Kulit Asli | Reven Leather`;
  const description =
    data?.blog?.seo?.description ||
    'Eksplorasi wawasan mendalam seputar anatomi kulit sapi asli (Crazy Horse, Pull-Up, Nappa), tips perawatan bebas jamur, dan etika busana pria dari artisan Reven Leather.';

  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'twitter:card', content: 'summary_large_image'},
    {property: 'twitter:title', content: title},
    {property: 'twitter:description', content: description},
  ];
};

const BLOG_QUERY = `#graphql
  query BlogDetail(
    $blogHandle: String!
    $first: Int = 30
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
        first: 30,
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

  const articles: ArticleNode[] = blog.articles?.nodes || [];

  // Extract all unique tags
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

  // Schema Collection/Blog Structured Data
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

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 py-10 md:py-16 select-none">
      <StructuredData schema={blogSchema as any} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-8"
        >
          <Link to="/" className="hover:text-neutral-900 transition-colors">
            Beranda
          </Link>
          <ChevronRight className="w-3 h-3 text-neutral-400" />
          <span className="text-neutral-900 font-medium">Jurnal Atelier</span>
        </nav>

        {/* Medium-style Publication Header */}
        <header className="border-b border-neutral-200/80 pb-8 sm:pb-12 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium block">
                Atelier Chronicles • Stories of Craft
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-neutral-900 font-normal tracking-tight leading-tight">
                Jurnal Reven Leather
              </h1>
              <p className="text-neutral-600 text-sm sm:text-base font-light leading-relaxed">
                Eksplorasi wawasan seputar karakter kulit sapi murni Nusantara, panduan perawatan pusaka kulit bebas jamur, serta cerita dedikasi tangan perajin Bululawang, Malang.
              </p>
            </div>

            {/* Publication Stats / Motto */}
            <div className="hidden lg:flex flex-col items-end text-right text-xs font-mono text-neutral-400 space-y-1">
              <span className="text-neutral-900 font-medium tracking-wide">
                {articles.length} Esai Kriya
              </span>
              <span>Terbit Berkala • Kurasi Pengrajin</span>
            </div>
          </div>

          {/* Medium Topic Pills Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pt-8 pb-2 scrollbar-none">
            {allTags.slice(0, 10).map((tag) => {
              const isActive = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'bg-white/80 hover:bg-neutral-200/60 text-neutral-600 border border-neutral-200/60'
                  }`}
                >
                  {tag === 'Semua' ? 'Semua Topik' : `#${tag}`}
                </button>
              );
            })}
          </div>
        </header>

        {/* Medium-Style Main Content Layout (Feed + Right Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Main Feed Column (8 cols) */}
          <main className="lg:col-span-8 divide-y divide-neutral-200/70">
            {filteredArticles.length === 0 ? (
              <div className="py-16 text-center text-neutral-400 font-serif text-lg">
                Tidak ada artikel dalam topik ini.
              </div>
            ) : (
              filteredArticles.map((article: ArticleNode, idx: number) => {
                const dateStr = new Date(article.publishedAt).toLocaleDateString(
                  'id-ID',
                  {day: 'numeric', month: 'short', year: 'numeric'},
                );
                const primaryTag = article.tags?.[0] || 'Kriya';

                return (
                  <article
                    key={article.id}
                    className="py-7 sm:py-8 first:pt-0 group flex items-start justify-between gap-4 sm:gap-6"
                  >
                    {/* Left Column: Author + Title + Excerpt + Meta Info */}
                    <div className="flex-1 space-y-2.5 pr-2">
                      {/* Author & Date Row ala Medium */}
                      <div className="flex items-center gap-2.5 text-xs text-neutral-500 font-light">
                        <div className="w-5 h-5 rounded-full bg-[#582F0E] text-[#E5BA82] flex items-center justify-center font-serif text-[10px] font-bold">
                          R
                        </div>
                        <span className="font-mono text-[11px] text-neutral-700 truncate max-w-[140px]">
                          {article.authorV2?.name || 'Reven Artisan'}
                        </span>
                        <span>•</span>
                        <span className="text-[11px] font-mono text-neutral-400">
                          {dateStr}
                        </span>
                      </div>

                      {/* Article Title */}
                      <h2 className="font-serif text-lg sm:text-2xl font-bold sm:font-normal text-neutral-900 group-hover:text-accent-cognac transition-colors leading-snug line-clamp-2">
                        <Link to={`/blogs/${blogHandle}/${article.handle}`}>
                          {article.title}
                        </Link>
                      </h2>

                      {/* Excerpt */}
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed line-clamp-2 font-light">
                        {article.excerpt ||
                          'Pelajari panduan komparasi mendalam seputar karakter fisik, daya tahan, dan estetika kriya kulit sapi asli Nusantara.'}
                      </p>

                      {/* Footer Row: Tag + Reading Time + Read Link */}
                      <div className="pt-2 flex items-center gap-3 text-xs">
                        <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[10px] font-mono uppercase tracking-wider">
                          {primaryTag}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-400">
                          4 min baca
                        </span>
                        <span className="text-neutral-300">•</span>
                        <Link
                          to={`/blogs/${blogHandle}/${article.handle}`}
                          className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-accent-cognac hover:text-[#582F0E] transition-colors font-medium"
                        >
                          <span>Baca</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>

                    {/* Right Column: Medium Thumbnail (Aspect Square / 4:3) */}
                    <Link
                      to={`/blogs/${blogHandle}/${article.handle}`}
                      className="relative w-24 h-24 sm:w-36 sm:h-28 lg:w-44 lg:h-32 shrink-0 rounded-2xl overflow-hidden bg-[#F5F2ED] block group-hover:shadow-md transition-all duration-300"
                    >
                      {article.image ? (
                        <img
                          src={article.image.url}
                          alt={article.image.altText || article.title}
                          loading={idx < 4 ? 'eager' : 'lazy'}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-neutral-400">
                          <BookOpen className="w-6 h-6" />
                        </div>
                      )}
                    </Link>
                  </article>
                );
              })
            )}
          </main>

          {/* Right Sidebar Column (4 cols) - Medium Staff Picks & Atelier Identity */}
          <aside className="lg:col-span-4 space-y-8 border-t lg:border-t-0 lg:border-l border-neutral-200/80 pt-8 lg:pt-0 lg:pl-10">
            {/* Atelier Identity Box */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent-cognac font-medium block">
                Tentang Jurnal Ini
              </span>
              <h3 className="font-serif text-lg font-normal text-neutral-900">
                Pusat Wawasan Kriya Kulit Sapi Asli
              </h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-light">
                Dikelola langsung oleh kurator kriya Reven Leather di Bululawang, Malang. Kami menyajikan panduan faktual mengenai jenis penyamakan, cara merawat patina, hingga tips membedakan kulit asli vs imitasi.
              </p>
              <div className="pt-1">
                <Link
                  to="/pages/tentang-kami"
                  className="text-xs font-mono uppercase tracking-wider text-neutral-900 hover:text-accent-cognac transition-colors underline underline-offset-4 font-medium"
                >
                  Profil Studio Atelier →
                </Link>
              </div>
            </div>

            {/* Popular Topics / Tags */}
            <div className="pt-6 border-t border-neutral-200/70 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 font-medium block">
                Rekomendasi Topik
              </span>
              <div className="flex flex-wrap gap-2">
                {allTags.slice(1, 8).map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTag(t)}
                    className="px-3 py-1.5 rounded-full bg-white text-neutral-700 hover:bg-neutral-900 hover:text-white transition-colors text-xs font-mono border border-neutral-200/80 cursor-pointer"
                  >
                    #{t}
                  </button>
                ))}
              </div>
            </div>

            {/* Staff Picks (Top 3 articles) */}
            <div className="pt-6 border-t border-neutral-200/70 space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-400 font-medium block">
                Pilihan Kurator Atelier
              </span>
              <div className="space-y-4">
                {articles.slice(0, 3).map((a, i) => (
                  <Link
                    key={a.id}
                    to={`/blogs/${blogHandle}/${a.handle}`}
                    className="group block space-y-1"
                  >
                    <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                      <span>N° 0{i + 1}</span>
                      <span>•</span>
                      <span>{a.tags?.[0] || 'Kriya'}</span>
                    </div>
                    <h4 className="font-serif text-sm font-normal text-neutral-900 group-hover:text-accent-cognac transition-colors line-clamp-2 leading-snug">
                      {a.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>

            {/* Catalog Banner Teaser */}
            <div className="p-6 bg-[#1C1917] text-white rounded-2xl space-y-3 shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5BA82]">
                Koleksi Resmi
              </span>
              <h4 className="font-serif text-base font-normal text-white">
                Sentuhan Kulit Sapi Pilihan Nusantara
              </h4>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Setiap karya dibuat dengan garansi resmi 1 tahun servis gratis langsung dari workshop.
              </p>
              <Link
                to="/collections/all"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#E5BA82] hover:text-white transition-colors pt-1"
              >
                <span>Buka Katalog →</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
