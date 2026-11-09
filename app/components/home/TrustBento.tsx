import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

export const TrustBento: React.FC = () => {
  const rootData = useRouteLoaderData('root') as {
    locale?: {
      language?: string;
    };
  } | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.pillars;

  return (
    <section id="features" className="py-16 sm:py-20 bg-[#F5F2EB] select-none text-[#1A1614]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vintage Atelier Charter Frame - Double Hairline Certificate Border */}
        <div className="border border-[#DCD5C8] p-2 bg-[#FAF8F4]">
          <div className="border border-[#DCD5C8] p-8 sm:p-12 lg:p-14 relative">
            {/* Cartographic Coordinates in 4 Corners */}
            <span className="absolute top-2.5 left-3 font-mono text-[9px] text-[#6B6255] tracking-widest uppercase select-none">
              08°05'S • 112°38'E
            </span>
            <span className="absolute top-2.5 right-3 font-mono text-[9px] text-[#6B6255] tracking-widest uppercase select-none">
              MALANG, INDONESIA
            </span>
            <span className="absolute bottom-2.5 left-3 font-mono text-[9px] text-[#6B6255] tracking-widest uppercase select-none">
              REVEN LEATHERCRAFT
            </span>
            <span className="absolute bottom-2.5 right-3 font-mono text-[9px] text-[#6B6255] tracking-widest uppercase select-none">
              EST. 2014
            </span>

            {/* Header: Pure Classical Title */}
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#1A1614]">
                {t.title}
              </h2>
              <div className="w-12 h-px bg-[#C29B4A]/60 mx-auto mt-3" />
            </div>

            {/* 4 Pillars: Clean Classical Roman Ledger */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#E2DACD] pt-2">
              {/* Pillar I */}
              <div className="space-y-2.5 pt-6 sm:pt-0 sm:px-4 first:pl-0">
                <span className="font-serif text-lg text-[#8F4820] italic block">I.</span>
                <h3 className="font-serif text-lg font-normal text-[#1A1614] leading-snug">
                  {t.warrantyTitle}
                </h3>
                <p className="text-xs text-[#5E564E] leading-relaxed font-light">
                  {t.warrantyDesc}
                </p>
              </div>

              {/* Pillar II */}
              <div className="space-y-2.5 pt-6 sm:pt-0 sm:px-4">
                <span className="font-serif text-lg text-[#8F4820] italic block">II.</span>
                <h3 className="font-serif text-lg font-normal text-[#1A1614] leading-snug">
                  {t.cowhideTitle}
                </h3>
                <p className="text-xs text-[#5E564E] leading-relaxed font-light">
                  {t.cowhideDesc}
                </p>
              </div>

              {/* Pillar III */}
              <div className="space-y-2.5 pt-6 sm:pt-0 sm:px-4">
                <span className="font-serif text-lg text-[#8F4820] italic block">III.</span>
                <h3 className="font-serif text-lg font-normal text-[#1A1614] leading-snug">
                  {t.laserTitle}
                </h3>
                <p className="text-xs text-[#5E564E] leading-relaxed font-light">
                  {t.laserDesc}
                </p>
                <Link
                  to="/collections/gratis-grafir"
                  className="text-[11px] font-mono text-[#8F4820] hover:underline inline-block pt-1"
                >
                  {t.laserLink}
                </Link>
              </div>

              {/* Pillar IV */}
              <div className="space-y-2.5 pt-6 sm:pt-0 sm:px-4 last:pr-0">
                <span className="font-serif text-lg text-[#8F4820] italic block">IV.</span>
                <h3 className="font-serif text-lg font-normal text-[#1A1614] leading-snug">
                  {t.unboxingTitle}
                </h3>
                <p className="text-xs text-[#5E564E] leading-relaxed font-light">
                  {t.unboxingDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
