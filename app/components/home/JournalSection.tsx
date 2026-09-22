import React from 'react';
import {Link} from 'react-router';
import {ArrowRight, Calendar, Clock} from 'lucide-react';
import {Heading} from '~/components/ui/Heading';

export interface ArticleItem {
  id: string;
  title: string;
  handle: string;
  publishedAt: string;
  excerpt?: string | null;
  tags?: string[];
  image?: {
    id?: string;
    url: string;
    altText?: string | null;
    width?: number;
    height?: number;
  } | null;
  authorV2?: {
    name?: string | null;
  } | null;
}

export interface JournalSectionProps {
  articles: ArticleItem[];
  blogHandle?: string;
}

export const JournalSection: React.FC<JournalSectionProps> = ({
  articles = [],
  blogHandle = 'jurnal',
}) => {
  // Hanya tampilkan maksimal 3 artikel terbaru
  const displayArticles = (articles || []).slice(0, 3);

  if (displayArticles.length === 0) {
    return null;
  }

  return (
    <section className="py-16 lg:py-24 bg-canvas border-t border-neutral-200/60 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-14 gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-3 max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.28em] text-accent-cognac font-medium block">
              Journal &amp; Chronicles • Atelier Notes
            </span>
            <Heading
              variant="h2"
              className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-text-primary"
            >
              Catatan Kriya &amp; Gaya Hidup
            </Heading>
            <p className="text-text-secondary text-xs sm:text-sm font-light leading-relaxed pt-1">
              Wawasan mendalam seputar anatomi kulit sapi asli pilihan, rahasia perawatan pusaka kulit, dan dedikasi kriya tangan dari atelier Reven Leather.
            </p>
          </div>

          {/* Desktop Link to Full Journal */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              to={`/blogs/${blogHandle}`}
              className="group inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-text-primary hover:text-accent-cognac transition-colors pb-1 border-b border-text-primary/20 hover:border-accent-cognac"
            >
              <span>Buka Seluruh Jurnal</span>
              <ArrowRight className="w-3.5 h-3.5 text-accent-cognac transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {displayArticles.map((article) => {
            const dateStr = new Date(article.publishedAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            const primaryTag = article.tags?.[0] || 'Edukasi';

            return (
              <article
                key={article.id}
                className="group flex flex-col bg-transparent"
              >
                {/* Image Frame - 16:10 Minimal Borderless */}
                <Link
                  to={`/blogs/${blogHandle}/${article.handle}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-[#F5F2ED] block mb-4"
                >
                  {article.image ? (
                    <img
                      src={article.image.url}
                      alt={article.image.altText || article.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-muted font-serif text-sm">
                      Reven Leather
                    </div>
                  )}

                  {/* Subtle Floating Category Tag */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="text-[10px] font-mono tracking-wider text-[#E5BA82] bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-none uppercase font-medium">
                      #{primaryTag}
                    </span>
                  </div>
                </Link>

                {/* Meta Row: Date & Reading Time */}
                <div className="flex items-center gap-2.5 text-[11px] font-mono text-neutral-400 mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#C29B4A]" />
                    <span>{dateStr}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#C29B4A]" />
                    <span>4 min baca</span>
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="font-serif text-lg sm:text-xl font-normal text-text-primary group-hover:text-accent-cognac transition-colors line-clamp-2 leading-snug mb-2">
                  <Link to={`/blogs/${blogHandle}/${article.handle}`}>
                    {article.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-text-secondary line-clamp-2 font-light leading-relaxed mb-4 flex-1">
                  {article.excerpt ||
                    'Panduan komprehensif mengulas karakteristik, daya tahan, dan seni merawat produk kulit sapi asli agar tetap prima.'}
                </p>

                {/* Read Link */}
                <div className="pt-2">
                  <Link
                    to={`/blogs/${blogHandle}/${article.handle}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-text-primary group-hover:text-accent-cognac transition-colors font-medium"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile View All CTA */}
        <div className="mt-8 sm:mt-10 flex justify-center md:hidden">
          <Link
            to={`/blogs/${blogHandle}`}
            className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-none bg-[#1C1917] text-white text-xs font-mono uppercase tracking-[0.2em] hover:bg-accent-cognac transition-all duration-300 shadow-sm"
          >
            <span>Buka Seluruh Jurnal</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E5BA82] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
