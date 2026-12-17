import type {
  BranchItem,
  BusinessInfo,
  FactoryGalleryCategory,
  SiteConfig,
} from '../types/site';

export const FACTORY_GALLERY_CATEGORIES: Array<{
  id: FactoryGalleryCategory;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'water-treatment-ro',
    label: 'Water Treatment Facility',
    shortLabel: 'Water Treatment',
    description:
      'Multi-media sand and activated carbon filtration, reverse osmosis skids, and stainless steel holding tanks.',
  },
  {
    id: 'quality-inspection',
    label: 'Quality Inspection',
    shortLabel: 'Quality Inspection',
    description:
      'In-process hygiene monitoring, closure integrity verification, and tamper-evident batch checks.',
  },
  {
    id: 'laboratory-testing',
    label: 'Laboratory & Testing',
    shortLabel: 'Laboratory & Testing',
    description:
      'Dedicated in-house testing for physical, chemical, and microbiological drinking water parameters.',
  },
  {
    id: 'bottling-packaging',
    label: 'Bottling & Packaging',
    shortLabel: 'Bottling & Packaging',
    description:
      'Enclosed rinsing, filling, capping, batch coding, and protective case staging.',
  },
  {
    id: 'manufacturing-facility',
    label: 'Manufacturing Infrastructure',
    shortLabel: 'Infrastructure',
    description:
      'Sanitary plant bays, hygienic material flow, and finished dispatch architecture at Kapnoor Industrial Area.',
  },
  {
    id: 'production-machinery',
    label: 'Production Machinery',
    shortLabel: 'Machinery',
    description:
      'Automated bottle-blowing equipment, stainless conveyors, and enclosed processing units.',
  },
];

const TECHNICAL_FILENAME_RE =
  /^(?:img|dsc|vid|pxl|photo|image|screenshot|wa|whatsapp(?:[\s_-]?image)?|mvimg|cam)[\s_-]*\d+|^\d{5,}(?:[\s_-]+\d+)*$|\.(?:jpe?g|png|webp|heic|gif)$/i;

/**
 * Strips raw internal IDs or camera filenames (e.g. "1000009502", "IMG_20250101")
 * from public gallery titles while keeping original upload names intact in Admin.
 */
export function getPublicPhotoTitle(
  rawTitle: string | undefined | null,
  fallbackCategoryLabel: string
): string {
  const cleaned = (rawTitle || '').trim().replace(/\.[a-z0-9]{2,5}$/i, '');
  if (!cleaned) return fallbackCategoryLabel;
  if (TECHNICAL_FILENAME_RE.test(cleaned)) {
    return fallbackCategoryLabel;
  }
  const digitCount = (cleaned.match(/\d/g) || []).length;
  if (digitCount >= 6 && digitCount / cleaned.replace(/\s+/g, '').length > 0.65) {
    return fallbackCategoryLabel;
  }
  return cleaned;
}

export const OFFICIAL_GOOGLE_MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=1000+Galaxy+Packaged+Drinking+Water+Kapnoor+Kalaburagi+Karnataka+585104';

export const OFFICIAL_GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=1000+Galaxy+Packaged+Drinking+Water+Kapnoor+Kalaburagi+Karnataka+585104&t=&z=15&ie=UTF8&iwloc=&output=embed';

export const OFFICIAL_GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=1000+Galaxy+Packaged+Drinking+Water+Kapnoor+Kalaburagi+Karnataka+585104';

export function isConfiguredValue(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return (
    !lower.startsWith('to be configured') &&
    lower !== 'tbd' &&
    lower !== 'n/a'
  );
}

export function isSafeHttpOrRelativeUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeMediaUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('data:image/') || trimmed.startsWith('data:video/')) {
    return true;
  }
  return isSafeHttpOrRelativeUrl(trimmed);
}

export function scrubStaleStockUrl(url: string | undefined | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (trimmed.includes('/assets/optimized/infra_line') || trimmed.includes('/assets/optimized/quality_lab')) {
    return '';
  }
  return trimmed;
}

