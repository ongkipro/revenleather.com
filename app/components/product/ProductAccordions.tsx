import React from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '~/components/ui/Accordion';
import {ShieldCheck, FileText, Sparkles, CheckCircle2} from 'lucide-react';

interface ProductAccordionsProps {
  productTitle?: string;
  descriptionHtml?: string;
}

export function ProductAccordions({
  productTitle,
  descriptionHtml,
}: ProductAccordionsProps) {
  return (
    <div className="w-full mt-6 pt-5 border-t border-neutral-200/80">
      <h3 className="text-[11px] uppercase tracking-[0.25em] font-mono font-semibold text-neutral-500 mb-3">
        Informasi Lengkap Produk
      </h3>

      <Accordion type="single" collapsible defaultValue="description" className="w-full">
        {/* Panel 1: Deskripsi & Spesifikasi Produk Asli dari Workshop */}
        <AccordionItem value="description" className="border-b border-neutral-200/60">
          <AccordionTrigger className="text-sm font-semibold text-text-primary py-3.5 hover:no-underline">
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-accent-cognac" />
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

        {/* Panel 2: Paket Pembelian & Garansi Servis Resmi */}
        <AccordionItem value="warranty" className="border-b border-neutral-200/60">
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
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
                <span>
                  <strong>Jaminan Keaslian:</strong> Garansi uang kembali 100% jika terbukti bukan kulit sapi asli.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-cognac shrink-0 mt-0.5" />
                <span>
                  <strong>Klaim Praktis:</strong> Cukup hubungi layanan pelanggan Reven Leather dengan menyertakan foto produk dan nomor pesanan.
                </span>
              </li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Panel 3: Panduan Perawatan Kulit Asli */}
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
    </div>
  );
}
