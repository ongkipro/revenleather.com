import React from 'react';
import {Link} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {getOptimizedShopifyImage} from '~/lib/images';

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
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-b border-[#DCD5C8]/80 select-none text-[#1A1614]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Pure Classical Title without Sub-headline */}
        <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#1A1614]">
            Atelier Notes &amp; Craft Insights
          </h2>
          <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3" />
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {displayArticles.map((article) => {
            const dateStr = new Date(article.publishedAt).toLocaleDateString('en-US', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            const primaryTag = article.tags?.[0] || 'Craft';

            return (
              <article
                key={article.id}
                className="group flex flex-col bg-transparent"
              >
                {/* Image Frame - 16:10 Minimal Archival Frame */}
                <Link
                  to={`/blogs/${blogHandle}/${article.handle}`}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-none bg-[#EFECE6] border border-[#DCD5C8] block mb-4"
                >
                  {article.image ? (
                    <img
                      src={getOptimizedShopifyImage(article.image.url, 600)}
                      alt={article.image.altText || article.title}
                      width={600}
                      height={375}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#A69B89] font-serif text-sm">
                      Reven Atelier
                    </div>
                  )}

                  {/* Physical Archival Tag */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#1A1614] bg-[#FAF8F5]/95 backdrop-blur-xs px-2.5 py-1 border border-[#DCD5C8] font-medium shadow-xs">
                      {primaryTag}
                    </span>
                  </div>
                </Link>

                {/* Archival Meta: Date & Read Time */}
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#8F4820] uppercase mb-2 font-medium">
                  <span>{dateStr}</span>
                  <span className="text-[#A69B89]">•</span>
                  <span>4 MIN READ</span>
                </div>

                {/* Article Title */}
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#1A1614] group-hover:text-[#8F4820] transition-colors line-clamp-2 leading-snug mb-2.5">
                  <Link to={`/blogs/${blogHandle}/${article.handle}`}>
                    {article.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-[13px] text-[#5E564E] line-clamp-2 font-light leading-relaxed mb-4 flex-1">
                  {article.excerpt ||
                    'Comprehensive notes examining the characteristics, longevity, and timeless care of authentic full-grain leather goods.'}
                </p>

                {/* Read Link */}
                <div className="pt-3 border-t border-[#DCD5C8]/50">
                  <Link
                    to={`/blogs/${blogHandle}/${article.handle}`}
                    className="inline-flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-[0.2em] text-[#1A1614] group-hover:text-[#8F4820] transition-colors font-medium"
                  >
                    <span>Read Entry</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Atelier Archive Link - Pure Minimalist Frameless */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            to={`/blogs/${blogHandle}`}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#1A1614] hover:text-[#8F4820] transition-colors"
          >
            <span>View Complete Journal</span>
            <ArrowRight className="w-4 h-4 text-[#C29B4A] transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
