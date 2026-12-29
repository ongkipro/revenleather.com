/**
 * Canonical leather hide color palette & trilingual (EN / ID / AR) matcher.
 * Keeps ProductCard, VariantSelector, StickyMobileBuyBar, and PLP filters in sync
 * across English, Bahasa Indonesia, and Arabic storefronts.
 */

export interface CanonicalColorDef {
  key: 'Black' | 'Brown' | 'Dark Brown' | 'Tan' | 'Navy' | 'Green' | 'Maroon';
  hex: string;
  labels: {
    EN: string;
    ID: string;
    AR: string;
  };
  tokens: string[];
}

export const CANONICAL_COLORS: CanonicalColorDef[] = [
  {
    key: 'Black',
    hex: '#1C1917',
    labels: {EN: 'Black', ID: 'Hitam', AR: 'أسود'},
    tokens: ['black', 'hitam', 'noir', 'أسود', 'اسود'],
  },
  {
    key: 'Dark Brown',
    hex: '#3B2314',
    labels: {EN: 'Dark Brown / Walnut', ID: 'Cokelat Tua', AR: 'بني داكن'},
    tokens: [
      'dark brown',
      'walnut',
      'coffee',
      'espresso',
      'choco',
      'cokelat tua',
      'coklat tua',
      'woxy',
      'بني داكن',
      'بني غامق',
      'جوزي',
      'قهوة',
    ],
  },
  {
    key: 'Brown',
    hex: '#5C3317',
    labels: {EN: 'Brown', ID: 'Cokelat', AR: 'بني'},
    tokens: [
      'light brown',
      'medium brown',
      'brown',
      'cognac',
      'havana',
      'cokelat muda',
      'coklat muda',
      'cokelat',
      'coklat',
      'بني فاتح',
      'بني',
    ],
  },
  {
    key: 'Tan',
    hex: '#A35D2E',
    labels: {EN: 'Tan / Camel', ID: 'Tan', AR: 'تان / جملي'},
    tokens: ['tan', 'camel', 'saddle', 'caramel', 'تان', 'جملي', 'عسلي'],
  },
  {
    key: 'Navy',
    hex: '#1E293B',
    labels: {EN: 'Navy', ID: 'Biru Navy', AR: 'كحلي'},
    tokens: ['navy', 'blue', 'biru', 'كحلي', 'أزرق', 'ازرق'],
  },
  {
    key: 'Green',
    hex: '#1F4731',
    labels: {EN: 'Olive / Green', ID: 'Hijau', AR: 'أخضر'},
    tokens: ['green', 'olive', 'forest', 'hijau', 'أخضر', 'اخضر', 'زيتي'],
  },
  {
    key: 'Maroon',
    hex: '#4A1C1C',
    labels: {EN: 'Burgundy / Maroon', ID: 'Marun', AR: 'عنابي'},
    tokens: ['maroon', 'burgundy', 'oxblood', 'wine', 'red', 'merah', 'marun', 'عنابي', 'أحمر'],
  },
];

const SPECIFIC_SHADE_OVERRIDES: Array<{match: string; hex: string}> = [
  {match: 'light brown', hex: '#8B5A2B'},
  {match: 'cokelat muda', hex: '#8B5A2B'},
  {match: 'coklat muda', hex: '#8B5A2B'},
  {match: 'بني فاتح', hex: '#8B5A2B'},
  {match: 'dark tan', hex: '#7A3E22'},
  {match: 'tan tua', hex: '#7A3E22'},
  {match: 'تان داكن', hex: '#7A3E22'},
  {match: 'grey', hex: '#6B6864'},
  {match: 'gray', hex: '#6B6864'},
  {match: 'abu-abu', hex: '#6B6864'},
  {match: 'رمادي', hex: '#6B6864'},
  // "Woxy Walnut" before "Woxy", and both before plain walnut.
  {match: 'woxy walnut', hex: '#5A3423'},
  {match: 'walnut woxy', hex: '#5A3423'},
  {match: 'جوزي ووكسي', hex: '#5A3423'},
  {match: 'woxy', hex: '#4A2810'},
  {match: 'ووكسي', hex: '#4A2810'},
  {match: 'walnut', hex: '#6B4433'},
  {match: 'جوزي', hex: '#6B4433'},
];

