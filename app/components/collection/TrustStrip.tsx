import {ShieldCheck, Award, PenTool, Truck} from 'lucide-react';
import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

/** Four-pillar assurance strip shown under collection grids. */
export function TrustStrip({shippingThreshold}: {shippingThreshold: string}) {
  const ui = useUi();
  const items = [
    {Icon: ShieldCheck, title: ui.trustWarrantyTitle, body: ui.trustWarrantyBody},
    {Icon: Award, title: ui.trustLeatherTitle, body: ui.trustLeatherBody},
    {Icon: PenTool, title: ui.trustLaserTitle, body: ui.trustLaserBody},
    {Icon: Truck, title: fill(ui.trustShippingTitle, {amount: shippingThreshold}), body: ui.trustShippingBody},
  ];
  return (
    <section className="bg-[#FAF8F5] border-t border-[#DCD5C8] py-10">
      <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {items.map(({Icon, title, body}) => (
          <li key={title} className="flex flex-col items-center">
            <Icon className="w-5 h-5 text-[#C29B4A] mb-2.5" aria-hidden="true" />
            <p className="text-[11px] uppercase font-mono tracking-[0.2em] font-semibold text-[#1A1614]">
              {title}
            </p>
            <p className="text-xs text-[#57534E] mt-1">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
