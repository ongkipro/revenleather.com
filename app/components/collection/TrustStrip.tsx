import {useUi} from '~/lib/ui-strings';
import {fill} from '~/lib/translations';

/** Four-pillar assurance strip shown under collection grids (typographic hairline ledger, zero icon clutter). */
export function TrustStrip({shippingThreshold}: {shippingThreshold: string}) {
  const ui = useUi();
  const items = [
    {title: ui.trustWarrantyTitle, body: ui.trustWarrantyBody},
    {title: ui.trustLeatherTitle, body: ui.trustLeatherBody},
    {title: ui.trustLaserTitle, body: ui.trustLaserBody},
    {title: fill(ui.trustShippingTitle, {amount: shippingThreshold}), body: ui.trustShippingBody},
  ];
  return (
    <section className="bg-canvas border-t border-border-subtle py-10">
      <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:divide-x divide-border-subtle">
        {items.map(({title, body}) => (
          <li key={title} className="flex flex-col sm:px-5 first:ps-0 last:pe-0">
            <span className="text-xs uppercase font-sans tracking-[0.16em] font-semibold text-text-primary">
              {title}
            </span>
            <span className="text-sm text-text-secondary mt-1.5 leading-relaxed">
              {body}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
