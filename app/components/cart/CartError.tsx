import {useStorefrontTranslations} from '~/lib/translations';

/** The change may come from the sticky bar or a lower line, out of sight of the notice. */
const reveal = (node: HTMLElement | null) => node?.scrollIntoView({block: 'center'});

/** Localized notice for a rejected cart change. Shopify's raw messages are English-only. */
export function CartError({show}: {show: boolean}) {
  const t = useStorefrontTranslations().cart;
  if (!show) return null;
  return (
    <p ref={reveal} role="alert" className="text-sm font-sans leading-relaxed text-text-primary border-s-2 border-accent-cognac ps-3 py-1">
      {t.updateError}
    </p>
  );
}
