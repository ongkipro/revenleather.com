import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {Link} from '~/components/ui/LocaleLink';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

export const TrustBento: React.FC = () => {
  const rootData = useRouteLoaderData('root') as
    | {
        locale?: {
          language?: string;
        };
      }
    | undefined;

  const rawLang = rootData?.locale?.language
    ? String(rootData.locale.language).toUpperCase()
    : 'EN';
  const currentLanguage: LanguageCode =
    rawLang === 'ID' ? 'ID' : rawLang === 'AR' ? 'AR' : 'EN';
  const t = getTranslations(currentLanguage).home.pillars;

  return (
    <section id="features" className="py-16 sm:py-24 bg-canvas select-none text-text-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single Clean Hairline Ledger Frame (No Card-in-Card Double Border) */}
        <div className="border border-border-strong bg-surface p-8 sm:p-12 lg:p-14">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-[-0.015em] text-text-primary">
              {t.title}
            </h2>
            <div className="w-12 h-px bg-accent-cognac/60 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle">
            {/* Pillar 1 */}
            <div className="space-y-3 pt-6 sm:pt-0 sm:px-5 first:ps-0">
              <h3 className="font-serif text-xl font-medium text-text-primary leading-snug">
                {t.warrantyTitle}
              </h3>
              <p className="text-base text-text-secondary leading-relaxed font-normal">
                {t.warrantyDesc}
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="space-y-3 pt-6 sm:pt-0 sm:px-5">
              <h3 className="font-serif text-xl font-medium text-text-primary leading-snug">
                {t.cowhideTitle}
              </h3>
              <p className="text-base text-text-secondary leading-relaxed font-normal">
                {t.cowhideDesc}
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="space-y-3 pt-6 sm:pt-0 sm:px-5">
              <h3 className="font-serif text-xl font-medium text-text-primary leading-snug">
                {t.laserTitle}
              </h3>
              <p className="text-base text-text-secondary leading-relaxed font-normal">
                {t.laserDesc}
              </p>
              <Link
                to="/collections/gratis-grafir"
                className="inline-flex items-center min-h-8 text-xs font-sans font-semibold uppercase tracking-[0.14em] text-accent-cognac hover:text-text-primary transition-colors pt-1"
              >
                {t.laserLink}
              </Link>
            </div>

            {/* Pillar 4 */}
            <div className="space-y-3 pt-6 sm:pt-0 sm:px-5 last:pe-0">
              <h3 className="font-serif text-xl font-medium text-text-primary leading-snug">
                {t.unboxingTitle}
              </h3>
              <p className="text-base text-text-secondary leading-relaxed font-normal">
                {t.unboxingDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
