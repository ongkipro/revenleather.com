import {LeatherSwatch} from '~/components/product/LeatherSwatch';
import type {LandingReview} from '~/lib/landing-pages';

const STAR =
  'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z';

interface ReviewsProps {
  reviews: LandingReview[];
  language: 'EN' | 'ID';
  /** Live variants, for the colour name in the page's language. */
  variants: {id: string; title: string}[];
  leathers: Record<string, string>;
  /** "{n} out of 5 stars" */
  starsLabel: string;
}

/** Real customers only: name, words, rating and photo as they gave them, with the source. */
export function Reviews({reviews, language, variants, leathers, starsLabel}: ReviewsProps) {
  return (
    <ul className="space-y-3">
      {reviews.map((review) => {
        const color = variants.find((variant) => variant.id.endsWith(`/${review.variantId}`))?.title;
        return (
          <li key={review.name + review.source} className="bg-white p-4 shadow-[0_6px_18px_rgba(26,20,17,0.06)]">
            <div className="flex items-center gap-3.5">
              {review.photo && (
                <img src={review.photo} alt="" width={176} height={176} loading="lazy" fetchPriority="low" decoding="async" className="w-22 h-22 shrink-0 object-cover" />
              )}
              <div className="min-w-0">
                <p role="img" aria-label={starsLabel.replace('{n}', String(review.rating))} className="flex gap-0.5">
                  {Array.from({length: review.rating}, (_, i) => (
                    <svg key={i} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4 text-[#B4632A]">
                      <path d={STAR} />
                    </svg>
                  ))}
                </p>
                <h3 className="mt-1.5 text-[0.9375rem] font-bold leading-snug">{review.name}</h3>
                <p className="mt-0.5 text-xs text-text-secondary">{review.source}</p>
                {color && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-text-secondary">
                    <LeatherSwatch title={color} texture={leathers[review.variantId!]} className="w-4 h-4 rounded-[50%]!" />
                    {color}
                  </p>
                )}
              </div>
            </div>
            <blockquote className="mt-3.5 text-[0.9375rem] leading-relaxed text-text-primary">“{review.text[language]}”</blockquote>
          </li>
        );
      })}
    </ul>
  );
}
