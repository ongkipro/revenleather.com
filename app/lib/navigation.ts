export interface CollectionNavItem {
  title: string;
  handle: string;
  count: number;
  description: string;
  featuredProduct?: {
    title: string;
    handle: string;
  };
}

export const COLLECTIONS_NAV: CollectionNavItem[] = [
  {
    title: 'Handbag & Clutch',
    handle: 'handbag-clutch',
    count: 24,
    description: 'Pouch dan tas tangan eksekutif dari kulit sapi premium untuk penampilan berkelas.',
    featuredProduct: {title: 'Reven Adam Clutch Bag', handle: 'adam-clutch-bag'},
  },
  {
    title: 'Sling Bag',
    handle: 'sling-bag',
    count: 19,
    description: 'Tas selempang tangguh dengan tali ergonomis dan kompartemen fungsional.',
    featuredProduct: {title: 'Reven Bima Sling Bag', handle: 'bima-sling-bag'},
  },
  {
    title: 'Dompet & Wallet',
    handle: 'dompet-wallet',
    count: 15,
    description: 'Dompet bifold, trifold, dan long wallet dengan jahitan nilon berlilin tahan lama.',
    featuredProduct: {title: 'Reven Predator Wallet', handle: 'predator-wallet'},
  },
  {
    title: 'Aksesoris Kulit',
    handle: 'aksesoris-kulit',
    count: 5,
    description: 'ID card holder, gantungan kunci, dan gelang kulit artisan berkualitas tinggi.',
    featuredProduct: {title: 'Reven Batara ID Card', handle: 'batara-id-card'},
  },
  {
    title: 'Ikat Pinggang / Belt',
    handle: 'ikat-pinggang-belt',
    count: 5,
    description: 'Sabuk kulit sapi selapis utuh dengan kepala gesper kuningan solid anti-karat.',
    featuredProduct: {title: 'Reven Torino Belt', handle: 'torino-belt'},
  },
  {
    title: 'Waist Bag',
    handle: 'waist-bag',
    count: 4,
    description: 'Tas pinggang dan dada ringkas berkarakter maskulin untuk mobilitas tinggi.',
    featuredProduct: {title: 'Reven Rover Waist Bag', handle: 'rover-waist-bag'},
  },
  {
    title: 'Laptop Sleeve',
    handle: 'laptop-sleeve',
    count: 3,
    description: 'Pelindung MacBook dan laptop dengan lapisan suede halus peredam benturan.',
    featuredProduct: {title: 'Reven Amba Sleeve L', handle: 'amba-sleeve-l'},
  },
  {
    title: 'Backpack / Tas Ransel',
    handle: 'backpack-tas-ransel',
    count: 3,
    description: 'Ransel kulit penjelajah berkapasitas besar dengan bantalan punggung berpori.',
    featuredProduct: {title: 'Reven Osiris Backpack', handle: 'osiris-backpack'},
  },
  {
    title: 'Totebag',
    handle: 'totebag',
    count: 1,
    description: 'Tas jinjing luas berdaya tampung besar untuk aktivitas harian eksekutif.',
    featuredProduct: {title: 'Reven Montana Totebag', handle: 'montana-totebag'},
  },
  {
    title: 'Layanan Grafir Nama',
    handle: 'layanan-kustom',
    count: 1,
    description: 'Personalisasi eksklusif ukiran nama permanen dengan teknologi CNC laser presisi.',
    featuredProduct: {title: 'Layanan Grafir Nama Laser', handle: 'grafir-nama'},
  },
];
