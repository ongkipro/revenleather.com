export interface CollectionNavItem {
  title: string;
  handle: string;
  count: number;
  description: string;
  image: string;
  featuredProduct?: {
    title: string;
    handle: string;
  };
}

export const COLLECTIONS_NAV: CollectionNavItem[] = [
  {
    title: 'Clutches & Daily Pouches',
    handle: 'handbag-clutch',
    count: 24,
    description:
      "Handcrafted men's leather clutches, organizer pouches, and wristlets fashioned from 100% full-grain cowhide. Refined silhouettes engineered for cards, cash, tech essentials, and effortless daily carry.",
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/handbag-clutch.webp?v=1790005357',
    featuredProduct: {title: 'Adam Clutch Bag', handle: 'adam-clutch-bag'},
  },
  {
    title: 'Crossbody & Sling Bags',
    handle: 'sling-bag',
    count: 19,
    description:
      'Versatile hands-free leather crossbody and sling bags built from rugged Crazy Horse and supple pull-up cowhide. Ergonomically shaped for daily commutes, travel, and urban exploration.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/sling-bag.webp?v=1790005400',
    featuredProduct: {title: 'Bima Sling Bag', handle: 'bima-slingbag'},
  },
  {
    title: 'Wallets & Cardholders',
    handle: 'dompet-wallet',
    count: 15,
    description:
      'Slim bifold wallets, long breast wallets, and minimalist card cases handcrafted from premium full-grain leather. Compact profiles designed to age gracefully with daily use.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/dompet-wallet.webp?v=1790005409',
    featuredProduct: {title: 'Bilfold Wallet', handle: 'bilfold-wallet'},
  },
  {
    title: 'Leather Accessories & Care',
    handle: 'aksesoris-kulit',
    count: 5,
    description:
      'Artisanal leather essentials including key organizers, tech accessories, natural leather conditioning balms, and handcrafted small goods designed to complement your carry.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/aksesoris-kulit.webp?v=1790005413',
    featuredProduct: {title: 'Batara ID Card Holder', handle: 'batara-id-card'},
  },
  {
    title: 'Full-Grain Leather Belts',
    handle: 'ikat-pinggang-belt',
    count: 5,
    description:
      'Solid single-strip full-grain steerhide leather belts paired with heavy-duty solid brass and gunmetal buckles. Zero fillers, zero bonded layers — built to endure decades.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/ikat-pinggang-belt.webp?v=1790005422',
    featuredProduct: {title: 'Bisma Belt', handle: 'bisma-belt'},
  },
  {
    title: 'Waist & Hip Packs',
    handle: 'waist-bag',
    count: 4,
    description:
      'Streamlined leather hip packs and waist bags for the modern minimalist. Premium weather-resistant full-grain cowhide with quick-access compartments.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/waist-bag.webp?v=1790005425',
    featuredProduct: {title: 'Broto Waist Bag', handle: 'broto-waistbag'},
  },
  {
    title: 'Leather Laptop Sleeves',
    handle: 'laptop-sleeve',
    count: 3,
    description:
      'Protective luxury laptop envelopes and document cases crafted from thick full-grain cowhide with plush suede-touch microfiber lining. Available for 13-inch, 14-inch, and 16-inch laptops.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/laptop-sleeve.webp?v=1790005428',
    featuredProduct: {title: 'Asgard Leather Laptop Bag', handle: 'asgard-tas-laptop'},
  },
  {
    title: 'Backpacks & Rucksacks',
    handle: 'backpack-tas-ransel',
    count: 3,
    description:
      'Commanding full-grain leather backpacks engineered for business executives, digital nomads, and weekend travelers. Generous padded laptop compartments and ergonomic shoulder straps.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/backpack-tas-ransel.webp?v=1790005435',
    featuredProduct: {title: 'Osiris Backpack', handle: 'osiris-backpack'},
  },
  {
    title: 'Leather Totes & Carryalls',
    handle: 'totebag',
    count: 1,
    description:
      'Spacious multi-pocket leather totebags marrying timeless utility with architectural refinement. Reinforced leather handles capable of carrying heavy loads comfortably.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/totebag.webp?v=1790005439',
    featuredProduct: {
      title: 'Arcen Multi-Pocket Totebag',
      handle: 'arcen-multi-pocket-totebag',
    },
  },
  {
    title: 'Bespoke Personalization',
    handle: 'layanan-kustom',
    count: 1,
    description:
      'Make it distinctly yours. Complimentary laser monogramming and custom engraving services for names, initials, or corporate logos across select Reven Leather goods.',
    image:
      'https://cdn.shopify.com/s/files/1/0779/4281/6822/collections/layanan-kustom.webp?v=1790005443',
    featuredProduct: {
      title: 'Custom Laser Name Engraving',
      handle: 'grafir-nama',
    },
  },
];

