import {useRouteLoaderData} from 'react-router';
import type {LanguageCode} from './i18n';

export interface StorefrontTranslations {
  nav: {
    collections: string;
    allCollections: string;
    archive: string;
    atelier: string;
    heritage: string;
    craftsmanship: string;
    warranty: string;
    leatherCare: string;
    contact: string;
    laserService: string;
    search: string;
    bag: string;
    marketSelector: string;
    currency: string;
    language: string;
  };
  product: {
    addToBag: string;
    addingToBag: string;
    soldOut: string;
    unavailable: string;
    selectColor: string;
    selectSize: string;
    quantity: string;
    colorLabel: string;
    sizeLabel: string;
    inStock: string;
    freeShippingBadge: string;
    warrantyBadge: string;
    leatherBadge: string;
    handcraftedBadge: string;
    laserEngravingTitle: string;
    laserEngravingSubtitle: string;
    laserEngravingInputLabel: string;
    laserEngravingPlaceholder: string;
    laserEngravingNote: string;
    laserEngravingPreview: string;
    relatedCreationsTitle: string;
    relatedCreationsSubtitle: string;
    viewAllCreations: string;
    secureCheckoutGuarantee: string;
    dispatchNote: string;
  };
  accordions: {
    specsTitle: string;
    featuresTitle: string;
    packagingTitle: string;
    warrantyTitle: string;
    careTitle: string;
    unboxingLabel: string;
    warrantyCoverageLabel: string;
    defaultWarrantyText: string;
    careIntro: string;
    careTip1: string;
    careTip2: string;
    careTip3: string;
    careTip4: string;
    fallbackDescriptionTitle: string;
  };
  cart: {
    bagTitle: string;
    emptyBagTitle: string;
    emptyBagSubtitle: string;
    exploreArchive: string;
    subtotal: string;
    checkoutDisclaimer: string;
    proceedCheckout: string;
    viewFullBag: string;
    remove: string;
    freeGiftUnlock: string;
    freeShippingUnlock: string;
    freeShippingQualified: string;
    orderNotesLabel: string;
    orderNotesPlaceholder: string;
    pageKicker: string;
    pageTitle: string;
    continueShopping: string;
    returnToCatalog: string;
    emptyPageBody: string;
    emptyDrawerBody: string;
    quickAddLabel: string;
    add: string;
    recommendationsKicker: string;
    recommendationsTitle: string;
    pairingsKicker: string;
    pairingsTitle: string;
    drawerPairWith: string;
    orderSummary: string;
    itemSubtotal: string;
    warrantyLine: string;
    complimentary: string;
    estimatedShipping: string;
    freeShipping: string;
    calculatedAtCheckout: string;
    totalDue: string;
    totalNote: string;
    secureCheckout: string;
    sslNote: string;
    safeCheckout: string;
    trustAuthenticity: string;
    trustWarranty: string;
    trustDispatch: string;
    trustConcierge: string;
    variant: string;
    engraving: string;
    engravingFeeLine: string;
    decreaseQty: string;
    increaseQty: string;
    removeItem: string;
    closeBag: string;
    notesToggle: string;
    notesHint: string;
    notesSaved: string;
    saving: string;
    milestoneAllUnlocked: string;
    milestoneGiftUnlocked: string;
    milestoneAddForShipping: string;
    milestoneAddForGift: string;
    milestoneGift: string;
    milestoneShipping: string;
  };
  footer: {
    heritageHeadline: string;
    heritageDescription: string;
    addressLabel: string;
    atelierHours: string;
    curatedCollections: string;
    atelierServices: string;
    rightsReserved: string;
    privacyPolicy: string;
    termsOfService: string;
    warrantyPolicy: string;
    shippingPolicy: string;
    tagline: string;
  };
  modal: {
    title: string;
    subtitle: string;
    tabMarket: string;
    tabLanguage: string;
    searchPlaceholder: string;
    noResults: string;
    active: string;
    poweredBy: string;
  };
  home: {
    hero: {
      kicker: string;
      headline1: string;
      headline2: string;
      exploreCta: string;
      inFilm: string;
      spotlightMaterial: string;
      scrollToExplore: string;
      play: string;
      pause: string;
    };
    collections: {
      title: string;
    };
    bestsellers: {
      title: string;
    };
    leatherStories: {
      archiveHallmark: string;
      historicalStory: string;
      specsThickness: string;
      specsFinish: string;
      specsTouch: string;
      crazyHorse: {
        title: string;
        era: string;
        tagline: string;
        story: string;
        finish: string;
        touch: string;
        linkText: string;
      };
      fullGrain: {
        title: string;
        era: string;
        tagline: string;
        story: string;
        finish: string;
        touch: string;
        linkText: string;
      };
      nappa: {
        title: string;
        era: string;
        tagline: string;
        story: string;
        finish: string;
        touch: string;
        linkText: string;
      };
    };
    pillars: {
      title: string;
      warrantyTitle: string;
      warrantyDesc: string;
      cowhideTitle: string;
      cowhideDesc: string;
      laserTitle: string;
      laserDesc: string;
      laserLink: string;
      unboxingTitle: string;
      unboxingDesc: string;
    };
    patina: {
      title: string;
      phase1Duration: string;
      phase1Name: string;
      phase1Desc: string;
      phase2Duration: string;
      phase2Name: string;
      phase2Desc: string;
      phase3Duration: string;
      phase3Name: string;
      phase3Desc: string;
      quote: string;
      play: string;
      pause: string;
    };
  };
}

