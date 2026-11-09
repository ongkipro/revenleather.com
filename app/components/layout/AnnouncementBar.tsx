import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';

const COPY = {
  EN: {region: 'Atelier Announcement', leather: '100% FULL-GRAIN COWHIDE', warranty: '1-YEAR CRAFTSMANSHIP WARRANTY', laser: 'BESPOKE LASER MONOGRAMMING', shipping: 'FREE WORLDWIDE SHIPPING OVER'},
  ID: {region: 'Pengumuman Atelier', leather: '100% KULIT SAPI ASLI FULL-GRAIN', warranty: 'GARANSI RESMI 1 TAHUN', laser: 'GRAFIR LASER NAMA', shipping: 'GRATIS ONGKIR DI ATAS'},
  AR: {region: 'إعلان الأتيليه', leather: 'جلد بقري طبيعي كامل 100%', warranty: 'ضمان الحرفية لمدة عام', laser: 'نقش ليزر مخصص', shipping: 'شحن مجاني للطلبات فوق'},
} as const;

export const AnnouncementBar: React.FC = () => {
  const rootData = useRouteLoaderData('root') as {
    locale?: {language?: string};
    localization?: {
      country?: {
        currency?: {
          isoCode?: string;
        };
      };
    } | null;
  } | undefined;

  const lang = String(rootData?.locale?.language || 'EN').toUpperCase();
  const c = COPY[lang === 'ID' || lang === 'AR' ? lang : 'EN'];
  const currencyCode = rootData?.localization?.country?.currency?.isoCode || 'USD';
  const shippingThreshold = useMilestoneThresholds(currencyCode).tier2Shipping;
  const formattedThreshold = formatMoney(shippingThreshold, currencyCode);

  return (
    <aside
      role="region"
      aria-label={c.region}
      className="bg-[#0E0C0A] text-[#C29B4A] text-[10px] sm:text-[11px] font-mono tracking-[0.22em] uppercase px-4 select-none relative z-50 h-8 sm:h-9 flex items-center justify-center"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center truncate">
        <span>
          EST. 2014 <span className="text-white/20 mx-2">•</span> {c.leather} <span className="text-white/20 mx-2">•</span> {c.warranty} <span className="text-white/20 mx-2 hidden sm:inline">•</span> <span className="hidden sm:inline">{c.laser}</span> <span className="text-white/20 mx-2 hidden md:inline">•</span> <span className="hidden md:inline">{c.shipping} {formattedThreshold}</span>
        </span>
      </div>
    </aside>
  );
};