import type {LanguageCode} from './i18n';

export const LOCALIZED_TITLES: Record<string, Record<LanguageCode, string>> = {
  'handbag-clutch': {
    EN: 'Clutches & Daily Pouches',
    ID: 'Handbag & Clutch Pria',
    AR: 'حقائب يد وكلاتش فاخرة',
  },
  'sling-bag': {
    EN: 'Crossbody & Sling Bags',
    ID: 'Tas Selempang & Sling Bag',
    AR: 'حقائب كتف وكروس',
  },
  'dompet-wallet': {
    EN: 'Wallets & Cardholders',
    ID: 'Dompet Kulit & Card Holder',
    AR: 'محافظ جلدية وحوامل بطاقات',
  },
  'aksesoris-kulit': {
    EN: 'Leather Accessories & Care',
    ID: 'Aksesoris & Perawatan Kulit',
    AR: 'إكسسوارات وعناية بالجلد',
  },
  'ikat-pinggang-belt': {
    EN: 'Full-Grain Leather Belts',
    ID: 'Ikat Pinggang Kulit Asli',
    AR: 'أحزمة جلد طبيعي فاخرة',
  },
  'waist-bag': {
    EN: 'Waist & Hip Packs',
    ID: 'Tas Pinggang & Waist Bag',
    AR: 'حقائب خصر أنيقة',
  },
  'laptop-sleeve': {
    EN: 'Leather Laptop Sleeves',
    ID: 'Sleeve & Tas Laptop Kulit',
    AR: 'حافظات لابتوب جلدية',
  },
  'backpack-tas-ransel': {
    EN: 'Backpacks & Rucksacks',
    ID: 'Tas Ransel & Backpack Kulit',
    AR: 'حقائب ظهر جلدية راقية',
  },
  'totebag': {
    EN: 'Leather Totes & Carryalls',
    ID: 'Tas Tote Kulit Asli',
    AR: 'حقائب تسوق وتوت جلدية',
  },
  'layanan-kustom': {
    EN: 'Bespoke Personalization',
    ID: 'Layanan Grafir Laser Nama',
    AR: 'خدمة نقش الاسم بالليزر',
  },
};

