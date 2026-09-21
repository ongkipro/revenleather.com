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

interface ProductAccordionsProps {
  productTitle?: string;
  descriptionHtml?: string;
}

export function ProductAccordions({
  productTitle,
  descriptionHtml,
}: ProductAccordionsProps) {
  const parsed = parseProductDescription(descriptionHtml);

  return (
    <div className="w-full mt-2">
      {parsed.hasStructuredData ? (
        <Accordion
          type="single"
          collapsible
          defaultValue="specs"
          className="w-full"
        >
          {/* Panel 1: Spesifikasi & Dimensi (Key-Value Spec Grid) */}
          {parsed.specs.length > 0 && (
            <AccordionItem
              value="specs"
              className="border-b border-neutral-200/40"
            >
              <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-accent-cognac" />
                  Spesifikasi &amp; Dimensi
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

          {/* Panel 2: Fitur & Detail Kompartemen */}
          {parsed.features.length > 0 && (
            <AccordionItem
              value="features"
              className="border-b border-neutral-200/40"
            >
              <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
                <span className="flex items-center gap-2">
                  <ListOrdered className="w-4 h-4 text-accent-cognac" />
                  Fitur &amp; Keunggulan Utama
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

          {/* Panel 3: Paket Pembelian & Garansi 1 Tahun */}
          <AccordionItem
            value="warranty"
            className="border-b border-neutral-200/40"
          >
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Box className="w-4 h-4 text-accent-cognac" />
                Paket Pembelian &amp; Garansi 1 Tahun
              </span>
            </AccordionTrigger>
            <AccordionContent className="pt-1 pb-4 space-y-4 text-xs sm:text-sm text-text-secondary leading-relaxed">
              {parsed.packageItems.length > 0 && (
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block mb-2">
                    Kelengkapan Box:
                  </span>
                  <ul className="space-y-1.5 pl-0 list-none">
                    {parsed.packageItems.map((pkg, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-cognac shrink-0" />
                        <span>{pkg}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-neutral-200/60">
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">
                  Jaminan Garansi Resmi:
                </span>
                <p className="text-text-primary">
                  {parsed.warrantyText ||
                    'Garansi Resmi 1 Tahun Reven Leather untuk seluruh jahitan, resleting, dan aksesoris logam. Garansi keaslian bahan 100% kulit sapi asli.'}
                </p>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Panel 4: Panduan Perawatan Kulit Asli */}
          <AccordionItem value="care" className="border-b-0">
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-cognac" />
                Panduan Perawatan Kulit Asli (Leather Care)
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2 pt-1 pb-4 leading-relaxed">
              <p>
                Kulit sapi asli akan membentuk <em>patina</em> alami yang semakin indah dan berkarakter seiring waktu. Berikut tips perawatannya:
              </p>
              <ul className="space-y-1.5 list-disc pl-4 text-xs">
                <li>Bersihkan debu secara berkala menggunakan kain microfiber kering atau sikat berbulu halus.</li>
                <li>Oleskan <em>leather conditioner</em> atau balsam khusus kulit setiap 2–3 bulan untuk menjaga kelenturan alami pori-pori kulit.</li>
                <li>Jika terkena air, segera tepuk perlahan dengan kain kering dan biarkan kering secara alami (hindari penggunaan hair dryer atau sinar matahari langsung).</li>
                <li>Simpan di tempat yang sejuk, kering, dan memiliki sirkulasi udara baik dengan menggunakan dustbag pelindung.</li>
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
                Deskripsi &amp; Spesifikasi Produk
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
                  Produk 100% kulit sapi asli buatan tangan dari workshop Reven Leather.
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
                Paket Pembelian &amp; Garansi 1 Tahun
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2.5 pt-1 pb-4">
              <ul className="space-y-2 list-none pl-0">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
                  <span>
                    <strong>Kelengkapan Paket:</strong> 1x Produk Asli Reven Leather, 1x Hardbox Eksklusif, 1x Kartu Garansi Resmi, 1x Free Gift Kulit Sapi Asli.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
                  <span>
                    <strong>Cakupan Garansi 1 Tahun:</strong> Perbaikan gratis untuk kerusakan jahitan, resleting, dan aksesoris logam.
                  </span>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="care" className="border-b-0">
            <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent-cognac" />
                Panduan Perawatan Kulit Asli (Leather Care)
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2 pt-1 pb-4 leading-relaxed">
              <p>
                Kulit sapi asli akan membentuk <em>patina</em> alami yang semakin indah seiring waktu. Bersihkan berkala dengan kain microfiber kering dan gunakan balsam pelembap kulit setiap 2–3 bulan.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}
