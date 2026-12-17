export type LanguageCode = 'en' | 'hi' | 'kn' | 'ur' | 'te';

export type ChatLanguageCode = LanguageCode | 'hinglish';

export type PageRoute =
  | '/'
  | '/about'
  | '/products'
  | '/quality'
  | '/infrastructure'
  | '/why-choose-us'
  | '/branches'
  | '/faq'
  | '/contact'
  | '/enquiry'
  | '/privacy-policy'
  | '/terms'
  | '/admin';

export type BottleVisualStyle = 'blue-white' | 'black-gold' | 'dispenser' | 'custom';

export type ProductAvailability =
  | 'available-on-enquiry'
  | 'in-stock'
  | 'seasonal'
  | 'out-of-stock';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  series: string;
  visualStyle: BottleVisualStyle;
  packSize: string;
  packagingType: string;
  availability: ProductAvailability;
  description: string;
  intendedUse: string;
  imageUrl?: string;
  active: boolean;
}

export type CollectionKey = 'blueWhite' | 'blackGold';

export interface CollectionConfig {
  id: 'blue-white' | 'black-gold';
  name: string;
  tagline: string;
  description: string;
  sizes: string[];
  sizesVerified: boolean;
  unverifiedSizeNote: string;
  intendedUse: string;
  packagingNote: string;
  availability: ProductAvailability;
  primaryImageUrl: string;
  rangeImageUrl: string;
  active: boolean;
}

export type FactoryGalleryCategory =
  | 'manufacturing-facility'
  | 'water-treatment-ro'
  | 'quality-inspection'
  | 'laboratory-testing'
  | 'production-machinery'
  | 'bottling-packaging';

export interface FactoryPhotoItem {
  id: string;
  category: FactoryGalleryCategory;
  title: string;
  caption: string;
  imageUrl: string;
  webpUrl?: string;
  altText: string;
  isOriginal: boolean;
  addedAt: string;
}

export interface HeroSlide {
  id: string;
  order: number;
  active: boolean;
  eyebrow: string;
  headline: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaRoute: PageRoute;
  secondaryCtaLabel: string;
  secondaryCtaRoute: PageRoute;
  desktopImageUrl?: string;
  mobileImageUrl?: string;
  videoMp4Url?: string;
  videoWebmUrl?: string;
  posterImageUrl?: string;
  visualMode:
    | 'brand-showcase'
    | 'blue-white-showcase'
    | 'black-gold-showcase'
    | 'trade-cta'
    | 'image-banner'
    | 'video-banner';
}

export interface BranchItem {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  phone: string;
  email: string;
  latitude: string;
  longitude: string;
  mapUrl: string;
  businessHours: string;
  imageUrl?: string;
  isPrimary: boolean;
}

export interface ComplianceDocument {
  id: string;
  title: string;
  issuer: string;
  referenceNumber: string;
  fileUrl: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  role: string;
  organization: string;
  quote: string;
  authorized: boolean;
}

export type FaqCategory = 'products' | 'quality' | 'business' | 'orders';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface ChatbotCustomFaq {
  id: string;
  keywords: string;
  question: string;
  answer: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  kind: 'image' | 'video';
  format: string;
  sizeBytes: number;
  originalSizeBytes?: number;
  compressionStatus: 'optimized' | 'original';
  url: string;
  altText: string;
  addedAt: string;
}

export interface BusinessInfo {
  brandName: string;
  tagline: string;
  logoUrl: string;
  legalCompanyName: string;
  factoryAddress: string;
  landmark: string;
  industrialArea: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  businessHours: string;
  deliveryCoverage: string;
  productionCapacity: string;
}

export interface ContactInfo {
  phone: string;
  phoneVerified: boolean;
  secondaryPhone: string;
  secondaryPhoneVerified: boolean;
  whatsappNumber: string;
  whatsappVerified: boolean;
  whatsappPrefillMessage: string;
  floatingWhatsappEnabled: boolean;
  email: string;
  enquiryWebhookUrl: string;
}

export interface EnquiryFormSettings {
  defaultBusinessType: string;
  requireEmail: boolean;
  requireVolume: boolean;
  confirmationNote: string;
}

export interface ChatbotSettings {
  enabled: boolean;
  assistantTitle: string;
  welcomeMessage: string;
  leadCaptureEnabled: boolean;
  supportedLanguages: ChatLanguageCode[];
  customFaqs: ChatbotCustomFaq[];
}

export interface ComplianceInfo {
  fssaiNumber: string;
  bisNumber: string;
  labReportReference: string;
  qualityNote: string;
}

export interface SiteContentCopy {
  heroHeadline: string;
  heroSubheadline: string;
  aboutIntroTitle: string;
  aboutIntroBody: string;
  aboutPhilosophy: string;
  aboutVision: string;
  aboutMission: string;
  qualitySummary: string;
  infrastructureSummary: string;
  whyChooseSummary: string;
  footerSummary: string;
}

export interface SeoSettings {
  googleSiteVerification: string;
  defaultOgImageUrl: string;
  enableOrganizationSchema: boolean;
  enableLocalBusinessSchema: boolean;
  enableProductSchema: boolean;
  enableFaqSchema: boolean;
}

export interface LanguageSettings {
  defaultLanguage: LanguageCode;
  enabledLanguages: LanguageCode[];
}

export interface HomepageSectionsVisibility {
  showProducts: boolean;
  showAbout: boolean;
  showQuality: boolean;
  showInfrastructure: boolean;
  showFactoryGallery: boolean;
  showLocationMap: boolean;
  showWhyChoose: boolean;
  showTestimonials: boolean;
  showBranches: boolean;
}

export interface SiteConfig {
  business: BusinessInfo;
  contact: ContactInfo;
  compliance: ComplianceInfo;
  enquirySettings: EnquiryFormSettings;
  chatbot: ChatbotSettings;
  copy: SiteContentCopy;
  seo: SeoSettings;
  languages: LanguageSettings;
  sections: HomepageSectionsVisibility;
  collections: {
    blueWhite: CollectionConfig;
    blackGold: CollectionConfig;
  };
  heroSlides: HeroSlide[];
  products: ProductItem[];
  factoryGallery: FactoryPhotoItem[];
  branches: BranchItem[];
  complianceDocs: ComplianceDocument[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  mediaLibrary: MediaAsset[];
}

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Follow-up'
  | 'Converted'
  | 'Closed';

export interface EnquiryFormValues {
  customerName: string;
  businessName: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  city: string;
  state: string;
  businessCategory: string;
  productRequirement: string;
  bottleSize: string;
  estimatedVolume: string;
  preferredPackaging: string;
  message: string;
}

export interface SavedEnquiry extends EnquiryFormValues {
  id: string;
  createdAt: string;
  source?: 'enquiry-form' | 'chatbot';
  deliveryChannel:
    | 'local-draft'
    | 'whatsapp-intent'
    | 'email-intent'
    | 'webhook-delivered';
  status: EnquiryStatus;
  notes: string;
}
