import React from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '~/components/ui/Accordion';
import {parseProductDescription} from '~/lib/productDescriptionParser';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface ProductAccordionsProps {
  descriptionHtml?: string;
  language?: LanguageCode;
  /** Localized label of the complimentary gift packed with this product, if any. */
  giftLabel?: string;
}

export function ProductAccordions({
  descriptionHtml,
  language = 'EN',
  giftLabel,
}: ProductAccordionsProps) {
  const parsed = parseProductDescription(descriptionHtml);
  const listsGift = parsed.packageItems.some((item) =>
    /bonus|gift|hadiah|هدية/i.test(item),
  );
  const packageItems =
    giftLabel && !listsGift
      ? [...parsed.packageItems, giftLabel]
      : parsed.packageItems;
  const t = getTranslations(language).accordions;

  return (
    <div className="w-full mt-2">
      {parsed.hasStructuredData ? (
        <Accordion
          type="single"
          collapsible
          defaultValue="specs"
          className="w-full"
        >
          {/* Panel 1: Material & Specifications */}
          {parsed.specs.length > 0 && (
            <AccordionItem
              value="specs"
              className="border-b border-border-subtle"
            >
              <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
                <span>{t.specsTitle}</span>
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-4">
                <div className="space-y-2 text-sm">
                  {parsed.specs.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-1 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-text-muted font-sans text-xs uppercase tracking-[0.12em] shrink-0">
                        {item.label}
                      </span>
                      <span className="text-text-primary font-sans font-medium text-end">
                        {/* A number and its unit stay on one line. */}
                        {item.value.replace(/(\d) (cm|mm|kg|g)\b/g, '$1\u00a0$2')}
                      </span>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Panel 2: Key Features & Architectural Details */}
          {parsed.features.length > 0 && (
            <AccordionItem
              value="features"
              className="border-b border-border-subtle"
            >
              <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
                <span>{t.featuresTitle}</span>
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-4 space-y-3 text-base text-text-secondary leading-relaxed">
                {parsed.story && (
                  <p className="text-base text-text-secondary leading-relaxed font-serif italic">
                    “{parsed.story}”
                  </p>
                )}
                <ul className="space-y-2 pl-0 list-none text-sm">
                  {parsed.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rotate-45 bg-accent-cognac shrink-0 mt-2"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          )}

          {/* Panel 3: Packaging & 1-Year Master Craftsman Warranty */}
          <AccordionItem
            value="warranty"
            className="border-b border-border-subtle"
          >
            <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
              <span>{t.packagingTitle}</span>
            </AccordionTrigger>
            <AccordionContent className="pt-1 pb-4 space-y-4 text-base text-text-secondary leading-relaxed">
              {packageItems.length > 0 && (
                <div>
                  <span className="text-xs font-sans font-medium uppercase tracking-[0.12em] text-text-muted block mb-2">
                    {t.unboxingLabel}
                  </span>
                  <ul className="space-y-1.5 pl-0 list-none text-sm">
                    {packageItems.map((pkg, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rotate-45 bg-accent-cognac shrink-0"
                        />
                        <span>{pkg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-1">
                <span className="text-xs font-sans font-medium uppercase tracking-[0.12em] text-text-muted block mb-1.5">
                  {t.warrantyCoverageLabel}
                </span>
                <p className="text-base text-text-primary leading-relaxed">
                  {parsed.warrantyText || t.defaultWarrantyText}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Panel 4: Leather Care Guide */}
          <AccordionItem value="care" className="border-b-0">
            <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
              <span>{t.careTitle}</span>
            </AccordionTrigger>
            <AccordionContent className="text-base text-text-secondary space-y-2.5 pt-1 pb-4 leading-relaxed">
              <p className="text-base text-text-secondary leading-relaxed">
                {t.careIntro}
              </p>
              <ul className="space-y-1.5 list-disc ps-5 text-sm">
                <li>{t.careTip1}</li>
                <li>{t.careTip2}</li>
                <li>{t.careTip3}</li>
                <li>{t.careTip4}</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ) : (
        <Accordion
          type="single"
          collapsible
          defaultValue="description"
          className="w-full"
        >
          <AccordionItem
            value="description"
            className="border-b border-border-subtle"
          >
            <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
              <span>{t.fallbackDescriptionTitle}</span>
            </AccordionTrigger>
            <AccordionContent className="text-base text-text-secondary space-y-3 pt-1 pb-4 leading-relaxed">
              {descriptionHtml ? (
                <div
                  className="prose prose-neutral max-w-none text-base text-text-secondary leading-relaxed space-y-2
                    [&_h2]:font-serif [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-text-primary [&_h2]:mt-3 [&_h2]:mb-1
                    [&_h3]:font-serif [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-text-primary [&_h3]:mt-3 [&_h3]:mb-1
                    [&_p]:text-base [&_p]:leading-relaxed [&_p]:mb-2
                    [&_ul]:list-disc [&_ul]:ps-5 [&_ul]:space-y-1 [&_ul]:mb-2
                    [&_li]:text-sm [&_li]:leading-normal
                    [&_strong]:text-text-primary [&_strong]:font-medium"
                  dangerouslySetInnerHTML={{__html: descriptionHtml}}
                />
              ) : (
                <p className="text-base text-text-muted">
                  Handcrafted 100% full-grain cowhide leather piece from Reven
                  Leather atelier.
                </p>
              )}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="warranty"
            className="border-b border-border-subtle"
          >
            <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
              <span>{t.packagingTitle}</span>
            </AccordionTrigger>
            <AccordionContent className="text-base text-text-secondary space-y-2.5 pt-1 pb-4">
              <p className="text-text-primary text-base leading-relaxed">
                {t.defaultWarrantyText}
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="care" className="border-b-0">
            <AccordionTrigger className="text-sm font-sans font-semibold text-text-primary py-3.5 hover:no-underline">
              <span>{t.careTitle}</span>
            </AccordionTrigger>
            <AccordionContent className="text-base text-text-secondary space-y-2.5 pt-1 pb-4 leading-relaxed">
              <p className="text-base text-text-secondary leading-relaxed">
                {t.careIntro}
              </p>
              <ul className="space-y-1.5 list-disc ps-5 text-sm">
                <li>{t.careTip1}</li>
                <li>{t.careTip2}</li>
                <li>{t.careTip3}</li>
                <li>{t.careTip4}</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}
