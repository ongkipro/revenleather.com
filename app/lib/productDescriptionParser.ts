/**
 * Product Description Parser for Reven Leather Shopify Storefront
 * Extracts clean structured atelier data (story, specs, features, package, warranty)
 * from dynamic HTML generated in Shopify Admin.
 */

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ParsedProductDescription {
  hasStructuredData: boolean;
  material?: string;
  story?: string;
  features: string[];
  specs: ProductSpecItem[];
  packageItems: string[];
  warrantyText?: string;
  rawHtml: string;
}

function cleanHtmlText(str: string): string {
  return str
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseProductDescription(rawHtml?: string | null): ParsedProductDescription {
  if (!rawHtml || typeof rawHtml !== 'string') {
    return {
      hasStructuredData: false,
      features: [],
      specs: [],
      packageItems: [],
      rawHtml: '',
    };
  }

  // Extract Material
  let material: string | undefined;
  const matMatch =
    rawHtml.match(/<strong>\s*(?:Material|Outer Shell)\s*:?\s*<\/strong>\s*:?\s*([^<]+)/i) ||
    rawHtml.match(/(?:Material|Outer Shell)\s*:?\s*([^<]+)/i);
  if (matMatch) {
    material = cleanHtmlText(matMatch[1]);
  }

  // Extract Story Narrative (First meaningful paragraph before structured sections)
  let story: string | undefined;
  const pMatches = [...rawHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
  for (const pm of pMatches) {
    const text = cleanHtmlText(pm[1]);
    const lower = text.toLowerCase();
    if (
      !lower.startsWith('material:') &&
      !lower.startsWith('outer shell:') &&
      !lower.startsWith('warranty:') &&
      !lower.startsWith('guarantee:') &&
      !lower.startsWith('garansi') &&
      !lower.startsWith('catatan:') &&
      !lower.startsWith('note:') &&
      text.length > 30
    ) {
      story = text;
      break;
    }
  }

  // Admin HTML escapes "&" in headings; normalise so "Material &amp; Specifications" matches.
  rawHtml = rawHtml.replace(/&amp;/g, '&');

  // Section matchers supporting English Quiet Luxury, authentic Indonesian, and Arabic
  const featuresSectionMatch = rawHtml.match(
    /<h3[^>]*>(?:Key Architectural Features|Architectural Design|Key Features|Features|Fitur & Keunggulan|Fitur|Keunggulan|أبرز المميزات الهندسية|أبرز المميزات|المميزات الهندسية|المميزات|المزايا)[\s\S]*?<\/h3>([\s\S]*?)(?=<h3|$)/i,
  );
  const specsSectionMatch = rawHtml.match(
    /<h3[^>]*>(?:Material & Specifications|Specifications|Dimensions|Specs|Spesifikasi & Dimensi|Material & Spesifikasi|Spesifikasi|Dimensi|المواصفات والمواد|المواصفات الفنية والمواد|المواصفات الفنية|المواصفات|الأبعاد)[\s\S]*?<\/h3>([\s\S]*?)(?=<h3|$)/i,
  );
  const packageSectionMatch = rawHtml.match(
    /<h3[^>]*>(?:Packaging & Complimentary Unboxing|Packaging & 1-Year Warranty|Packaging|In the Box|Package Inclusions|Package|Paket Pembelian & Kelengkapan|Kelengkapan Paket|Isi Paket|Kelengkapan|Paket|التغليف الفاخر وتجربة فتح الصندوق|التغليف الفاخر|محتويات الصندوق|التغليف)[\s\S]*?<\/h3>([\s\S]*?)(?=<h3|$)/i,
  );
  const warrantySectionMatch = rawHtml.match(
    /<h3[^>]*>(?:The 1-Year Master Craftsman Warranty|1-Year Master Craftsman Warranty|1-Year Warranty|Master Craftsman Warranty|Warranty|Craftsmanship Guarantee|Guarantee|Jaminan Garansi Resmi 1 Tahun|Jaminan Garansi|Jaminan|Garansi|ضمان الحرفي المعتمد لمدة عام كامل|ضمان الحرفي المعتمد|ضمان لمدة عام كامل|ضمان لمدة عام|الضمان)[\s\S]*?<\/h3>([\s\S]*?)(?=<h3|$)/i,
  );

  // Helper to extract list items
  const extractListItems = (sectionHtml?: string): string[] => {
    if (!sectionHtml) return [];
    const items: string[] = [];
    const liMatches = [...sectionHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
    for (const lim of liMatches) {
      const text = cleanHtmlText(lim[1]);
      if (text) items.push(text);
    }
    return items;
  };

  // Helper to extract Key-Value Specs
  const extractSpecs = (sectionHtml?: string): ProductSpecItem[] => {
    if (!sectionHtml) return [];
    const specs: ProductSpecItem[] = [];
    const liMatches = [...sectionHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];

    for (const lim of liMatches) {
      const rawLi = lim[1];
      // Check for <strong>Label</strong>: Value or <strong>Label:</strong> Value
      const strongMatch = rawLi.match(/<strong[^>]*>([\s\S]*?)<\/strong>\s*:?\s*([\s\S]*)/i);
      if (strongMatch) {
        const label = cleanHtmlText(strongMatch[1]).replace(/:$/, '').trim();
        const value = cleanHtmlText(strongMatch[2]).replace(/^:\s*/, '').trim();
        if (label && value) {
          specs.push({label, value});
          continue;
        }
      }

      // Check plain colon split
      const plainText = cleanHtmlText(rawLi);
      const colonIdx = plainText.indexOf(':');
      if (colonIdx > 0 && colonIdx < 35) {
        const label = plainText.substring(0, colonIdx).trim();
        const value = plainText.substring(colonIdx + 1).trim();
        if (label && value) {
          specs.push({label, value});
          continue;
        }
      }

      // Fallback plain spec line
      if (plainText) {
        specs.push({label: 'Specification', value: plainText});
      }
    }
    return specs;
  };

  const features = extractListItems(featuresSectionMatch?.[1]);
  const specs = extractSpecs(specsSectionMatch?.[1]);
  const packageItems = extractListItems(packageSectionMatch?.[1]);

  let warrantyText: string | undefined;
  if (warrantySectionMatch?.[1]) {
    const wText = cleanHtmlText(warrantySectionMatch[1]);
    if (wText) warrantyText = wText;
  }

  const hasStructuredData = Boolean(
    specs.length > 0 || features.length > 0 || packageItems.length > 0,
  );

  return {
    hasStructuredData,
    material,
    story,
    features,
    specs,
    packageItems,
    warrantyText,
    rawHtml,
  };
}