export const TRANSLATIONS: Record<LanguageCode, StorefrontTranslations> = {
  EN: {
    nav: {
      collections: 'Shop',
      allCollections: 'All Collections',
      archive: 'All Products Archive',
      atelier: 'The Atelier',
      heritage: 'Our Story',
      craftsmanship: 'Craftsmanship',
      warranty: '1-Year Official Warranty',
      leatherCare: 'Leather Care & Maintenance',
      contact: 'Contact & Atelier Inquiries',
      laserService: 'Laser Monogramming Service',
      search: 'Search artisanal pieces...',
      bag: 'Shopping Bag',
      marketSelector: 'Market & Currency',
      currency: 'Currency',
      language: 'Language',
    },
    product: {
      addToBag: 'Add to Bag',
      addingToBag: 'Adding to Bag...',
      soldOut: 'Sold Out',
      unavailable: 'Unavailable',
      selectColor: 'Select Color',
      selectSize: 'Select Size',
      quantity: 'Quantity',
      colorLabel: 'Color',
      sizeLabel: 'Size',
      inStock: 'In Stock & Ready to Dispatch',
      freeShippingBadge: 'Free Shipping on Qualifying Orders',
      warrantyBadge: '1-Year Master Craftsman Warranty',
      leatherBadge: '100% Full-Grain Natural Cowhide',
      handcraftedBadge: 'Handcrafted in Malang, East Java',
      laserEngravingTitle: 'Bespoke Laser Monogramming',
      laserEngravingSubtitle:
        'Personalize with custom initials or your name, precision laser-engraved permanently into the leather.',
      laserEngravingInputLabel: 'Enter Initials / Name (Max 15 Characters):',
      laserEngravingPlaceholder: 'E.G. ALEXANDER W.',
      laserEngravingNote:
        'Uppercase letters, numbers, and spaces. Permanently debossed by CNC laser into the hide.',
      laserEngravingPreview: 'Live monogram preview',
      relatedCreationsTitle: 'Curated Recommendations',
      relatedCreationsSubtitle:
        'Complements handcrafted from identical hides and finishes by our artisans.',
      viewAllCreations: 'View All Atelier Pieces',
      secureCheckoutGuarantee: 'Direct official Shopify Payments secure checkout.',
      dispatchNote: 'Dispatched within 24 hours in luxury presentation box.',
    },
    accordions: {
      specsTitle: 'Material & Specifications',
      featuresTitle: 'Key Architectural Features',
      packagingTitle: 'Packaging & 1-Year Warranty',
      warrantyTitle: '1-Year Official Warranty Coverage',
      careTitle: 'Leather Care & Preservation Guide',
      unboxingLabel: 'Unboxing Inclusions:',
      warrantyCoverageLabel: 'Official Warranty Coverage:',
      defaultWarrantyText:
        'Every piece from Reven Leather is protected by an official 1-Year Global Warranty covering leather grain integrity, seam stitching, and zipper mechanisms. Crafted to endure a lifetime of daily carry.',
      careIntro:
        'Natural full-grain cowhide develops a rich, personal patina over time. Follow these recommendations to maintain its suppleness and luster:',
      careTip1: 'Dust regularly with a dry microfiber cloth or soft horsehair brush.',
      careTip2:
        'Apply natural leather balm or beeswax conditioner every 2–3 months to replenish essential hide moisture.',
      careTip3:
        'If exposed to water, blot gently with a dry cotton cloth and let air-dry naturally away from direct heaters or intense sunlight.',
      careTip4:
        'Store in a cool, ventilated room using the provided breathable cotton dust bag.',
      fallbackDescriptionTitle: 'Product Description & Specifications',
    },
    cart: {
      bagTitle: 'Atelier Shopping Bag',
      emptyBagTitle: 'Your Shopping Bag is Empty',
      emptyBagSubtitle:
        'Discover our timeless handcrafted leather goods meticulously made by master artisans.',
      exploreArchive: 'Explore Collections',
      subtotal: 'Subtotal:',
      checkoutDisclaimer:
        'Taxes and shipping calculated at checkout. Backed by 1-year warranty.',
      proceedCheckout: 'Proceed to Checkout',
      viewFullBag: 'View Full Bag & Summary',
      remove: 'Remove',
      freeGiftUnlock: 'Add to receive Complimentary Leather Gift',
      freeShippingUnlock: 'Add more to unlock free shipping',
      freeShippingQualified: 'You have unlocked free shipping',
      orderNotesLabel: 'Order Notes & Gift Inscriptions (Optional)',
      orderNotesPlaceholder:
        'Special requests, delivery instructions, or gift messages...',
      pageKicker: 'Atelier Shopping Bag',
      pageTitle: 'Your Shopping Bag',
      continueShopping: 'Continue Shopping',
      returnToCatalog: 'Return to Catalog',
      emptyPageBody: 'Nothing in your bag yet. Every hide in our workshop is waiting to join your daily journeys.',
      emptyDrawerBody: 'Start with an everyday essential:',
      quickAddLabel: 'Quick add',
      add: 'Add',
      recommendationsKicker: 'Atelier Recommendations',
      recommendationsTitle: 'Most Coveted Leather Pieces',
      pairingsKicker: 'Atelier Pairings',
      pairingsTitle: 'Complete Your Carry',
      drawerPairWith: 'Pair with',
      orderSummary: 'Order Summary',
      itemSubtotal: 'Subtotal',
      warrantyLine: '1-Year Craftsman Warranty',
      complimentary: 'Included',
      estimatedShipping: 'Shipping',
      freeShipping: 'Free',
      calculatedAtCheckout: 'Calculated at checkout',
      totalDue: 'Estimated Total',
      totalNote: 'Taxes included. Shipping and duties confirmed at checkout.',
      secureCheckout: 'Secure Checkout',
      sslNote: 'Encrypted Shopify checkout',
      safeCheckout: 'Accepted payments',
      trustAuthenticity: '100% full-grain leather, certificate included',
      trustWarranty: '1-year stitching & hardware warranty',
      trustDispatch: 'Tracked dispatch from our Malang workshop',
      trustConcierge: 'WhatsApp concierge support',
      variant: 'Variant',
      engraving: 'Engraving',
      engravingFeeLine: 'Laser name engraving',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      removeItem: 'Remove',
      closeBag: 'Close shopping bag',
      notesToggle: 'Order notes & gift message',
      notesHint: 'Saved automatically when you leave the field',
      notesSaved: 'Saved',
      saving: 'Saving…',
      milestoneAllUnlocked: 'Free shipping & leather gift unlocked',
      milestoneGiftUnlocked: 'Leather gift unlocked',
      milestoneAddForShipping: 'Add {amount} for free shipping',
      milestoneAddForGift: 'Add {amount} for a complimentary leather gift',
      milestoneGift: 'Leather gift',
      milestoneShipping: 'Free shipping',
    },
    footer: {
      heritageHeadline: 'CV REVEN KREATIF INDUSTRI',
      heritageDescription:
        'Dedicated atelier for 100% authentic full-grain cowhide (Waxed Crazy Horse, Pull-Up, and Napa) backed by a 1-year global craftsmanship warranty.',
      addressLabel:
        'Jl. Pahlawan I No. 90, Karangrejo, Bululawang, Malang Regency, East Java 65171, Indonesia',
      atelierHours: 'Monday – Saturday: 08:00 – 17:00 (GMT+7)',
      curatedCollections: 'Curated Collections',
      atelierServices: 'Atelier & Services',
      rightsReserved: '© 2026 REVEN LEATHER. CV REVEN KREATIF INDUSTRI.',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      warrantyPolicy: 'Warranty & Returns',
      shippingPolicy: 'Shipping Policy',
      tagline: 'Handcrafted Genuine Leather Goods',
    },
    modal: {
      title: 'Localization & Currency',
      subtitle: 'Select your market, checkout currency, and storefront language.',
      tabMarket: 'Market & Currency',
      tabLanguage: 'Storefront Language',
      searchPlaceholder: 'Search country, code, or currency (e.g. ID, AED, Euro)...',
      noResults: 'No matching country found.',
      active: 'Active',
      poweredBy: 'Powered by Shopify Markets',
    },
    home: {
      hero: {
        kicker: 'Handcrafted Leathercraft • Est. 2014',
        headline1: 'Crafted with Precision.',
        headline2: 'Aged with Character.',
        exploreCta: 'Explore Collections',
        inFilm: 'In Film',
        spotlightMaterial: '100% Crazy Horse Cowhide',
        scrollToExplore: 'Scroll to Explore',
        play: 'Play',
        pause: 'Pause',
      },
      collections: {
        title: 'Explore Curated Collections',
      },
      bestsellers: {
        title: 'Signature Best Sellers',
      },
      leatherStories: {
        archiveHallmark: 'Three Signatures of Authentic Leather • Reven Atelier',
        historicalStory: 'Historical Story',
        specsThickness: 'Grain Thickness',
        specsFinish: 'Finishing Formulation',
        specsTouch: 'Tactile Feel',
        crazyHorse: {
          title: 'Crazy Horse Leather',
          era: '19TH-CENTURY EXPEDITION SADDLERY HERITAGE',
          tagline: 'Rugged Character with a Rich Vintage Patina',
          story:
            'Born from the saddlery traditions of 19th-century explorers, full-grain cowhides are steeped in specialized natural oils and waxes. This infusion imparts organic water resistance, while daily scuffs and creases develop an iconic pull-up effect — deepening into an antique, glossy patina through years of exploration.',
          finish: 'Waxed Pull-Up',
          touch: 'Velvety Matte to Glossy Patina',
          linkText: 'Explore Crazy Horse Pieces',
        },
        fullGrain: {
          title: 'Full Grain Leather',
          era: 'HIGHEST NATURAL FIBER PURITY WITHOUT SANDING',
          tagline: 'The Strongest Unaltered Layer with Dense Collagen Fibers',
          story:
            "Following the world's oldest artisanal leathercraft traditions, the uppermost layer of the hide remains completely unbuffed and uncorrected. Natural pores and organic grain patterns stand as undeniable hallmarks of authenticity. Its exceptional collagen density guarantees structural stability and decades of mechanical resilience.",
          finish: 'Natural Grain Aniline',
          touch: 'Substantial, Rich & Structured',
          linkText: 'Discover Full-Grain Craft',
        },
        nappa: {
          title: 'Nappa Leather',
          era: 'MODERN CONTINENTAL ATELIER REFINEMENT',
          tagline: 'Supple & Delicate Handfeel for Formal Elegance',
          story:
            'Originating from drum-dyeing techniques refined for aristocrats in the late 19th century, select hides are milled to achieve extraordinary softness without compromising structural fiber density. It yields sleek, uniform micro-pores that feel silky in the hand — refined luxury for modern formal carry.',
          finish: 'Smooth Drum-Dyed',
          touch: 'Supple & Ultra-Soft',
          linkText: 'Experience Milled Nappa',
        },
      },
      pillars: {
        title: 'Four Pillars of Atelier Craftsmanship',
        warrantyTitle: '1-Year Craftsman Warranty',
        warrantyDesc:
          'Complimentary repair coverage for structural seams, precision zipper mechanics, and solid metal hardware.',
        cowhideTitle: '100% Full-Grain Cowhide',
        cowhideDesc:
          'Guaranteed authentic natural steerhide. Never bonded, never faux, engineered to age without cracking or peeling.',
        laserTitle: 'Precision Laser Monogramming',
        laserDesc:
          'Personalize your piece with custom names, initials, or bespoke insignias etched with high-precision fiber laser.',
        laserLink: 'Bespoke Engraving →',
        unboxingTitle: 'Rigid Hardbox & Unboxing',
        unboxingDesc:
          'Every bag arrives in an architectural luxury presentation box, complete with physical warranty card and keepsake.',
      },
      patina: {
        title: 'Aging Gracefully Over Time',
        phase1Duration: 'MONTHS 01 — 03',
        phase1Name: 'Matte & Waxed',
        phase1Desc:
          'Richly textured with natural artisanal waxes. The initial matte surface registers the very first marks of your personal journey.',
        phase2Duration: 'MONTHS 06 — 12',
        phase2Name: 'Warm Transition',
        phase2Desc:
          'Fibers soften and mold to your daily grip. Natural hand oils nourish the hide, deepening the tones along every fold.',
        phase3Duration: 'YEAR 02 & BEYOND',
        phase3Name: 'Antique Amber Sheen',
        phase3Desc:
          'Develops a deep, lustrous amber sheen unique to you. An heirloom piece that grows increasingly distinguished with time.',
        quote: '“Synthetic leather degrades with time; full-grain leather grows priceless.”',
        play: 'Play',
        pause: 'Pause',
      },
    },
  },

  ID: {
    nav: {
      collections: 'Koleksi',
      allCollections: 'Semua Koleksi',
      archive: 'Katalog Seluruh Produk',
      atelier: 'Tentang Atelier',
      heritage: 'Kisah Kami',
      craftsmanship: 'Keahlian',
      warranty: 'Garansi Resmi 1 Tahun',
      leatherCare: 'Panduan Perawatan Kulit Asli',
      contact: 'Kontak & Konsultasi Atelier',
      laserService: 'Layanan Grafir Laser Nama',
      search: 'Cari karya kulit sapi asli...',
      bag: 'Keranjang Belanja',
      marketSelector: 'Wilayah & Mata Uang',
      currency: 'Mata Uang',
      language: 'Bahasa',
    },
    product: {
      addToBag: 'Tambah ke Keranjang',
      addingToBag: 'Menambahkan...',
      soldOut: 'Habis Terjual',
      unavailable: 'Tidak Tersedia',
      selectColor: 'Pilih Warna',
      selectSize: 'Pilih Ukuran',
      quantity: 'Jumlah',
      colorLabel: 'Pilihan Warna',
      sizeLabel: 'Ukuran',
      inStock: 'Stok Tersedia & Siap Kirim Hari Ini',
      freeShippingBadge: 'Gratis Ongkir untuk Pesanan Memenuhi Syarat',
      warrantyBadge: 'Garansi Resmi Pengrajin 1 Tahun',
      leatherBadge: '100% Kulit Sapi Asli Berkualitas',
      handcraftedBadge: 'Karya Asli Pengrajin Bululawang, Malang',
      laserEngravingTitle: 'Layanan Grafir Laser Nama Eksklusif',
      laserEngravingSubtitle:
        'Personalisasikan nama atau inisial Anda, diukir permanen dengan teknologi CNC laser berpresisi tinggi.',
      laserEngravingInputLabel: 'Masukkan Nama / Inisial (Maksimal 15 Karakter):',
      laserEngravingPlaceholder: 'CONTOH: RADEN ONGKI',
      laserEngravingNote:
        'Huruf kapital, angka, dan spasi. Terukir permanen langsung di lapisan kulit sapi.',
      laserEngravingPreview: 'Pratinjau grafir',
      relatedCreationsTitle: 'Rekomendasi Pilihan Master Craftsman',
      relatedCreationsSubtitle:
        'Koleksi pelengkap dari material kulit dan sentuhan finishing yang senada.',
      viewAllCreations: 'Lihat Semua Koleksi Kulit',
      secureCheckoutGuarantee: 'Pembayaran resmi aman langsung via Shopify Checkout.',
      dispatchNote: 'Dikemas rapi dalam Hard Box Eksklusif & Sertifikat Keaslian.',
    },
    accordions: {
      specsTitle: 'Material & Spesifikasi Produk',
      featuresTitle: 'Fitur & Keunggulan Utama',
      packagingTitle: 'Kelengkapan Paket & Garansi 1 Tahun',
      warrantyTitle: 'Cakupan Garansi Resmi 1 Tahun',
      careTitle: 'Panduan Perawatan Kulit Sapi Asli',
      unboxingLabel: 'Isi Paket Pembelian:',
      warrantyCoverageLabel: 'Jaminan Garansi Resmi 1 Tahun:',
      defaultWarrantyText:
        'Setiap produk Reven Leather dilindungi garansi resmi 1 tahun mencakup keaslian 100% kulit sapi alami, ketahanan jahitan nilon presisi, dan kelancaran ritsleting YKK. Dirancang tangguh untuk pemakaian seumur hidup.',
      careIntro:
        'Kulit sapi asli jenis Crazy Horse, Pull-Up, dan Napa akan semakin bernilai estetika tinggi seiring pemakaian (patina). Ikuti anjuran perawatan berikut:',
      careTip1: 'Bersihkan debu harian dengan kain microfiber kering atau sikat bulu kuda yang halus.',
      careTip2:
        'Oleskan leather balsam atau kondisioner lilin lebah alami setiap 2–3 bulan agar kulit tetap lentur dan lembap.',
      careTip3:
        'Bila terkena air hujan atau cairan, seka lembut dengan kain katun kering dan angin-anginkan di tempat teduh (jangan dijemur terik matahari langsung).',
      careTip4:
        'Simpan di tempat kering dan bersirkulasi baik menggunakan dust bag pelindung yang telah kami sediakan.',
      fallbackDescriptionTitle: 'Deskripsi & Spesifikasi Produk',
    },
    cart: {
      bagTitle: 'Keranjang Belanja Atelier',
      emptyBagTitle: 'Keranjang Belanja Anda Kosong',
      emptyBagSubtitle:
        'Temukan aneka karya kulit sapi asli berkualitas buatan pengrajin terbaik kami di Malang.',
      exploreArchive: 'Jelajahi Koleksi',
      subtotal: 'Subtotal:',
      checkoutDisclaimer:
        'Pajak dan ongkos kirim dihitung saat checkout. Dilindungi garansi resmi 1 tahun.',
      proceedCheckout: 'Lanjut ke Pembayaran',
      viewFullBag: 'Lihat Ringkasan Keranjang',
      remove: 'Hapus',
      freeGiftUnlock: 'Belanja lagi untuk dapatkan Bonus Kulit Asli',
      freeShippingUnlock: 'Belanja lagi untuk Gratis Ongkir',
      freeShippingQualified: 'Anda berhak mendapatkan Gratis Ongkir',
      orderNotesLabel: 'Catatan Pesanan & Permintaan Khusus (Opsional)',
      orderNotesPlaceholder:
        'Pesan pengiriman khusus, ucapan kartu hadiah, dll...',
      pageKicker: 'Keranjang Belanja Atelier',
      pageTitle: 'Keranjang Belanja',
      continueShopping: 'Lanjut Belanja',
      returnToCatalog: 'Kembali ke Katalog',
      emptyPageBody: 'Keranjang Anda masih kosong. Setiap lembar kulit di workshop kami siap menemani aktivitas harian Anda.',
      emptyDrawerBody: 'Mulai dengan perlengkapan harian:',
      quickAddLabel: 'Tambah cepat',
      add: 'Tambah',
      recommendationsKicker: 'Rekomendasi Atelier',
      recommendationsTitle: 'Koleksi Kulit Paling Diminati',
      pairingsKicker: 'Padu Padan',
      pairingsTitle: 'Lengkapi Koleksi Anda',
      drawerPairWith: 'Cocok dipadukan',
      orderSummary: 'Ringkasan Pesanan',
      itemSubtotal: 'Subtotal',
      warrantyLine: 'Garansi Pengrajin 1 Tahun',
      complimentary: 'Termasuk',
      estimatedShipping: 'Ongkos kirim',
      freeShipping: 'Gratis',
      calculatedAtCheckout: 'Dihitung saat checkout',
      totalDue: 'Estimasi Total',
      totalNote: 'Sudah termasuk pajak. Ongkir dikonfirmasi saat checkout.',
      secureCheckout: 'Checkout Aman',
      sslNote: 'Checkout Shopify terenkripsi',
      safeCheckout: 'Metode pembayaran',
      trustAuthenticity: '100% kulit sapi asli full-grain, bersertifikat',
      trustWarranty: 'Garansi jahitan & aksesoris 1 tahun',
      trustDispatch: 'Dikirim dengan resi dari workshop Malang',
      trustConcierge: 'Layanan pelanggan via WhatsApp',
      variant: 'Varian',
      engraving: 'Grafir',
      engravingFeeLine: 'Grafir laser nama',
      decreaseQty: 'Kurangi jumlah',
      increaseQty: 'Tambah jumlah',
      removeItem: 'Hapus',
      closeBag: 'Tutup keranjang',
      notesToggle: 'Catatan pesanan & pesan hadiah',
      notesHint: 'Tersimpan otomatis setelah selesai mengetik',
      notesSaved: 'Tersimpan',
      saving: 'Menyimpan…',
      milestoneAllUnlocked: 'Gratis ongkir & bonus kulit didapat',
      milestoneGiftUnlocked: 'Bonus kulit didapat',
      milestoneAddForShipping: 'Tambah {amount} lagi untuk gratis ongkir',
      milestoneAddForGift: 'Tambah {amount} lagi untuk bonus kulit asli',
      milestoneGift: 'Bonus kulit',
      milestoneShipping: 'Gratis ongkir',
    },
    footer: {
      heritageHeadline: 'CV REVEN KREATIF INDUSTRI',
      heritageDescription:
        'Atelier manufaktur spesialis 100% kulit sapi asli (Crazy Horse, Pull-Up, dan Napa) bergaransi resmi 1 tahun untuk pasar Indonesia dan mancanegara.',
      addressLabel:
        'Jl. Pahlawan I No. 90, Karangrejo, Bululawang, Kabupaten Malang, Jawa Timur 65171, Indonesia',
      atelierHours: 'Senin – Sabtu: 08:00 – 17:00 WIB',
      curatedCollections: 'Kategori Pilihan',
      atelierServices: 'Layanan & Bantuan',
      rightsReserved: '© 2026 REVEN LEATHER. CV REVEN KREATIF INDUSTRI.',
      privacyPolicy: 'Kebijakan Privasi',
      termsOfService: 'Syarat & Ketentuan',
      warrantyPolicy: 'Garansi & Pengembalian',
      shippingPolicy: 'Kebijakan Pengiriman',
      tagline: 'Karya Kulit Sapi Asli Berkualitas Indonesia',
    },
    modal: {
      title: 'Wilayah & Mata Uang Toko',
      subtitle: 'Sesuaikan pasar belanja, mata uang checkout, dan bahasa antarmuka.',
      tabMarket: 'Pasar & Mata Uang',
      tabLanguage: 'Pilihan Bahasa',
      searchPlaceholder: 'Cari negara, kode, atau mata uang (cth. ID, Rupiah, USD)...',
      noResults: 'Negara tidak ditemukan.',
      active: 'Aktif',
      poweredBy: 'Didukung oleh Shopify Markets',
    },
    home: {
      hero: {
        kicker: 'Karya Kulit Sapi Asli • Est. 2014',
        headline1: 'Diciptakan dengan Presisi.',
        headline2: 'Menua Penuh Karakter.',
        exploreCta: 'Jelajahi Koleksi',
        inFilm: 'Dalam Sorotan',
        spotlightMaterial: '100% Kulit Sapi Crazy Horse Asli',
        scrollToExplore: 'Gulir untuk Menjelajah',
        play: 'Putar',
        pause: 'Jeda',
      },
      collections: {
        title: 'Jelajahi Koleksi Terpilih',
      },
      bestsellers: {
        title: 'Koleksi Terlaris',
      },
      leatherStories: {
        archiveHallmark: 'Tiga Karakter Kulit Sapi Asli • Reven Atelier',
        historicalStory: 'Kisah Sejarah',
        specsThickness: 'Ketebalan Kulit',
        specsFinish: 'Formula Finishing',
        specsTouch: 'Karakter Tekstur',
        crazyHorse: {
          title: 'Kulit Crazy Horse',
          era: 'WARISAN PELANA EKSPEDISI ABAD KE-19',
          tagline: 'Karakter Tangguh dengan Patina Vintage yang Kaya',
          story:
            'Terlahir dari tradisi pelana penjelajah abad ke-19, kulit sapi asli full-grain direndam dalam minyak alami dan lilin lebah khusus. Perendaman ini menghasilkan ketahanan air alami, sementara goresan harian menciptakan efek pull-up unik yang berubah menjadi patina antik mengkilap setelah bertahun-tahun dipakai.',
          finish: 'Waxed Pull-Up Alami',
          touch: 'Matte Halus Menuju Patina Mengkilap',
          linkText: 'Jelajahi Koleksi Crazy Horse',
        },
        fullGrain: {
          title: 'Kulit Full Grain',
          era: 'KEMURNIAN SERAT TERTINGGI TANPA AMPELAS',
          tagline: 'Lapisan Terkuat Alami dengan Kerapatan Serat Kolagen Tinggi',
          story:
            'Mengikuti tradisi kerajinan kulit tertua dunia, lapisan kulit terluar dibiarkan utuh tanpa diamplas atau ditutupi lapisan buatan. Pori-pori alami dan tekstur serat asli menjadi bukti keaslian mutlak. Kerapatan kolagennya menjamin struktur kokoh dan ketahanan luar biasa selama puluhan tahun.',
          finish: 'Anilin Serat Alami',
          touch: 'Padat, Kokoh & Berbobot',
          linkText: 'Jelajahi Karya Full-Grain',
        },
        nappa: {
          title: 'Kulit Nappa',
          era: 'KEMEWAHAN ATELIER KONTINENTAL MODERN',
          tagline: 'Tekstur Lembut & Halus untuk Keanggunan Formal',
          story:
            'Berasal dari teknik drum-dyeing yang disempurnakan untuk kalangan bangsawan di akhir abad ke-19, kulit pilihan digiling hingga mencapai kelembutan istimewa tanpa mengorbankan kekuatan serat. Menghasilkan mikro-pori halus yang terasa selembut sutra di tangan — kemewahan sejati untuk gaya formal modern.',
          finish: 'Drum-Dyed Halus',
          touch: 'Sangat Lentur & Halus di Tangan',
          linkText: 'Rasakan Kelembutan Nappa',
        },
      },
      pillars: {
        title: 'Empat Pilar Keahlian Bengkel Kulit Kami',
        warrantyTitle: 'Garansi Resmi 1 Tahun',
        warrantyDesc:
          'Layanan perbaikan gratis untuk jahitan struktural, mekanis resleting presisi, dan aksesoris logam solid.',
        cowhideTitle: '100% Kulit Sapi Asli Berkualitas',
        cowhideDesc:
          'Jaminan kulit sapi asli murni. Tanpa kulit sintetis, tanpa lapisan imitasi, dirancang menua tanpa pecah atau terkelupas.',
        laserTitle: 'Layanan Grafir Laser Presisi',
        laserDesc:
          'Personalisasi karya kulit Anda dengan ukiran nama, inisial, atau logo menggunakan teknologi laser fiber presisi tinggi.',
        laserLink: 'Layanan Grafir Nama →',
        unboxingTitle: 'Kemasan Hardbox Eksklusif',
        unboxingDesc:
          'Setiap tas dikemas dalam hardbox kokoh nan mewah, lengkap dengan kartu garansi fisik resmi dan dustbag.',
      },
      patina: {
        title: 'Menua Menawan Seiring Waktu',
        phase1Duration: 'BULAN 01 — 03',
        phase1Name: 'Matte & Berlapisan Lilin Alami',
        phase1Desc:
          'Kaya akan tekstur lilin alami pengrajin. Permukaan matte awal mulai merekam jejak langkah perjalanan pribadi Anda.',
        phase2Duration: 'BULAN 06 — 12',
        phase2Name: 'Transisi Hangat & Lentur',
        phase2Desc:
          'Serat kulit melunak dan menyesuaikan genggaman harian Anda. Minyak alami tangan menutrisi kulit, memperdalam kilau di setiap lipatan.',
        phase3Duration: 'TAHUN 02 KE ATAS',
        phase3Name: 'Kilau Amber Antik yang Memikat',
        phase3Desc:
          'Menghasilkan kilau amber mendalam yang khas milik Anda. Karya berharga turun-temurun yang semakin istimewa seiring berlalunya waktu.',
        quote: '“Kulit sintetis rusak termakan waktu; kulit sapi asli tumbuh makin bernilai.”',
        play: 'Putar',
        pause: 'Jeda',
      },
    },
  },

  AR: {
    nav: {
      collections: 'المتجر',
      allCollections: 'جميع التشكيلات',
      archive: 'أرشيف جميع المنتجات',
      atelier: 'عن الورشة الحرفية',
      heritage: 'قصتنا',
      craftsmanship: 'الحرفية',
      warranty: 'ضمان رسمي لمدة عام كامل',
      leatherCare: 'دليل العناية بالجلد الطبيعي',
      contact: 'تواصل مع الورشة الحرفية',
      laserService: 'خدمة نقش الاسم بالليزر',
      search: 'ابحث عن القطع الجلدية المصنوعة يدوياً...',
      bag: 'حقيبة التسوق',
      marketSelector: 'السوق والعملة',
      currency: 'العملة',
      language: 'اللغة',
    },
    product: {
      addToBag: 'أضف إلى الحقيبة',
      addingToBag: 'جاري الإضافة...',
      soldOut: 'نفدت الكمية',
      unavailable: 'غير متوفر',
      selectColor: 'اختر اللون',
      selectSize: 'اختر المقاس',
      quantity: 'الكمية',
      colorLabel: 'اللون',
      sizeLabel: 'المقاس',
      inStock: 'متوفر وجاهز للشحن الفوري',
      freeShippingBadge: 'شحن مجاني للطلبات المؤهلة',
      warrantyBadge: 'ضمان الحرفي المعتمد لمدة عام كامل',
      leatherBadge: '100% جلد بقري طبيعي فاخر',
      handcraftedBadge: 'صنع يدوي متقن في مالانج، جاوة الشرقية',
      laserEngravingTitle: 'نقش ليزر مخصص للمونوغرام',
      laserEngravingSubtitle:
        'أضف طابعك الشخصي بحفر اسمك أو حروفك الأولى بالليزر بدقة متناهية ودائمة على الجلد الطبيعي.',
      laserEngravingInputLabel: 'أدخل الاسم أو الحروف الأولى (بحد أقصى 15 حرفاً):',
      laserEngravingPlaceholder: 'مثال: AHMED K.',
      laserEngravingNote:
        'حروف كبيرة وأرقام ومسافات. حفر دائم بتقنية CNC ليزر داخل مسام الجلد.',
      laserEngravingPreview: 'معاينة النقش',
      relatedCreationsTitle: 'إبداعات مختارة وموصى بها',
      relatedCreationsSubtitle:
        'قطع تكميلية مصنوعة يدوياً من نفس الجلود الطبيعية وتشطيبات ورشتنا.',
      viewAllCreations: 'استعرض جميع القطع الحرفية',
      secureCheckoutGuarantee: 'دفع رسمي آمن ومشفر عبر بوابة Shopify Payments.',
      dispatchNote: 'يتم الشحن خلال 24 ساعة في صندوق فاخر مناسب للإهداء.',
    },
    accordions: {
      specsTitle: 'المواصفات الفنية والمواد',
      featuresTitle: 'أبرز المميزات والتصميم',
      packagingTitle: 'التغليف والضمان لمدة عام',
      warrantyTitle: 'تفاصيل الضمان الرسمي لمدة عام',
      careTitle: 'دليل العناية بالجلد والحفاظ عليه',
      unboxingLabel: 'محتويات الصندوق الفاخر:',
      warrantyCoverageLabel: 'تغطية الضمان المعتمد:',
      defaultWarrantyText:
        'كل قطعة من ريفين ليزر محمية بضمان رسمي عالمي لمدة عام كامل يغطي سلامة حبيبات الجلد الطبيعي، ومتانة الخياطة، وسلاسة السحابات. صُممت لتدوم مدى الحياة.',
      careIntro:
        'يطور الجلد البقري الطبيعي طبقة عتيقة مميزة (باتينا) مع مرور الوقت. اتبع هذه النصائح للحفاظ على ليونته ورونقه:',
      careTip1: 'امسح الغبار بانتظام باستخدام قطعة قماش ناعمة أو فرشاة شعر الخيل.',
      careTip2:
        'استخدم بلسم الجلد الطبيعي أو شمع العسل كل شهرين إلى ثلاثة أشهر لتغذية الجلد وترطيبه.',
      careTip3:
        'في حال تعرضه للماء، جففه برفق بقطعة قماش قطنية ودعه يجف في مكان جيد التهوية بعيداً عن حرارة الشمس المباشرة.',
      careTip4:
        'احفظ القطعة في مكان جاف داخل كيس القماش القطني المرفق الذي يسمح بمرور الهواء.',
      fallbackDescriptionTitle: 'وصف المنتج والمواصفات الفنية',
    },
    cart: {
      bagTitle: 'حقيبة التسوق الخاصة بك',
      emptyBagTitle: 'حقيبة التسوق فارغة حالياً',
      emptyBagSubtitle:
        'اكتشف مجموعتنا الخالدة من المصنوعات الجلدية الطبيعية المصنوعة يدوياً بحرفية تامة.',
      exploreArchive: 'استعرض التشكيلات',
      subtotal: 'المجموع الفرعي:',
      checkoutDisclaimer:
        'تُحسب الضرائب وتكاليف الشحن عند إتمام الطلب. مدعوم بضمان لمدة عام كامل.',
      proceedCheckout: 'المتابعة إلى الدفع الآمن',
      viewFullBag: 'عرض حقيبة التسوق الكاملة',
      remove: 'إزالة',
      freeGiftUnlock: 'أضف المزيد للحصول على هدية جلدية فاخرة',
      freeShippingUnlock: 'أضف المزيد للحصول على الشحن المجاني',
      freeShippingQualified: 'لقد حصلت على الشحن المجاني',
      orderNotesLabel: 'ملاحظات الطلب أو الإهداء (اختياري)',
      orderNotesPlaceholder:
        'أي تعليمات خاصة للتوصيل أو رسالة هدية مخصصة...',
      pageKicker: 'حقيبة التسوق',
      pageTitle: 'حقيبة التسوق',
      continueShopping: 'متابعة التسوق',
      returnToCatalog: 'العودة إلى المتجر',
      emptyPageBody: 'حقيبتك فارغة حالياً. كل قطعة جلد في ورشتنا تنتظر أن ترافقك يومياً.',
      emptyDrawerBody: 'ابدأ بقطعة يومية أساسية:',
      quickAddLabel: 'إضافة سريعة',
      add: 'أضف',
      recommendationsKicker: 'توصيات الورشة',
      recommendationsTitle: 'القطع الجلدية الأكثر طلباً',
      pairingsKicker: 'قطع مكمّلة',
      pairingsTitle: 'أكمل مجموعتك',
      drawerPairWith: 'يتناسب مع',
      orderSummary: 'ملخص الطلب',
      itemSubtotal: 'المجموع الفرعي',
      warrantyLine: 'ضمان الحرفي لمدة عام',
      complimentary: 'مشمول',
      estimatedShipping: 'الشحن',
      freeShipping: 'مجاني',
      calculatedAtCheckout: 'يُحسب عند الدفع',
      totalDue: 'الإجمالي التقديري',
      totalNote: 'شامل الضرائب. يتم تأكيد الشحن والرسوم عند الدفع.',
      secureCheckout: 'الدفع الآمن',
      sslNote: 'دفع Shopify مشفّر',
      safeCheckout: 'طرق الدفع المقبولة',
      trustAuthenticity: 'جلد طبيعي 100% مع شهادة أصالة',
      trustWarranty: 'ضمان عام على الخياطة والإكسسوارات',
      trustDispatch: 'شحن مُتتبَّع من ورشتنا في مالانج',
      trustConcierge: 'دعم العملاء عبر واتساب',
      variant: 'الخيار',
      engraving: 'النقش',
      engravingFeeLine: 'نقش الاسم بالليزر',
      decreaseQty: 'تقليل الكمية',
      increaseQty: 'زيادة الكمية',
      removeItem: 'إزالة',
      closeBag: 'إغلاق الحقيبة',
      notesToggle: 'ملاحظات الطلب ورسالة الهدية',
      notesHint: 'تُحفظ تلقائياً عند مغادرة الحقل',
      notesSaved: 'تم الحفظ',
      saving: 'جارٍ الحفظ…',
      milestoneAllUnlocked: 'حصلت على شحن مجاني وهدية جلدية',
      milestoneGiftUnlocked: 'حصلت على هدية جلدية',
      milestoneAddForShipping: 'أضف {amount} للشحن المجاني',
      milestoneAddForGift: 'أضف {amount} لهدية جلدية مجانية',
      milestoneGift: 'هدية جلدية',
      milestoneShipping: 'شحن مجاني',
    },
    footer: {
      heritageHeadline: 'مؤسسة ريفين للصناعات الإبداعية (CV REVEN KREATIF INDUSTRI)',
      heritageDescription:
        'ورشة حرفية متخصصة في المشغولات الجلدية الطبيعية 100% (كريزي هورس، بول أب، ونابا) بضمان حرفي عالمي لمدة عام كامل.',
      addressLabel:
        'شارع باهلاوان 1 رقم 90، كارانجريجو، بولولاوانغ، مالانج، جاوة الشرقية 65171، إندونيسيا',
      atelierHours: 'الاثنين – السبت: 08:00 – 17:00 (توقيت غرب إندونيسيا)',
      curatedCollections: 'التشكيلات المميزة',
      atelierServices: 'خدمات الورشة والدعم',
      rightsReserved: '© 2026 ريفين ليزر. جميع الحقوق محفوظة.',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfService: 'شروط الخدمة',
      warrantyPolicy: 'سياسة الضمان والاسترجاع',
      shippingPolicy: 'سياسة الشحن الدولي',
      tagline: 'مصنوعات جلدية أصلية وفاخرة صنعت لتدوم',
    },
    modal: {
      title: 'السوق والعملة',
      subtitle: 'اختر بلدك، وعملة الدفع، ولغة عرض المتجر المفضلة.',
      tabMarket: 'السوق والعملة',
      tabLanguage: 'لغة المتجر',
      searchPlaceholder: 'ابحث عن الدولة أو الرمز أو العملة (مثال: درهم، ريال، USD)...',
      noResults: 'لم يتم العثور على الدولة المطلوبة.',
      active: 'نشط',
      poweredBy: 'بدعم من Shopify Markets',
    },
    home: {
      hero: {
        kicker: 'صناعة جلدية يدوية • تأسست عام 2014',
        headline1: 'صُنعت بدقة وإتقان.',
        headline2: 'تزداد عراقة مع الزمن.',
        exploreCta: 'استكشف التشكيلات',
        inFilm: 'في الفيلم',
        spotlightMaterial: 'جلد طبيعي 100% كريزي هورس',
        scrollToExplore: 'مرر للاستكشاف',
        play: 'تشغيل',
        pause: 'إيقاف',
      },
      collections: {
        title: 'استكشف التشكيلات المميزة',
      },
      bestsellers: {
        title: 'القطع الأكثر طلباً',
      },
      leatherStories: {
        archiveHallmark: 'ثلاث بصمات للجلد الطبيعي الأصلي • ورشة ريفين',
        historicalStory: 'تاريخ الحرفة',
        specsThickness: 'سماكة الجلد',
        specsFinish: 'معالجة السطح',
        specsTouch: 'الملمس والإحساس',
        crazyHorse: {
          title: 'جلد كريزي هورس',
          era: 'تراث سروج رحلات الاستكشاف في القرن التاسع عشر',
          tagline: 'طابع جريء مع طبقة عتيقة غنية تزداد جمالاً',
          story:
            'وُلد هذا الجلد من تقاليد صناعة سروج الخيل في القرن التاسع عشر، حيث يُنقع جلد البقر الطبيعي في زيوت وشمع طبيعي يمنحه مقاومة طبيعية للماء، وتتحول الخدوش اليومية إلى تأثير عتيق فائق الجمال يدوم لسنوات.',
          finish: 'معالجة بالشمع والزيوت الطبيعية',
          touch: 'ملمس مخملي غير لامع يتحول لبريق جذاب',
          linkText: 'استكشف قطع كريزي هورس',
        },
        fullGrain: {
          title: 'جلد طبيعي كامل الحبيبات (فول جرين)',
          era: 'أعلى درجات النقاء الطبيعي دون صنفرة أو معالجة صناعية',
          tagline: 'الطبقة الطبيعية الأقوى بكثافة ألياف كولاجين استثنائية',
          story:
            'وفق أقدم تقاليد الدباغة اليدوية، تبقى الطبقة العليا من الجلد دون إزالة أو تعديل. مسام الجلد وعروقه الطبيعية هي دليل قاطع على أصالته المطلقة، وتضمن كثافة الألياف متانة فائقة تدوم لعقود.',
          finish: 'أنيلين طبيعي الحبيبات',
          touch: 'متين وذو هيكل صلب وفخم',
          linkText: 'اكتشف روائع الفول جرين',
        },
        nappa: {
          title: 'جلد نابا الفاخر',
          era: 'فخامة ورش الدباغة الأوروبية الحديثة',
          tagline: 'ملمس ناعم ومرن للغاية للأناقة الرسمية',
          story:
            'تقنية دباغة في البراميل تعود لأواخر القرن التاسع عشر، يتم طحن جلود مختارة لتحقيق نعومة فائقة دون التضحية بمتانة الألياف. تمنح مسام دقيقة ناعمة كالحرير لتمنحك فخامة عصرية راقية.',
          finish: 'مصبوغ في البراميل بنعومة فائقة',
          touch: 'مرن وفائق النعومة في اليد',
          linkText: 'جرّب نعومة جلد النابا',
        },
      },
      pillars: {
        title: 'الأركان الأربعة لحرفية ورشتنا',
        warrantyTitle: 'ضمان الحرفي لمدة عام كامل',
        warrantyDesc:
          'تغطية صيانة وإصلاح مجانية للدرزات الهيكلية، وسحابات الإغلاق المتينة، والإكسسوارات المعدنية الأصلية.',
        cowhideTitle: 'جلد بقر طبيعي أصلي 100%',
        cowhideDesc:
          'جلد بقر طبيعي مضمون 100%. خالٍ تماماً من المواد الصناعية أو الجلد المقلد، لا يتشقق ولا يتقشر بمرور السنين.',
        laserTitle: 'نقش مخصص بالليزر عالي الدقة',
        laserDesc:
          'أضف طابعك الشخصي بحفر اسمك، أو حروفك الأولى، أو شعارك الخاص بتقنية ألياف الليزر فائقة الدقة.',
        laserLink: 'طلب النقش بالليزر ←',
        unboxingTitle: 'صندوق هدايا فاخر وبطاقة ضمان',
        unboxingDesc:
          'تصل كل قطعة في صندوق هدايا صلب فاخر مع بطاقة الضمان الرسمية المعتمدة وحقيبة حفظ قطنية.',
      },
      patina: {
        title: 'تزداد جمالاً وعراقة مع مرور السنين',
        phase1Duration: 'الأشهر 01 — 03',
        phase1Name: 'ملمس مخملي معالج بالشمع',
        phase1Desc:
          'غني بلمسات الشمع الطبيعي الحرفي. يبدأ السطح غير اللامع بتسجيل أولى بصمات رحلتك الخاصة.',
        phase2Duration: 'الأشهر 06 — 12',
        phase2Name: 'تحول دافئ وملمس مرن',
        phase2Desc:
          'تلين ألياف الجلد وتتشكل حسب استخدامك اليومي. تتغذى المسام بزيوت اليدين الطبيعية مما يعمق درجات اللون عند كل ثنية.',
        phase3Duration: 'العام الثاني وما بعده',
        phase3Name: 'بريق عنبري عتيق لا مثيل له',
        phase3Desc:
          'يكتسب بريقاً عنبرياً دافئاً وفريداً بك وحدك. قطعة تراثية نفيسة تزداد تميزاً وأناقة بمرور الأعوام.',
        quote: '«الجلد الصناعي يبلى مع الوقت؛ أما الجلد الطبيعي فيزداد قيمة وعراقة.»',
        play: 'تشغيل',
        pause: 'إيقاف',
      },
    },
  },
};

export function getTranslations(lang: LanguageCode = 'EN'): StorefrontTranslations {
  return TRANSLATIONS[lang] || TRANSLATIONS.EN;
}

/** Translations for the active storefront language, read from the root loader. */
export function useStorefrontTranslations(): StorefrontTranslations {
  const root = useRouteLoaderData('root') as {locale?: {language?: string}} | undefined;
  const lang = String(root?.locale?.language || 'EN').toUpperCase();
  return getTranslations(lang === 'ID' || lang === 'AR' ? lang : 'EN');
}

/** Replaces `{amount}`-style placeholders. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? '');
}
