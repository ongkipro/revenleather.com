import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {formatMoney} from '~/lib/currency';
import {useMilestoneThresholds} from '~/components/cart/CartMilestoneBar';

const COPY = {
  EN: {
    region: 'Atelier Announcement',
    leather: '100% FULL-GRAIN COWHIDE',
    warranty: '1-YEAR WARRANTY',
    laser: 'NAME ENGRAVING AVAILABLE',
    shipping: 'FREE SHIPPING OVER',
  },
  ID: {
    region: 'Pengumuman Atelier',
    leather: '100% KULIT SAPI ASLI',
    warranty: 'GARANSI RESMI 1 TAHUN',
    laser: 'BISA GRAFIR NAMA',
    shipping: 'GRATIS ONGKIR DI ATAS',
  },
  AR: {
    region: 'إعلان الأتيليه',
    leather: 'جلد بقري طبيعي 100%',
    warranty: 'ضمان الحرفية لعام',
    laser: 'نقش الاسم متاح',
    shipping: 'شحن مجاني للطلبات فوق',
  },
} as const;

export const AnnouncementBar: React.FC = () => {
  const rootData = useRouteLoaderData('root') as
    | {
        locale?: {language?: string};
        localization?: {
          country?: {
            currency?: {
              isoCode?: string;
            };
          };
        } | null;
      }
    | undefined;

  const lang = String(rootData?.locale?.language || 'EN').toUpperCase();
  const c = COPY[lang === 'ID' || lang === 'AR' ? lang : 'EN'];
  const currencyCode = rootData?.localization?.country?.currency?.isoCode || 'USD';
  const shippingThreshold = useMilestoneThresholds(currencyCode).tier2Shipping;
  const formattedThreshold = formatMoney(shippingThreshold, currencyCode);

  return (
    <aside
      role="region"
      aria-label={c.region}
      className="bg-[#120F0D] text-[#E5BA82] text-xs font-sans font-medium tracking-[0.06em] sm:tracking-[0.14em] uppercase px-4 select-none relative z-50 h-9 flex items-center justify-center"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center truncate">
        <span className="truncate">
          {/* Phones have room for one full message, so they get the one with a number in it. */}
          <span className="hidden sm:inline">
            {c.leather}
            <span className="text-white/25 mx-2" aria-hidden="true">•</span>
            {c.warranty}
            <span className="text-white/25 mx-2" aria-hidden="true">•</span>
            {c.laser}
            <span className="text-white/25 mx-2 hidden lg:inline" aria-hidden="true">•</span>
          </span>
          <span className="sm:hidden lg:inline">
            {c.shipping}{' '}
            <span className="font-sans tabular-nums">{formattedThreshold}</span>
          </span>
        </span>
      </div>
    </aside>
  );
};