export function sanitizeWhatsAppDigits(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

export function buildWhatsAppEnquiryUrl(
  whatsappNumber: string,
  message: string
): string | null {
  if (!isConfiguredValue(whatsappNumber)) return null;
  const digits = sanitizeWhatsAppDigits(whatsappNumber);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoEnquiryUrl(
  email: string,
  subject: string,
  body: string
): string | null {
  if (!isConfiguredValue(email)) return null;
  const trimmed = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return null;
  return `mailto:${encodeURIComponent(trimmed)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildTelUrl(phone: string): string | null {
  if (!isConfiguredValue(phone)) return null;
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.length < 6) return null;
  return `tel:${cleaned}`;
}

export function formatFactoryFullAddress(business: BusinessInfo): string {
  return [
    business.landmark,
    business.industrialArea || business.factoryAddress,
    business.city,
    [business.state, business.postalCode].filter(isConfiguredValue).join(' – '),
    business.country,
  ]
    .filter(isConfiguredValue)
    .join(', ');
}

export function buildFactoryMapsSearchUrl(business: BusinessInfo): string {
  if (
    isConfiguredValue(business.googleMapsUrl) &&
    isSafeHttpOrRelativeUrl(business.googleMapsUrl)
  ) {
    return business.googleMapsUrl.trim();
  }
  const addr = formatFactoryFullAddress(business);
  if (addr) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${business.brandName} Packaged Drinking Water ${addr}`
    )}`;
  }
  return OFFICIAL_GOOGLE_MAPS_SEARCH_URL;
}

export function buildFactoryDirectionsUrl(business: BusinessInfo): string {
  const addr = formatFactoryFullAddress(business);
  if (addr) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      `${business.brandName} Packaged Drinking Water ${addr}`
    )}`;
  }
  return OFFICIAL_GOOGLE_MAPS_DIRECTIONS_URL;
}

export function buildFactoryEmbedUrl(business: BusinessInfo): string {
  if (
    isConfiguredValue(business.googleMapsEmbedUrl) &&
    isSafeHttpOrRelativeUrl(business.googleMapsEmbedUrl)
  ) {
    return business.googleMapsEmbedUrl.trim();
  }
  const addr = formatFactoryFullAddress(business);
  if (addr) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      `${business.brandName} Packaged Drinking Water ${addr}`
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }
  return OFFICIAL_GOOGLE_MAPS_EMBED_URL;
}

export function buildBranchDirectionsUrl(branch: BranchItem): string | null {
  if (isConfiguredValue(branch.mapUrl) && isSafeHttpOrRelativeUrl(branch.mapUrl)) {
    return branch.mapUrl.trim();
  }
  const lat = Number(branch.latitude);
  const lng = Number(branch.longitude);
  if (
    isConfiguredValue(branch.latitude) &&
    isConfiguredValue(branch.longitude) &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  ) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }
  const addressParts = [
    branch.name,
    branch.address,
    branch.city,
    branch.state,
    branch.pinCode,
  ].filter(isConfiguredValue);
  if (addressParts.length > 0) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      addressParts.join(', ')
    )}`;
  }
  return null;
}

export function buildOsmEmbedUrl(branch: BranchItem): string | null {
  const lat = Number(branch.latitude);
  const lng = Number(branch.longitude);
  if (
    !isConfiguredValue(branch.latitude) ||
    !isConfiguredValue(branch.longitude) ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 ||
    lat > 90 ||
    lng < -180 ||
    lng > 180
  ) {
    return null;
  }
  const delta = 0.01;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox
  )}&layer=mapnik&marker=${lat},${lng}`;
}

export interface CompletenessCheckItem {
  id: string;
  label: string;
  complete: boolean;
  section: string;
}

