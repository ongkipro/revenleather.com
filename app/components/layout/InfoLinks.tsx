import React from 'react';
import {useRouteLoaderData} from 'react-router';
import {ArrowRight} from 'lucide-react';
import {Link} from '~/components/ui/LocaleLink';

type Group = 'help' | 'brand' | 'legal';

const GROUPS: Record<Group, string[]> = {
  help: ['contact-us', 'faq', 'shipping', 'returns', 'warranty', 'leather-care'],
  brand: ['about-us', 'our-heritage', 'materials-craftsmanship', 'bespoke-corporate', 'contact-us'],
  legal: ['privacy', 'terms', 'returns', 'shipping', 'contact-us'],
};

const LABELS: Record<'EN' | 'ID' | 'AR', Record<string, string>> = {
  EN: {
    help: 'More help',
    brand: 'More about Reven Leather',
    legal: 'Other policies',
    'contact-us': 'Contact us',
    faq: 'Frequently asked questions',
    shipping: 'Shipping and tracking',
    returns: 'Returns and refunds',
    warranty: 'Warranty',
    'leather-care': 'Leather care',
    'about-us': 'About us',
    'our-heritage': 'Our story',
    'materials-craftsmanship': 'Materials and craftsmanship',
    'bespoke-corporate': 'Engraving and corporate orders',
    privacy: 'Privacy policy',
    terms: 'Terms of service',
  },
  ID: {
    help: 'Bantuan lainnya',
    brand: 'Lebih jauh tentang Reven Leather',
    legal: 'Kebijakan lainnya',
    'contact-us': 'Hubungi kami',
    faq: 'Pertanyaan umum',
    shipping: 'Pengiriman & pelacakan',
    returns: 'Pengembalian barang & dana',
    warranty: 'Garansi',
    'leather-care': 'Perawatan kulit',
    'about-us': 'Tentang kami',
    'our-heritage': 'Kisah kami',
    'materials-craftsmanship': 'Material & pengerjaan',
    'bespoke-corporate': 'Grafir & pesanan korporat',
    privacy: 'Kebijakan privasi',
    terms: 'Syarat & ketentuan',
  },
  AR: {
    help: 'مزيد من المساعدة',
    brand: 'المزيد عن ريفين ليذر',
    legal: 'سياسات أخرى',
    'contact-us': 'تواصل معنا',
    faq: 'الأسئلة الشائعة',
    shipping: 'الشحن والتتبع',
    returns: 'الإرجاع والاسترداد',
    warranty: 'الضمان',
    'leather-care': 'العناية بالجلد',
    'about-us': 'من نحن',
    'our-heritage': 'قصتنا',
    'materials-craftsmanship': 'المواد والحرفية',
    'bespoke-corporate': 'النقش وطلبات الشركات',
    privacy: 'سياسة الخصوصية',
    terms: 'الشروط والأحكام',
  },
};

/** Which set of links a page belongs to; pages that are not listed count as brand pages. */
export function infoGroup(handle: string): Group {
  if (['privacy', 'terms', 'returns', 'data-sharing-opt-out'].includes(handle)) return 'legal';
  return GROUPS.help.includes(handle) ? 'help' : 'brand';
}

/** Links between related info pages, shown below the page text. */
export function InfoLinks({current}: {current: string}) {
  const root = useRouteLoaderData('root') as {locale?: {language?: string}} | undefined;
  const language = root?.locale?.language;
  const labels = LABELS[language === 'ID' || language === 'AR' ? language : 'EN'];
  const group = infoGroup(current);
  const links = GROUPS[group].filter((handle) => handle !== current);

  return (
    <nav aria-labelledby="info-links" className="mt-14 sm:mt-18">
      <h2 id="info-links" className="font-serif text-2xl text-text-primary font-normal mb-3">
        {labels[group]}
      </h2>
      <ul className={`grid sm:grid-cols-2 sm:gap-x-8 ${links.length === 4 ? '' : 'lg:grid-cols-3'}`}>
        {links.map((handle) => (
            <li key={handle} className="border-t border-border-strong">
              <Link
                to={`/pages/${handle}`}
                className="group flex items-center justify-between gap-4 min-h-14 py-3 text-base text-text-primary hover:text-accent-cognac transition-colors"
              >
                {labels[handle]}
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-accent-cognac transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}
