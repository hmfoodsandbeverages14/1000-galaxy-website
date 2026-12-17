import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_SITE_CONFIG,
  isConfiguredValue,
  isSafeHttpOrRelativeUrl,
  scrubStaleStockUrl,
} from '../config/siteConfig';
import { LANGUAGES, TRANSLATIONS, type UiDictionary } from '../i18n/translations';
import type {
  EnquiryStatus,
  LanguageCode,
  PageRoute,
  SavedEnquiry,
  SiteConfig,
} from '../types/site';

const CONFIG_STORAGE_KEY = 'galaxy_site_config_v5';
const LEGACY_CONFIG_KEYS = [
  'galaxy_site_config_v4',
  'galaxy_site_config_v3',
  'galaxy_site_config_v2',
  'galaxy_site_config_v1',
];
const ENQUIRIES_STORAGE_KEY = 'galaxy_local_enquiries_v2';
const LANG_STORAGE_KEY = 'galaxy_lang_v1';
const PASSCODE_STORAGE_KEY = 'galaxy_admin_passcode_hash_v1';

interface SiteContextValue {
  config: SiteConfig;
  updateConfig: (next: SiteConfig) => { saved: boolean; error?: string };
  resetConfig: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  dir: 'ltr' | 'rtl';
  t: UiDictionary;
  enquiries: SavedEnquiry[];
  addEnquiry: (entry: SavedEnquiry) => void;
  updateEnquiryMeta: (id: string, status: EnquiryStatus, notes: string) => void;
  deleteEnquiry: (id: string) => void;
  clearEnquiries: () => void;
  hasCustomPasscode: boolean;
  isAdminUnlocked: boolean;
  unlockAdmin: (passcode: string) => Promise<boolean>;
  setupAdminPasscode: (passcode: string) => Promise<void>;
  lockAdmin: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function cleanPlaceholder(val: unknown): string {
  if (typeof val !== 'string') return '';
  return isConfiguredValue(val) ? val : '';
}

function pickConfiguredOrDefault(candidate: unknown, fallback: string): string {
  const cleaned = cleanPlaceholder(candidate);
  return cleaned || fallback;
}

function loadStoredConfig(): SiteConfig {
  try {
    let raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) {
      for (const legacyKey of LEGACY_CONFIG_KEYS) {
        const legacy = localStorage.getItem(legacyKey);
        if (legacy) {
          raw = legacy;
          break;
        }
      }
    }
    if (!raw) return DEFAULT_SITE_CONFIG;

    const parsed = JSON.parse(raw) as Partial<SiteConfig>;

    const mergedBusiness = {
      ...DEFAULT_SITE_CONFIG.business,
      ...(parsed.business || {}),
    };
    mergedBusiness.legalCompanyName = cleanPlaceholder(mergedBusiness.legalCompanyName);
    mergedBusiness.factoryAddress = pickConfiguredOrDefault(
      parsed.business?.factoryAddress,
      DEFAULT_SITE_CONFIG.business.factoryAddress
    );
    mergedBusiness.landmark = pickConfiguredOrDefault(
      parsed.business?.landmark,
      DEFAULT_SITE_CONFIG.business.landmark
    );
    mergedBusiness.industrialArea = pickConfiguredOrDefault(
      parsed.business?.industrialArea,
      DEFAULT_SITE_CONFIG.business.industrialArea
    );
    mergedBusiness.city = pickConfiguredOrDefault(
      parsed.business?.city,
      DEFAULT_SITE_CONFIG.business.city
    );
    mergedBusiness.state = pickConfiguredOrDefault(
      parsed.business?.state,
      DEFAULT_SITE_CONFIG.business.state
    );
    mergedBusiness.postalCode = pickConfiguredOrDefault(
      parsed.business?.postalCode,
      DEFAULT_SITE_CONFIG.business.postalCode
    );
    mergedBusiness.country = pickConfiguredOrDefault(
      parsed.business?.country,
      DEFAULT_SITE_CONFIG.business.country
    );
    mergedBusiness.googleMapsUrl = pickConfiguredOrDefault(
      parsed.business?.googleMapsUrl,
      DEFAULT_SITE_CONFIG.business.googleMapsUrl
    );
    mergedBusiness.googleMapsEmbedUrl = pickConfiguredOrDefault(
      parsed.business?.googleMapsEmbedUrl,
      DEFAULT_SITE_CONFIG.business.googleMapsEmbedUrl
    );
    mergedBusiness.businessHours = cleanPlaceholder(mergedBusiness.businessHours);
    mergedBusiness.deliveryCoverage = pickConfiguredOrDefault(
      parsed.business?.deliveryCoverage,
      DEFAULT_SITE_CONFIG.business.deliveryCoverage
    );
    mergedBusiness.productionCapacity = cleanPlaceholder(mergedBusiness.productionCapacity);

    const mergedContact = {
      ...DEFAULT_SITE_CONFIG.contact,
      ...(parsed.contact || {}),
    };
    mergedContact.phone = pickConfiguredOrDefault(
      parsed.contact?.phone,
      DEFAULT_SITE_CONFIG.contact.phone
    );
    mergedContact.secondaryPhone = pickConfiguredOrDefault(
      parsed.contact?.secondaryPhone,
      DEFAULT_SITE_CONFIG.contact.secondaryPhone
    );
    mergedContact.whatsappNumber = pickConfiguredOrDefault(
      parsed.contact?.whatsappNumber,
      DEFAULT_SITE_CONFIG.contact.whatsappNumber
    );
    mergedContact.whatsappPrefillMessage = pickConfiguredOrDefault(
      parsed.contact?.whatsappPrefillMessage,
      DEFAULT_SITE_CONFIG.contact.whatsappPrefillMessage
    );
    mergedContact.phoneVerified =
      parsed.contact?.phoneVerified ?? DEFAULT_SITE_CONFIG.contact.phoneVerified;
    mergedContact.secondaryPhoneVerified =
      parsed.contact?.secondaryPhoneVerified ??
      DEFAULT_SITE_CONFIG.contact.secondaryPhoneVerified;
    mergedContact.whatsappVerified =
      parsed.contact?.whatsappVerified ??
      DEFAULT_SITE_CONFIG.contact.whatsappVerified;
    mergedContact.floatingWhatsappEnabled =
      parsed.contact?.floatingWhatsappEnabled ??
      DEFAULT_SITE_CONFIG.contact.floatingWhatsappEnabled;
    mergedContact.email = cleanPlaceholder(mergedContact.email);

    const mergedCompliance = {
      ...DEFAULT_SITE_CONFIG.compliance,
      ...(parsed.compliance || {}),
    };
    mergedCompliance.fssaiNumber = cleanPlaceholder(mergedCompliance.fssaiNumber);
    mergedCompliance.bisNumber = cleanPlaceholder(mergedCompliance.bisNumber);
    mergedCompliance.labReportReference = cleanPlaceholder(
      mergedCompliance.labReportReference
    );

    const mergedProducts =
      Array.isArray(parsed.products) && parsed.products.length > 0
        ? parsed.products.map((p) => ({
            ...p,
            category: p.category || p.series || 'Packaged Drinking Water',
            packSize: cleanPlaceholder(p.packSize),
            packagingType: cleanPlaceholder(p.packagingType),
            imageUrl: scrubStaleStockUrl(p.imageUrl),
            availability: p.availability || 'available-on-enquiry',
            active: p.active !== false,
          }))
        : DEFAULT_SITE_CONFIG.products;

    const mergedFaqs =
      Array.isArray(parsed.faqs) && parsed.faqs.length > 0
        ? parsed.faqs.map((f) => ({
            ...f,
            category: f.category || 'business',
          }))
        : DEFAULT_SITE_CONFIG.faqs;

    const migratedCustomFaqs = (
      Array.isArray(parsed.chatbot?.customFaqs) &&
      parsed.chatbot.customFaqs.length > 0
        ? parsed.chatbot.customFaqs
        : DEFAULT_SITE_CONFIG.chatbot.customFaqs
    ).map((faq) => {
      if (
        faq.id === 'cfaq-sizes' &&
        faq.answer.includes('confirmed directly upon enquiry')
      ) {
        return (
          DEFAULT_SITE_CONFIG.chatbot.customFaqs.find(
            (d) => d.id === 'cfaq-sizes'
          ) || faq
        );
      }
      return faq;
    });

    const mergedChatbot = {
      ...DEFAULT_SITE_CONFIG.chatbot,
      ...(parsed.chatbot || {}),
      supportedLanguages:
        Array.isArray(parsed.chatbot?.supportedLanguages) &&
        parsed.chatbot.supportedLanguages.length > 0
          ? parsed.chatbot.supportedLanguages
          : DEFAULT_SITE_CONFIG.chatbot.supportedLanguages,
      customFaqs: migratedCustomFaqs,
    };

    const legacyBluePhoto = scrubStaleStockUrl(
      mergedProducts.find((p) => p.visualStyle === 'blue-white' && p.imageUrl)?.imageUrl
    );
    const legacyGoldPhoto = scrubStaleStockUrl(
      mergedProducts.find((p) => p.visualStyle === 'black-gold' && p.imageUrl)?.imageUrl
    );

    const parsedCollections = parsed.collections;
    const rawBlueSizes = Array.isArray(parsedCollections?.blueWhite?.sizes)
      ? parsedCollections!.blueWhite!.sizes.filter(Boolean)
      : [];
    const blueCollection = {
      ...DEFAULT_SITE_CONFIG.collections.blueWhite,
      ...(parsedCollections?.blueWhite || {}),
      sizes:
        rawBlueSizes.length > 0
          ? rawBlueSizes
          : DEFAULT_SITE_CONFIG.collections.blueWhite.sizes,
      sizesVerified: true,
      primaryImageUrl:
        scrubStaleStockUrl(parsedCollections?.blueWhite?.primaryImageUrl) ||
        legacyBluePhoto,
      rangeImageUrl: scrubStaleStockUrl(parsedCollections?.blueWhite?.rangeImageUrl),
    };

    const rawBlackSizes = Array.isArray(parsedCollections?.blackGold?.sizes)
      ? parsedCollections!.blackGold!.sizes.filter(Boolean)
      : [];
    const blackSizesMigrated =
      rawBlackSizes.length > 0
        ? rawBlackSizes
        : DEFAULT_SITE_CONFIG.collections.blackGold.sizes;
    const stalePendingNote =
      typeof parsedCollections?.blackGold?.unverifiedSizeNote === 'string' &&
      parsedCollections.blackGold.unverifiedSizeNote.toLowerCase().includes('pending owner confirmation');

    const blackCollection = {
      ...DEFAULT_SITE_CONFIG.collections.blackGold,
      ...(parsedCollections?.blackGold || {}),
      sizes: blackSizesMigrated,
      sizesVerified:
        rawBlackSizes.length > 0
          ? parsedCollections?.blackGold?.sizesVerified ?? true
          : true,
      unverifiedSizeNote: stalePendingNote
        ? DEFAULT_SITE_CONFIG.collections.blackGold.unverifiedSizeNote
        : parsedCollections?.blackGold?.unverifiedSizeNote ||
          DEFAULT_SITE_CONFIG.collections.blackGold.unverifiedSizeNote,
      primaryImageUrl:
        scrubStaleStockUrl(parsedCollections?.blackGold?.primaryImageUrl) ||
        legacyGoldPhoto,
      rangeImageUrl: scrubStaleStockUrl(parsedCollections?.blackGold?.rangeImageUrl),
    };

    const rawSlides = Array.isArray(parsed.heroSlides) ? parsed.heroSlides : [];
    const isOldTwoSlideDefault =
      rawSlides.length === 2 &&
      rawSlides.some((s) => s.id === 'slide-signature-brand') &&
      rawSlides.some((s) => s.id === 'slide-kapnoor-plant');

    const resolvedSlides =
      rawSlides.length > 0 && !isOldTwoSlideDefault
        ? rawSlides.map((s) => ({
            ...s,
            desktopImageUrl: scrubStaleStockUrl(s.desktopImageUrl),
            mobileImageUrl: scrubStaleStockUrl(s.mobileImageUrl),
            posterImageUrl: scrubStaleStockUrl(s.posterImageUrl),
          }))
        : DEFAULT_SITE_CONFIG.heroSlides.map((s) => {
            const legacyMatch = rawSlides.find((old) => old.id === s.id);
            if (!legacyMatch) return s;
            return {
              ...s,
              desktopImageUrl: scrubStaleStockUrl(legacyMatch.desktopImageUrl),
              mobileImageUrl: scrubStaleStockUrl(legacyMatch.mobileImageUrl),
              posterImageUrl: scrubStaleStockUrl(legacyMatch.posterImageUrl),
            };
          });

    return {
      business: mergedBusiness,
      contact: mergedContact,
      compliance: mergedCompliance,
      enquirySettings: {
        ...DEFAULT_SITE_CONFIG.enquirySettings,
        ...(parsed.enquirySettings || {}),
      },
      chatbot: mergedChatbot,
      copy: { ...DEFAULT_SITE_CONFIG.copy, ...(parsed.copy || {}) },
      seo: { ...DEFAULT_SITE_CONFIG.seo, ...(parsed.seo || {}) },
      languages: {
        ...DEFAULT_SITE_CONFIG.languages,
        ...(parsed.languages || {}),
      },
      sections: {
        ...DEFAULT_SITE_CONFIG.sections,
        ...(parsed.sections || {}),
      },
      collections: {
        blueWhite: blueCollection,
        blackGold: blackCollection,
      },
      heroSlides: resolvedSlides,
      products: mergedProducts,
      factoryGallery: Array.isArray(parsed.factoryGallery)
        ? parsed.factoryGallery.filter(
            (g) => Boolean(scrubStaleStockUrl(g.webpUrl || g.imageUrl))
          )
        : DEFAULT_SITE_CONFIG.factoryGallery,
      branches:
        Array.isArray(parsed.branches) && parsed.branches.length > 0
          ? parsed.branches
          : DEFAULT_SITE_CONFIG.branches,
      complianceDocs: Array.isArray(parsed.complianceDocs)
        ? parsed.complianceDocs
        : [],
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : [],
      faqs: mergedFaqs,
      mediaLibrary: Array.isArray(parsed.mediaLibrary)
        ? parsed.mediaLibrary.filter((m) => Boolean(scrubStaleStockUrl(m.url)))
        : DEFAULT_SITE_CONFIG.mediaLibrary,
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

function loadStoredEnquiries(): SavedEnquiry[] {
  try {
    const raw =
      localStorage.getItem(ENQUIRIES_STORAGE_KEY) ||
      localStorage.getItem('galaxy_local_enquiries_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((e) => ({
      ...e,
      status: e.status || 'New',
      notes: e.notes || '',
      phone: e.phone || e.mobileNumber || '',
      whatsappNumber: e.whatsappNumber || '',
      bottleSize: e.bottleSize || '',
      productRequirement: e.productRequirement || e.requirement || '',
      businessCategory: e.businessCategory || '',
      email: e.email || '',
      state: e.state || '',
      estimatedVolume: e.estimatedVolume || '',
      preferredPackaging: e.preferredPackaging || '',
      source: e.source || 'enquiry-form',
    }));
  } catch {
    return [];
  }
}

function loadInitialLanguage(defaultLang: LanguageCode): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as LanguageCode | null;
    if (saved && LANGUAGES.some((l) => l.code === saved)) {
      return saved;
    }
  } catch {
    // Ignore
  }
  return defaultLang;
}

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(() => loadStoredConfig());
  const [language, setLanguageState] = useState<LanguageCode>(() =>
    loadInitialLanguage(DEFAULT_SITE_CONFIG.languages.defaultLanguage)
  );
  const [enquiries, setEnquiries] = useState<SavedEnquiry[]>(() =>
    loadStoredEnquiries()
  );
  const [hasCustomPasscode, setHasCustomPasscode] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(PASSCODE_STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(false);

  const langMeta =
    LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];
  const dir = langMeta.dir;
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const setLanguage = (nextLang: LanguageCode) => {
    setLanguageState(nextLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore
    }
  };

  const updateConfig = (next: SiteConfig): { saved: boolean; error?: string } => {
    setConfig(next);
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
      return { saved: true };
    } catch {
      return {
        saved: false,
        error:
          'Browser localStorage quota is full. Compress or remove older uploaded images, or export your JSON backup.',
      };
    }
  };

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(CONFIG_STORAGE_KEY);
      for (const k of LEGACY_CONFIG_KEYS) {
        localStorage.removeItem(k);
      }
    } catch {
      // Ignore
    }
  };

  const persistEnquiries = (list: SavedEnquiry[]) => {
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Ignore
    }
  };

  const addEnquiry = (entry: SavedEnquiry) => {
    setEnquiries((prev) => {
      const updated = [entry, ...prev].slice(0, 200);
      persistEnquiries(updated);
      return updated;
    });
  };

  const updateEnquiryMeta = (
    id: string,
    status: EnquiryStatus,
    notes: string
  ) => {
    setEnquiries((prev) => {
      const updated = prev.map((item) =>
        item.id === id ? { ...item, status, notes } : item
      );
      persistEnquiries(updated);
      return updated;
    });
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      persistEnquiries(updated);
      return updated;
    });
  };

  const clearEnquiries = () => {
    setEnquiries([]);
    try {
      localStorage.removeItem(ENQUIRIES_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const setupAdminPasscode = async (passcode: string) => {
    const hash = await sha256Hex(passcode);
    localStorage.setItem(PASSCODE_STORAGE_KEY, hash);
    setHasCustomPasscode(true);
    setIsAdminUnlocked(true);
  };

  const unlockAdmin = async (passcode: string): Promise<boolean> => {
    const storedHash = localStorage.getItem(PASSCODE_STORAGE_KEY);
    if (!storedHash) return false;
    const candidate = await sha256Hex(passcode);
    const ok = candidate === storedHash;
    if (ok) {
      setIsAdminUnlocked(true);
    }
    return ok;
  };

  const lockAdmin = () => {
    setIsAdminUnlocked(false);
  };

  // Sync Google Search Console meta tag & verified JSON-LD schemas
  useEffect(() => {
    const gscName = 'google-site-verification';
    let gscMeta = document.querySelector(
      `meta[name="${gscName}"]`
    ) as HTMLMetaElement | null;
    if (isConfiguredValue(config.seo.googleSiteVerification)) {
      if (!gscMeta) {
        gscMeta = document.createElement('meta');
        gscMeta.name = gscName;
        document.head.appendChild(gscMeta);
      }
      gscMeta.content = config.seo.googleSiteVerification.trim();
    } else if (gscMeta) {
      gscMeta.remove();
    }

    const scriptId = 'galaxy-jsonld-structured';
    let scriptEl = document.getElementById(
      scriptId
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const graph: Array<Record<string, unknown>> = [];

    if (config.seo.enableOrganizationSchema) {
      const org: Record<string, unknown> = {
        '@type': 'Organization',
        name: config.business.brandName,
        url: window.location.origin,
      };
      if (isConfiguredValue(config.business.legalCompanyName)) {
        org.legalName = config.business.legalCompanyName;
      }
      if (isSafeHttpOrRelativeUrl(config.business.logoUrl)) {
        org.logo = config.business.logoUrl;
      }
      if (isConfiguredValue(config.contact.phone)) {
        org.telephone = config.contact.phone;
      }
      if (isConfiguredValue(config.contact.email)) {
        org.email = config.contact.email;
      }
      graph.push(org);
    }

    const hasVerifiedLocation =
      isConfiguredValue(config.business.factoryAddress) &&
      isConfiguredValue(config.business.city);
    if (config.seo.enableLocalBusinessSchema && hasVerifiedLocation) {
      graph.push({
        '@type': 'LocalBusiness',
        name: `${config.business.brandName} Packaged Drinking Water`,
        legalName: isConfiguredValue(config.business.legalCompanyName)
          ? config.business.legalCompanyName
          : undefined,
        telephone: isConfiguredValue(config.contact.phone)
          ? config.contact.phone
          : undefined,
        email: isConfiguredValue(config.contact.email)
          ? config.contact.email
          : undefined,
        hasMap: isConfiguredValue(config.business.googleMapsUrl)
          ? config.business.googleMapsUrl
          : undefined,
        address: {
          '@type': 'PostalAddress',
          streetAddress: config.business.factoryAddress,
          addressLocality: config.business.city,
          addressRegion: isConfiguredValue(config.business.state)
            ? config.business.state
            : undefined,
          postalCode: isConfiguredValue(config.business.postalCode)
            ? config.business.postalCode
            : undefined,
          addressCountry: isConfiguredValue(config.business.country)
            ? config.business.country
            : undefined,
        },
      });
    }

    if (config.seo.enableFaqSchema && config.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [config]);

  const value = useMemo<SiteContextValue>(
    () => ({
      config,
      updateConfig,
      resetConfig,
      language,
      setLanguage,
      dir,
      t,
      enquiries,
      addEnquiry,
      updateEnquiryMeta,
      deleteEnquiry,
      clearEnquiries,
      hasCustomPasscode,
      isAdminUnlocked,
      unlockAdmin,
      setupAdminPasscode,
      lockAdmin,
    }),
    [config, language, dir, t, enquiries, hasCustomPasscode, isAdminUnlocked]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

export const DEFAULT_SEO_ROUTE_KEYS: PageRoute[] = [
  '/',
  '/about',
  '/products',
  '/quality',
  '/infrastructure',
  '/why-choose-us',
  '/branches',
  '/faq',
  '/contact',
  '/enquiry',
  '/privacy-policy',
  '/terms',
  '/admin',
];