export function getBusinessCompleteness(config: SiteConfig): {
  items: CompletenessCheckItem[];
  completedCount: number;
  totalCount: number;
} {
  const items: CompletenessCheckItem[] = [
    {
      id: 'legalCompanyName',
      label: 'Legal Company / Business Name',
      complete: isConfiguredValue(config.business.legalCompanyName),
      section: 'business',
    },
    {
      id: 'factoryAddress',
      label: 'Registered / Plant Address',
      complete:
        isConfiguredValue(config.business.factoryAddress) &&
        isConfiguredValue(config.business.city),
      section: 'business',
    },
    {
      id: 'phone',
      label: 'Primary Contact Number (9036660910)',
      complete: isConfiguredValue(config.contact.phone),
      section: 'business',
    },
    {
      id: 'secondaryPhone',
      label: 'Secondary Contact Number (9620053007)',
      complete: isConfiguredValue(config.contact.secondaryPhone),
      section: 'business',
    },
    {
      id: 'whatsappNumber',
      label: 'WhatsApp Number Verified by Owner',
      complete:
        isConfiguredValue(config.contact.whatsappNumber) &&
        config.contact.whatsappVerified,
      section: 'business',
    },
    {
      id: 'email',
      label: 'Official Contact Email',
      complete: isConfiguredValue(config.contact.email),
      section: 'business',
    },
    {
      id: 'fssaiNumber',
      label: 'FSSAI License Number',
      complete: isConfiguredValue(config.compliance.fssaiNumber),
      section: 'quality',
    },
    {
      id: 'bisNumber',
      label: 'BIS / ISI Certification Reference',
      complete: isConfiguredValue(config.compliance.bisNumber),
      section: 'quality',
    },
    {
      id: 'factoryGallery',
      label: 'Original Factory Photo Gallery Uploads',
      complete: config.factoryGallery.some((p) => isSafeMediaUrl(p.imageUrl)),
      section: 'gallery',
    },
    {
      id: 'collectionPhotos',
      label: 'Original Product Photos (Blue & White / Black)',
      complete:
        isSafeMediaUrl(config.collections.blueWhite.primaryImageUrl) &&
        isSafeMediaUrl(config.collections.blackGold.primaryImageUrl),
      section: 'products',
    },
    {
      id: 'blackCollectionSizes',
      label: 'Collection Bottle Formats Verified (250 ml, 500 ml, 1000 ml)',
      complete:
        config.collections.blueWhite.sizes.length > 0 &&
        config.collections.blackGold.sizes.length > 0 &&
        config.collections.blackGold.sizesVerified,
      section: 'products',
    },
  ];

  const completedCount = items.filter((i) => i.complete).length;
  return { items, completedCount, totalCount: items.length };
}

/**
 * CENTRAL BUSINESS CONFIGURATION
 * Verified customer-supplied address & phone numbers are pre-populated accurately.
 * Unverified owner fields (WhatsApp verification flag, email, FSSAI/BIS, original photos)
 * remain blank or explicitly marked for owner verification so nothing is fabricated.
 */