export const LOCALIZED_DESCRIPTIONS: Record<string, Record<LanguageCode, string>> = {
  'handbag-clutch': {
    EN: "Handcrafted men's leather clutches, organizer pouches, and wristlets fashioned from 100% full-grain cowhide. Refined silhouettes engineered for cards, cash, tech essentials, and effortless daily carry.",
    ID: 'Tas clutch, pouch organizer, dan wristlet kulit sapi asli 100% full-grain untuk pria. Siluet elegan yang dirancang untuk kartu, uang, gadget, dan kepraktisan harian.',
    AR: 'حقائب يد ومحافظ منظمة وأساور معصم جلدية رجالية مصنوعة يدويًا من جلد البقر الأصلي بنسبة 100%. مصممة للبطاقات والأموال والأجهزة الأساسية.',
  },
  'sling-bag': {
    EN: 'Versatile hands-free leather crossbody and sling bags built from rugged Crazy Horse and supple pull-up cowhide. Ergonomically shaped for daily commutes, travel, and urban exploration.',
    ID: 'Tas selempang kulit hands-free serbaguna dari kulit Crazy Horse tangguh dan pull-up lentur. Desain ergonomis untuk komuter harian, traveling, dan aktivitas luar ruangan.',
    AR: 'حقائب كتف جلدية متعددة الاستخدامات بدون استخدام اليدين مصنوعة من جلد كريزي هورس المتين وجلد بول أب المرن للتنقل اليومي والسفر.',
  },
  'dompet-wallet': {
    EN: 'Slim bifold wallets, long breast wallets, and minimalist card cases handcrafted from premium full-grain leather. Compact profiles designed to age gracefully with daily use.',
    ID: 'Dompet lipat bifold ramping, dompet panjang, dan wadah kartu minimalis dari kulit sapi full-grain terbaik. Desain kompak yang kian menawan seiring pemakaian harian.',
    AR: 'محافظ ثنائية الطي رفيعة ومحافظ طويلة وحوامل بطاقات بسيطة مصنوعة يدويًا من أجود أنواع الجلد الطبيعي.',
  },
  'aksesoris-kulit': {
    EN: 'Artisanal leather essentials including key organizers, tech accessories, natural leather conditioning balms, and handcrafted small goods designed to complement your carry.',
    ID: 'Koleksi esensial kulit artisanal meliputi gantungan kunci, ID card holder, balsem perawatan kulit alami, dan pernak-pernik pendukung keseharian Anda.',
    AR: 'مستلزمات جلدية حرفية تشمل منظمات المفاتيح، وحوامل الهوية، وبلسم ترطيب الجلد الطبيعي، والمقتنيات الصغيرة.',
  },
  'ikat-pinggang-belt': {
    EN: 'Solid single-strip full-grain steerhide leather belts paired with heavy-duty solid brass and gunmetal buckles. Zero fillers, zero bonded layers — built to endure decades.',
    ID: 'Ikat pinggang selembar utuh dari kulit sapi jantan full-grain solid dipadu buckle kuningan dan gunmetal kokoh. Tanpa lapisan palsu, tahan bertahun-tahun.',
    AR: 'أحزمة من طبقة واحدة صلبة من جلد البقر الطبيعي بالكامل مع أبازيم نحاسية متينة. تدوم لعقود دون تمزق.',
  },
  'waist-bag': {
    EN: 'Streamlined leather hip packs and waist bags for the modern minimalist. Premium weather-resistant full-grain cowhide with quick-access compartments.',
    ID: 'Tas pinggang ramping dan fungsional untuk gaya hidup dinamis. Kulit sapi asli tahan cuaca dengan kompartemen akses cepat.',
    AR: 'حقائب خصر وحقائب ورك انسيابية وعصرية من جلد البقر الطبيعي المقاوم للعوامل الجوية مع جيوب سريعة الوصول.',
  },
  'laptop-sleeve': {
    EN: 'Protective luxury laptop envelopes and document cases crafted from thick full-grain cowhide with plush suede-touch microfiber lining. Available for 13-inch, 14-inch, and 16-inch laptops.',
    ID: 'Amplop pelindung laptop dan dokumen mewah dari kulit sapi tebal berbalut furing mikrofiber lembut. Tersedia untuk laptop 13, 14, dan 16 inci.',
    AR: 'أظرف وحافظات لابتوب فاخرة مصنوعة من جلد طبيعي سميك مع بطانة ناعمة من الألياف الدقيقة لأجهزة 13 و14 و16 بوصة.',
  },
  'backpack-tas-ransel': {
    EN: 'Commanding full-grain leather backpacks engineered for business executives, digital nomads, and weekend travelers. Generous padded laptop compartments and ergonomic shoulder straps.',
    ID: 'Tas ransel kulit sapi full-grain berkarakter gagah untuk profesional, digital nomad, dan traveler. Dilengkapi slot laptop tebal dan tali bahu ergonomis.',
    AR: 'حقائب ظهر جلدية متينة وفاخرة مخصصة لرجال الأعمال والمسافرين مع جيوب لابتوب مبطنة وأحزمة كتف مريحة.',
  },
  'totebag': {
    EN: 'Spacious multi-pocket leather totebags marrying timeless utility with architectural refinement. Reinforced leather handles capable of carrying heavy loads comfortably.',
    ID: 'Tas tote kulit berkapasitas lega dengan banyak saku praktis. Gagang kulit kokoh yang nyaman menopang barang bawaan berat.',
    AR: 'حقائب توت جلدية واسعة متعددة الجيوب تجمع بين الاستخدام العملي والأناقة مع مقابض جلدية معززة للأحمال اليومية.',
  },
  'layanan-kustom': {
    EN: 'Make it distinctly yours. Complimentary laser monogramming and custom engraving services for names, initials, or corporate logos across select Reven Leather goods.',
    ID: 'Beri sentuhan personal pada karya kulit Anda. Layanan grafir nama, inisial, atau logo perusahaan menggunakan teknologi laser presisi tinggi.',
    AR: 'أضف لمستك الشخصية على منتجاتك الجلدية. خدمة نقش الأسماء أو الأحرف الأولى بالليزر عالي الدقة.',
  },
};

export function getLocalizedCollectionsNav(
  lang: LanguageCode = 'EN',
): CollectionNavItem[] {
  return COLLECTIONS_NAV.map((item) => ({
    ...item,
    title: LOCALIZED_TITLES[item.handle]?.[lang] || item.title,
    description: LOCALIZED_DESCRIPTIONS[item.handle]?.[lang] || item.description,
  }));
}

