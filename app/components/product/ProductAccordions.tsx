import React from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '~/components/ui/Accordion';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Sliders,
  ListOrdered,
  Box,
} from 'lucide-react';
import {parseProductDescription} from '~/lib/productDescriptionParser';
import {getTranslations} from '~/lib/translations';
import type {LanguageCode} from '~/lib/i18n';

interface ProductAccordionsProps {
  productTitle?: string;
  descriptionHtml?: string;
  language?: LanguageCode;
  /** Localized label of the complimentary gift packed with this product, if any. */
  giftLabel?: string;
}

export function ProductAccordions({
  productTitle,
  descriptionHtml,
  language = 'EN',
  giftLabel,
}: ProductAccordionsProps) {
  const parsed = parseProductDescription(descriptionHtml);
  // Skip the gift line when the (translated) description already lists the bonus.
  const listsGift = parsed.packageItems.some((item) => /bonus|gift|hadiah|هدية/i.test(item));
  const packageItems = giftLabel && !listsGift ? [...parsed.packageItems, giftLabel] : parsed.packageItems;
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
              className="border-b border-neutral-200/40"
            >
              <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-accent-cognac" />
                  {t.specsTitle}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-4">
                <div className="divide-y divide-neutral-200/60 text-xs sm:text-sm">
                  {parsed.specs.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-2.5 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-neutral-500 font-mono text-[11px] uppercase tracking-wider shrink-0">
                        {item.label}
                      </span>
                      <span className="text-text-primary font-medium text-right">
                        {item.value}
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
              className="border-b border-neutral-200/40"
            >
              <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
                <span className="flex items-center gap-2">
                  <ListOrdered className="w-4 h-4 text-accent-cognac" />
                  {t.featuresTitle}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pt-1 pb-4 space-y-3 text-xs sm:text-sm text-text-secondary leading-relaxed">
                {parsed.story && (
                  <p className="text-neutral-600 leading-relaxed font-serif italic pb-2 border-b border-neutral-100">
                    "{parsed.story}"
                  </p>
                )}
                <ul className="space-y-2 pl-0 list-none">
                  {parsed.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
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
            className="border-b border-neutral-200/40"
          >
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Box className="w-4 h-4 text-accent-cognac" />
                {t.packagingTitle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pt-1 pb-4 space-y-4 text-xs sm:text-sm text-text-secondary leading-relaxed">
              {packageItems.length > 0 && (
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">
                    {t.unboxingLabel}
                  </span>
                  <ul className="space-y-1.5 pl-0 list-none">
                    {packageItems.map((pkg, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rotate-45 bg-accent-cognac shrink-0" />
                        <span>{pkg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-neutral-200/60">
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">
                  {t.warrantyCoverageLabel}
                </span>
                <p className="text-text-primary">
                  {parsed.warrantyText || t.defaultWarrantyText}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Panel 4: Leather Care Guide */}
          <AccordionItem value="care" className="border-b-0">
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-cognac" />
                {t.careTitle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2 pt-1 pb-4 leading-relaxed">
              <p>{t.careIntro}</p>
              <ul className="space-y-1.5 list-disc pl-4 text-xs">
                <li>{t.careTip1}</li>
                <li>{t.careTip2}</li>
                <li>{t.careTip3}</li>
                <li>{t.careTip4}</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ) : (
        /* Fallback Accordion for Non-Standard Description HTML */
        <Accordion
          type="single"
          collapsible
          defaultValue="description"
          className="w-full"
        >
          <AccordionItem
            value="description"
            className="border-b border-neutral-200/40"
          >
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-accent-cognac" />
                {t.fallbackDescriptionTitle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-3 pt-1 pb-4 leading-relaxed">
              {descriptionHtml ? (
                <div
                  className="prose prose-neutral prose-sm max-w-none text-xs sm:text-sm text-text-secondary leading-relaxed space-y-2
                    [&_h2]:font-serif [&_h2]:text-base [&_h2]:font-semibold [&_h2]:text-text-primary [&_h2]:mt-3 [&_h2]:mb-1
                    [&_h3]:font-serif [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-text-primary [&_h3]:mt-3 [&_h3]:mb-1
                    [&_p]:leading-relaxed [&_p]:mb-2
                    [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-1 [&_ul]:mb-2
                    [&_li]:text-xs [&_li]:leading-normal
                    [&_strong]:text-text-primary [&_strong]:font-medium"
                  dangerouslySetInnerHTML={{__html: descriptionHtml}}
                />
              ) : (
                <p className="text-xs text-text-muted">
                  Handcrafted 100% full-grain cowhide leather piece from Reven Leather atelier.
                </p>
              )}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="warranty"
            className="border-b border-neutral-200/40"
          >
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent-cognac" />
                {t.packagingTitle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2.5 pt-1 pb-4">
              <p className="text-text-primary text-xs leading-relaxed">
                {t.defaultWarrantyText}
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="care" className="border-b-0">
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-cognac" />
                {t.careTitle}
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2 pt-1 pb-4 leading-relaxed">
              <p>{t.careIntro}</p>
              <ul className="space-y-1.5 list-disc pl-4 text-xs">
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
