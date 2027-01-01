import leatherUrl from '~/assets/lp/engraving-leather.webp?url';
import {getOptimizedShopifyImage, getShopifySrcSet} from '~/lib/images';

/** A name on tan leather, dark and slightly sunken like the laser leaves it. Decorative: the input next to it holds the name. */
export function EngravedLeather({name, sample, className = ''}: {name: string; sample: string; className?: string}) {
  const shown = name.trim() || sample;
  return (
    <div aria-hidden="true" className={`@container ${className}`}>
      <div className="relative overflow-hidden h-full flex items-center justify-center px-4 bg-[#A8693C]">
        <img
          src={getOptimizedShopifyImage(leatherUrl, 640)}
          srcSet={getShopifySrcSet(leatherUrl, [360, 480, 640]) || undefined}
          sizes="(min-width: 896px) 560px, 100vw"
          alt=""
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_rgba(26,20,17,0.45)]"
        />
        {/* Long names get smaller letters, so 24 characters stay on one line. */}
        <span
          data-engraved=""
          dir={name.trim() ? 'ltr' : undefined}
          className={`relative z-10 font-serif font-bold leading-tight tracking-[0.06em] rtl:tracking-normal text-center wrap-anywhere text-[#1F0C03] [-webkit-text-stroke:0.025em_#1F0C03] [text-shadow:0_1px_0_rgba(255,222,184,0.6)] ${name.trim() ? '' : 'opacity-70'}`}
          style={{fontSize: `min(${Math.min(11, 118 / shown.length).toFixed(2)}cqw, 3.5rem)`}}
        >
          {shown}
        </span>
      </div>
    </div>
  );
}
