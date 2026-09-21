import React from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '~/components/ui/Accordion';
import {ShieldCheck, Sparkles, Layers, Box, CheckCircle2} from 'lucide-react';

interface ProductAccordionsProps {
  productTitle?: string;
  descriptionHtml?: string;
}

export function ProductAccordions({
  productTitle,
  descriptionHtml,
}: ProductAccordionsProps) {
  return (
    <div className="w-full mt-8 pt-6 border-t border-border-subtle">
      <h3 className="text-xs uppercase tracking-wider font-semibold text-text-tertiary mb-3">
        Informasi Lengkap Produk
      </h3>

      <Accordion type="single" collapsible defaultValue="specs" className="w-full">
        {/* Panel 1: Detail & Spesifikasi Bahan */}
        <AccordionItem value="specs">
          <AccordionTrigger className="text-sm font-semibold text-text-primary">
            <span className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent-cognac" />
              Detail & Spesifikasi Bahan
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-3">
            <ul className="space-y-2 list-none pl-0">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                <span>
                  <strong>Material Kulit:</strong> 100% Kulit Sapi Asli (Full Grain / Crazy Horse grade A berkualitas ekspor).
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                <span>
                  <strong>Lapisan Furing Dalam:</strong> Kain beludru suede lembut yang melindungi smartphone dan kacamata dari goresan.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                <span>
                  <strong>Hardware & Zipper:</strong> Resleting logam kuningan solid (heavy duty brass) anti-macet dan anti-karat.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-cognac shrink-0 mt-0.5" />
                <span>
                  <strong>Konstruksi Jahitan:</strong> Benang nilon berlilin (waxed nylon thread) berkekuatan tinggi dengan kerapatan ganda.
                </span>
              </li>
            </ul>

            {descriptionHtml && (
              <div
                className="mt-4 pt-4 border-t border-border-subtle/50 prose prose-sm text-text-secondary max-w-none text-xs"
                dangerouslySetInnerHTML={{__html: descriptionHtml}}
              />
            )}
          </AccordionContent>
        </AccordionItem>

        {/* Panel 2: Kompartemen & Kapasitas */}
        <AccordionItem value="capacity">
          <AccordionTrigger className="text-sm font-semibold text-text-primary">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent-cognac" />
              Kompartemen & Kapasitas
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2">
            <p>
              Dirancang dengan kompartemen fungsional untuk memudahkan mobilitas harian pria modern:
            </p>
            <ul className="space-y-1.5 list-disc pl-5">
              <li>Kompartemen utama luas muat dompet, kunci kendaraan, dan smartphone ukuran besar (hingga 6.7 inci).</li>
              <li>Slot kartu interior terdedikasi untuk akses cepat kartu debit/kredit/e-toll.</li>
              <li>Saku rahasia beresleting di bagian dalam untuk menyimpan uang tunai darurat atau dokumen penting.</li>
              <li>Tali genggam ergonomis (hand-strap) berbahan kulit senada yang nyaman digenggam.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Panel 3: Paket Free Gift & Unboxing */}
        <AccordionItem value="gift">
          <AccordionTrigger className="text-sm font-semibold text-text-primary">
            <span className="flex items-center gap-2">
              <Box className="w-4 h-4 text-accent-cognac" />
              Paket Free Gift & Unboxing
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2">
            <p>
              Setiap pesanan dikemas secara mewah, siap dijadikan kado istimewa untuk diri sendiri maupun orang terkasih:
            </p>
            <ul className="space-y-1.5 list-disc pl-5">
              <li><strong>Hardbox Eksklusif:</strong> Kotak kemasan premium kokoh bermagnet dengan logo emas Reven Leather.</li>
              <li><strong>FREE Bonus Kulit Asli:</strong> Dilengkapi dompet STNK atau card holder kulit sapi asli gratis di dalam paket.</li>
              <li><strong>Dustbag Pelindung:</strong> Sarung kain pelindung anti-debu untuk penyimpanan jangka panjang.</li>
              <li><strong>Official Warranty Card:</strong> Kartu sertifikat garansi resmi keaslian 1 tahun.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Panel 4: Ketentuan Garansi 1 Tahun */}
        <AccordionItem value="warranty">
          <AccordionTrigger className="text-sm font-semibold text-text-primary">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent-cognac" />
              Ketentuan Garansi 1 Tahun
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-xs sm:text-sm text-text-secondary space-y-2">
            <p>
              Reven Leather memberikan komitmen perlindungan purna jual tanpa ribet:
            </p>
            <ul className="space-y-1.5 list-disc pl-5">
              <li><strong>Cakupan Garansi:</strong> Gratis perbaikan untuk jahitan yang terlepas, resleting macet/rusak, dan pengait tali logam yang patah selama 12 bulan sejak tanggal pembelian.</li>
              <li><strong>Klaim Mudah:</strong> Cukup hubungi WhatsApp Customer Care Reven Leather dengan menunjukkan nomor pesanan atau kartu garansi.</li>
              <li><strong>Jaminan Kulit Asli:</strong> Garansi uang kembali 100% jika produk terbukti bukan berasal dari kulit sapi asli melalui uji bakar atau uji lab.</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