export const DEFAULT_SITE_CONFIG: SiteConfig = {
  business: {
    brandName: '1000 GALAXY',
    tagline: 'Pure Water. Trusted Quality. 1000 Galaxy.',
    logoUrl: '',
    legalCompanyName: '',
    factoryAddress:
      'Opposite Patil Saradgi Dall Mill, Kapnoor / Kapanoor Industrial Area',
    landmark: 'Opposite Patil Saradgi Dall Mill',
    industrialArea: 'Kapnoor / Kapanoor Industrial Area',
    city: 'Kalaburagi',
    state: 'Karnataka',
    postalCode: '585104',
    country: 'India',
    googleMapsUrl: OFFICIAL_GOOGLE_MAPS_SEARCH_URL,
    googleMapsEmbedUrl: OFFICIAL_GOOGLE_MAPS_EMBED_URL,
    businessHours: '',
    deliveryCoverage: 'Kalaburagi & regional B2B supply',
    productionCapacity: '',
  },
  contact: {
    phone: '9036660910',
    phoneVerified: true,
    secondaryPhone: '9620053007',
    secondaryPhoneVerified: true,
    whatsappNumber: '919036660910',
    whatsappVerified: false,
    whatsappPrefillMessage:
      'Hello 1000 GALAXY! I would like to enquire about your packaged drinking water products and business supply.',
    floatingWhatsappEnabled: true,
    email: '',
    enquiryWebhookUrl: '',
  },
  compliance: {
    fssaiNumber: '',
    bisNumber: '',
    labReportReference: '',
    qualityNote:
      'Verified regulatory license numbers, testing documentation, and downloadable compliance records appear here once entered in Admin settings.',
  },
  enquirySettings: {
    defaultBusinessType: 'Distributor',
    requireEmail: false,
    requireVolume: false,
    confirmationNote:
      'Your enquiry details have been recorded locally. For instant business desk response, continue on WhatsApp or call our official desk.',
  },
  chatbot: {
    enabled: true,
    assistantTitle: '1000 GALAXY — Virtual Business Assistant',
    welcomeMessage:
      'Hello! Welcome to 1000 GALAXY. How can we help you today?',
    leadCaptureEnabled: true,
    supportedLanguages: ['en', 'hi', 'hinglish', 'kn', 'ur', 'te'],
    customFaqs: [
      {
        id: 'cfaq-location',
        keywords: 'location address factory plant kapnoor kalaburagi gulbarga map',
        question: 'Where is the 1000 GALAXY factory located?',
        answer:
          '1000 GALAXY Packaged Drinking Water is located Opposite Patil Saradgi Dall Mill, Kapnoor / Kapanoor Industrial Area, Kalaburagi, Karnataka – 585104, India.',
      },
      {
        id: 'cfaq-contact',
        keywords: 'phone call number mobile contact talk owner',
        question: 'What are the official phone numbers?',
        answer:
          'You can reach 1000 GALAXY directly on 9036660910 or 9620053007, or send an enquiry directly via WhatsApp.',
      },
      {
        id: 'cfaq-sizes',
        keywords: 'size sizes ml bottle 250 500 1000 liter collection black standard blue white',
        question: 'What collections and bottle sizes does 1000 GALAXY offer?',
        answer:
          '1000 GALAXY offers two signature product collections: Blue & White Collection (250 ml, 500 ml, 1000 ml) and Black Collection (Black & Gold hospitality edition — 250 ml, 500 ml, 1000 ml). Bulk and trade pricing are confirmed upon enquiry.',
      },
    ],
  },
  copy: {
    heroHeadline: 'Pure Water. Trusted Quality. 1000 Galaxy.',
    heroSubheadline:
      'Packaged drinking water crafted with disciplined hygiene in Kalaburagi—featuring our signature Blue & White daily collection and Black & Gold hospitality presentation.',
    aboutIntroTitle: 'Built on clarity, hygiene, and consistent supply.',
    aboutIntroBody:
      '1000 GALAXY is a packaged drinking water brand based at Kapnoor Industrial Area, Kalaburagi, focused on clean presentation, disciplined handling standards, and dependable business partnerships.',
    aboutPhilosophy:
      'Clean packaged drinking water starts with consistent process discipline, honest product representation, and responsive trade support.',
    aboutVision:
      'To be a trusted regional packaged drinking water choice recognized for clean packaging, transparent standards, and reliable partner supply.',
    aboutMission:
      'Deliver consistently packaged drinking water across everyday retail and hospitality formats while maintaining clear communication with distributors and institutions.',
    qualitySummary:
      'Safe packaged drinking water relies on repeatable purification stages, sanitary bottling, tamper-evident sealing, and transparent compliance documentation.',
    infrastructureSummary:
      'Our plant architecture in Kapnoor Industrial Area, Kalaburagi covers raw water intake, RO & multi-stage purification, enclosed rinsing, filling, capping, and finished-goods staging.',
    whyChooseSummary:
      'Distributors, wholesalers, retailers, hospitality venues, and corporate buyers partner with 1000 GALAXY for recognizable shelf identity and direct regional plant support.',
    footerSummary:
      'Packaged drinking water from Kapnoor Industrial Area, Kalaburagi—signature Blue & White packs and the Black & Gold hospitality concept.',
  },
  seo: {
    googleSiteVerification: '',
    defaultOgImageUrl: '/pwa-512x512.png',
    enableOrganizationSchema: true,
    enableLocalBusinessSchema: true,
    enableProductSchema: false,
    enableFaqSchema: true,
  },
  languages: {
    defaultLanguage: 'en',
    enabledLanguages: ['en', 'hi', 'kn', 'ur', 'te'],
  },
  sections: {
    showProducts: true,
    showAbout: true,
    showQuality: true,
    showInfrastructure: true,
    showFactoryGallery: true,
    showLocationMap: true,
    showWhyChoose: true,
    showTestimonials: false,
    showBranches: false,
  },
  collections: {
    blueWhite: {
      id: 'blue-white',
      name: 'Blue & White Collection',
      tagline: 'Signature Everyday Packaged Drinking Water',
      description:
        'Crisp white and navy presentation designed for general trade, grocery retail, dining rooms, transit counters, and everyday commercial hydration.',
      sizes: ['250 ml', '500 ml', '1000 ml'],
      sizesVerified: true,
      unverifiedSizeNote: 'Confirmed everyday retail & banquet trade pack formats.',
      intendedUse: 'Retail Counters, Supermarkets, Dining & Events',
      packagingNote: '',
      availability: 'available-on-enquiry',
      primaryImageUrl: '',
      rangeImageUrl: '',
      active: true,
    },
    blackGold: {
      id: 'black-gold',
      name: 'Black Collection',
      tagline: 'Black & Gold Hospitality Edition',
      description:
        'Distinguished black cap and metallic gold label presentation crafted for fine dining, hotels, executive boardrooms, and signature hospitality occasions across all three standard pack sizes.',
      sizes: ['250 ml', '500 ml', '1000 ml'],
      sizesVerified: true,
      unverifiedSizeNote: 'Confirmed hospitality & executive trade pack formats.',
      intendedUse: 'Luxury Hotels, Fine Dining, Boardrooms & Formal Events',
      packagingNote: '',
      availability: 'available-on-enquiry',
      primaryImageUrl: '',
      rangeImageUrl: '',
      active: true,
    },
  },
  heroSlides: [
    {
      id: 'slide-signature-brand',
      order: 1,
      active: true,
      eyebrow: 'Official Packaged Drinking Water · Kalaburagi',
      headline: 'Pure Water. Trusted Quality. 1000 Galaxy.',
      description:
        'Distinctive Blue & White everyday packs and our Black & Gold hospitality concept—produced with disciplined hygiene at Kapnoor Industrial Area, Kalaburagi.',
      primaryCtaLabel: 'Explore Collections',
      primaryCtaRoute: '/products',
      secondaryCtaLabel: 'Business Enquiry',
      secondaryCtaRoute: '/enquiry',
      visualMode: 'brand-showcase',
    },
    {
      id: 'slide-kapnoor-plant',
      order: 2,
      active: true,
      eyebrow: 'Kapnoor Industrial Area, Kalaburagi',
      headline: 'Manufacturing Facility & Bottling Architecture',
      description:
        'Multi-stage RO purification, enclosed sanitary rinsing, filling, tamper-evident sealing, and protected finished-goods staging.',
      primaryCtaLabel: 'Factory & Infrastructure',
      primaryCtaRoute: '/infrastructure',
      secondaryCtaLabel: 'Quality Standards',
      secondaryCtaRoute: '/quality',
      desktopImageUrl: '',
      mobileImageUrl: '',
      posterImageUrl: '',
      visualMode: 'image-banner',
    },
    {
      id: 'slide-blue-white-collection',
      order: 3,
      active: true,
      eyebrow: 'Signature Retail & Everyday Line',
      headline: 'The Blue & White Collection',
      description:
        'Clean shelf identity and consistent packaged water supply across 250 ml, 500 ml, and 1000 ml trade formats for retail and events.',
      primaryCtaLabel: 'View Blue & White',
      primaryCtaRoute: '/products',
      secondaryCtaLabel: 'Enquire Supply',
      secondaryCtaRoute: '/enquiry',
      visualMode: 'blue-white-showcase',
    },
    {
      id: 'slide-black-gold-collection',
      order: 4,
      active: true,
      eyebrow: 'Hospitality & Executive Edition',
      headline: 'The Black & Gold Collection',
      description:
        'Refined black cap and metallic gold label aesthetics in 250 ml, 500 ml, and 1000 ml packs—tailored for hotels, restaurants, boardrooms, and formal events.',
      primaryCtaLabel: 'Explore Black Collection',
      primaryCtaRoute: '/products',
      secondaryCtaLabel: 'Request Trade Quote',
      secondaryCtaRoute: '/enquiry',
      visualMode: 'black-gold-showcase',
    },
    {
      id: 'slide-trade-supply',
      order: 5,
      active: true,
      eyebrow: 'Direct Plant Partnerships · 9036660910 / 9620053007',
      headline: 'Distributors, Hospitality & Institutional Supply',
      description:
        'Connect directly with our Kapnoor Industrial Area desk for dealership, wholesale trade supply, hotel accounts, and banquet hydration orders.',
      primaryCtaLabel: 'Request Business Enquiry',
      primaryCtaRoute: '/enquiry',
      secondaryCtaLabel: 'Contact & Directions',
      secondaryCtaRoute: '/contact',
      visualMode: 'trade-cta',
    },
  ],
  products: [
    {
      id: 'galaxy-standard-250',
      name: '1000 GALAXY Standard Collection — 250 ml',
      category: 'Events, Transit & Hospitality',
      series: 'Standard Collection (Blue & White)',
      visualStyle: 'blue-white',
      packSize: '250 ml',
      packagingType: '',
      availability: 'available-on-enquiry',
      description:
        'Compact 250 ml Blue & White bottle format designed for catered gatherings, hospitality welcome trays, conferences, and event distribution.',
      intendedUse: 'Events, Banquets, Conferences & Hospitality',
      active: true,
    },
    {
      id: 'galaxy-standard-500',
      name: '1000 GALAXY Standard Collection — 500 ml',
      category: 'Retail & On-the-Go Hydration',
      series: 'Standard Collection (Blue & White)',
      visualStyle: 'blue-white',
      packSize: '500 ml',
      packagingType: '',
      availability: 'available-on-enquiry',
      description:
        'Convenient 500 ml signature Blue & White packaged drinking water presentation for retail counters, travel outlets, and everyday supply.',
      intendedUse: 'Retail Counters, Supermarkets & Transit',
      active: true,
    },
    {
      id: 'galaxy-standard-1000',
      name: '1000 GALAXY Standard Collection — 1000 ml',
      category: 'Retail, Dining & Family Pack',
      series: 'Standard Collection (Blue & White)',
      visualStyle: 'blue-white',
      packSize: '1000 ml',
      packagingType: '',
      availability: 'available-on-enquiry',
      description:
        'Full 1000 ml daily hydration bottle carrying the crisp GALAXY wordmark and 1000 identity for grocery retail, restaurants, and household supply.',
      intendedUse: 'Wholesale, General Trade & Restaurants',
      active: true,
    },
    {
      id: 'galaxy-black-gold',
      name: '1000 GALAXY Black Collection (Black & Gold)',
      category: 'Hospitality & Reserve Label',
      series: 'Black Collection',
      visualStyle: 'black-gold',
      packSize: '250 ml / 500 ml / 1000 ml',
      packagingType: '',
      availability: 'available-on-enquiry',
      description:
        'Distinguished Black & Gold label presentation in 250 ml, 500 ml, and 1000 ml formats tailored for executive boardrooms, fine dining, hotels, and formal occasions.',
      intendedUse: 'Hotels, Fine Dining & Executive Events',
      active: true,
    },
  ],
  factoryGallery: [],
  branches: [
    {
      id: 'branch-kapnoor-hq',
      name: '1000 GALAXY Plant & Office — Kalaburagi',
      address: 'Opposite Patil Saradgi Dall Mill, Kapnoor / Kapanoor Industrial Area',
      city: 'Kalaburagi',
      state: 'Karnataka',
      pinCode: '585104',
      phone: '9036660910 / 9620053007',
      email: '',
      latitude: '',
      longitude: '',
      mapUrl: OFFICIAL_GOOGLE_MAPS_SEARCH_URL,
      businessHours: '',
      isPrimary: true,
    },
  ],
  complianceDocs: [],
  testimonials: [],
  faqs: [
    {
      id: 'faq-1',
      category: 'products',
      question: 'What collections and bottle sizes does 1000 GALAXY offer?',
      answer:
        '1000 GALAXY offers two core collections—Blue & White Collection and Black Collection (Black & Gold Hospitality Edition)—both available in 250 ml, 500 ml, and 1000 ml bottle sizes.',
    },
    {
      id: 'faq-2',
      category: 'business',
      question: 'How can distributors, hotels, or corporate buyers submit enquiries?',
      answer:
        'Use our Business Enquiry page or the Virtual Business Assistant chat to submit your name, mobile number, city, business type, and bottle requirement, or connect directly on WhatsApp or by calling 9036660910 / 9620053007.',
    },
    {
      id: 'faq-3',
      category: 'quality',
      question: 'Where is the 1000 GALAXY facility located?',
      answer:
        'Our packaged drinking water plant is located Opposite Patil Saradgi Dall Mill, Kapnoor / Kapanoor Industrial Area, Kalaburagi, Karnataka – 585104, India.',
    },
    {
      id: 'faq-4',
      category: 'products',
      question: 'Is the Black Collection available for events and hospitality venues?',
      answer:
        'Yes, the Black & Gold Collection is tailored for hotels, banquets, corporate boardrooms, and formal hospitality service. Reach out via WhatsApp or the enquiry form to confirm availability.',
    },
    {
      id: 'faq-5',
      category: 'orders',
      question: 'Where are regulatory compliance numbers and quality documents published?',
      answer:
        'Verified FSSAI, BIS, and laboratory test references are published on our Quality & Hygiene page as soon as entered by the business owner.',
    },
    {
      id: 'faq-6',
      category: 'quality',
      question: 'What hygiene steps are followed during packaged water bottling?',
      answer:
        'Our process architecture covers multi-stage filtration, reverse osmosis purification, sanitary bottle rinsing, enclosed filling, tamper-evident sealing, and protected staging.',
    },
  ],
  mediaLibrary: [],
};
