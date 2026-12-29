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
  {match: 'woxy', hex: '#4A2810'},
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