/** Grain drawn over the tone, so "Brown Woven" and "Brown" are not the same chip. */
const GRAINS: Array<{tokens: string[]; backgroundImage: string; backgroundSize?: string}> = [
  {
    tokens: ['woven', 'anyam', 'منسوج'],
    backgroundImage:
      'repeating-linear-gradient(45deg, rgb(255 255 255 / 0.28) 0 1.5px, transparent 1.5px 5px), repeating-linear-gradient(-45deg, rgb(0 0 0 / 0.4) 0 1.5px, transparent 1.5px 5px)',
  },
  {
    tokens: ['croco', 'buaya', 'التمساح'],
    backgroundImage:
      'linear-gradient(rgb(255 255 255 / 0.3) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.3) 1px, transparent 1px)',
    backgroundSize: '5px 4px',
  },
  {
    tokens: ['crazy horse', 'كريزي هورس'],
    backgroundImage:
      'linear-gradient(115deg, transparent 20%, rgb(255 255 255 / 0.3) 38%, transparent 52%, rgb(0 0 0 / 0.25) 74%, transparent 90%)',
  },
];

/**
 * Matches ASCII tokens on word/separator boundaries so short tokens like "tan" or "red"
 * never false-match words like "titanium" or "textured", while keeping substring support
 * for Arabic and multi-word phrases.
 */
function hasColorToken(normalizedText: string, token: string): boolean {
  if (/^[a-z]+$/.test(token)) {
    const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?:^|[\\s/()_,.-])${escaped}(?:$|[\\s/()_,.-])`).test(normalizedText);
  }
  return normalizedText.includes(token);
}

function findCanonicalColor(raw?: string | null): CanonicalColorDef | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (!normalized || normalized === 'default title') return null;

  for (const color of CANONICAL_COLORS) {
    if (color.tokens.some((token) => hasColorToken(normalized, token))) {
      return color;
    }
  }
  return null;
}

export function resolveLeatherColorHex(raw?: string | null): string {
  if (!raw) return '#78716C';
  const normalized = raw.trim().toLowerCase();
  if (!normalized || normalized === 'default title') return '#78716C';

  for (const override of SPECIFIC_SHADE_OVERRIDES) {
    if (hasColorToken(normalized, override.match)) return override.hex;
  }

  return findCanonicalColor(normalized)?.hex ?? '#78716C';
}

/** Inline style of a colour chip: tone, plus the grain when the name carries one. */
export function leatherSwatchStyle(title?: string | null): {
  backgroundColor: string;
  backgroundImage?: string;
  backgroundSize?: string;
} {
  const name = (title || '').toLowerCase();
  const grain = GRAINS.find(({tokens}) => tokens.some((token) => hasColorToken(name, token)));
  return {
    backgroundColor: resolveLeatherColorHex(title),
    ...(grain && {backgroundImage: grain.backgroundImage, backgroundSize: grain.backgroundSize}),
  };
}

export function matchesCanonicalColor(variantValue: string, filterKey: string): boolean {
  const normalizedValue = variantValue.trim().toLowerCase();
  const normalizedFilter = filterKey.trim().toLowerCase();
  if (!normalizedFilter) return true;

  const canonical = CANONICAL_COLORS.find(
    (c) => c.key.toLowerCase() === normalizedFilter || c.tokens.includes(normalizedFilter),
  );

  if (canonical) {
    if (canonical.key === 'Brown') {
      const darkBrown = CANONICAL_COLORS.find((c) => c.key === 'Dark Brown')!;
      if (darkBrown.tokens.some((t) => hasColorToken(normalizedValue, t))) {
        return false;
      }
    }
    return canonical.tokens.some((t) => hasColorToken(normalizedValue, t));
  }

  return hasColorToken(normalizedValue, normalizedFilter);
}

export function getCanonicalColorLabel(key: string, language?: string): string {
  const upper = language?.toUpperCase();
  const lang: 'EN' | 'ID' | 'AR' = upper === 'ID' || upper === 'AR' ? upper : 'EN';
  const found = CANONICAL_COLORS.find((c) => c.key.toLowerCase() === key.toLowerCase());
  return found ? found.labels[lang] : key;
}

/** Does this variant come in one of the filtered colours? */
export function variantHasColor(
  variant: {title: string; selectedOptions?: Array<{value: string}>},
  colors: string[],
): boolean {
  const names = [variant.title, ...(variant.selectedOptions || []).map((option) => option.value)];
  return colors.some((color) => names.some((name) => matchesCanonicalColor(name, color)));
}

/** Colour to print next to a quick-add row; empty for products without variants. */
export function variantLabel(title?: string | null): string {
  return title && !title.toLowerCase().includes('default') ? title : '';
}
