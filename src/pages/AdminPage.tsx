import React, { useMemo, useState } from 'react';
import {
  Lock,
  Unlock,
  Download,
  RotateCcw,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Search,
  Copy,
  Image as ImageIcon,
  Film,
  Camera,
  MessageSquare,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { GalaxyLogo } from '../components/GalaxyLogo';
import { useSite } from '../context/SiteContext';
import {
  DEFAULT_SITE_CONFIG,
  FACTORY_GALLERY_CATEGORIES,
  getBusinessCompleteness,
} from '../config/siteConfig';
import { LANGUAGES } from '../i18n/translations';
import { compressImageFile, formatBytes } from '../utils/mediaCompressor';
import type {
  BranchItem,
  ChatLanguageCode,
  ChatbotCustomFaq,
  CollectionKey,
  ComplianceDocument,
  EnquiryStatus,
  FactoryGalleryCategory,
  FactoryPhotoItem,
  FaqCategory,
  HeroSlide,
  LanguageCode,
  MediaAsset,
  PageRoute,
  ProductAvailability,
  SiteConfig,
  TestimonialItem,
} from '../types/site';

type AdminTab =
  | 'overview'
  | 'business'
  | 'gallery'
  | 'products'
  | 'assistant'
  | 'hero'
  | 'branches'
  | 'quality'
  | 'pages'
  | 'enquiries'
  | 'media'
  | 'seo';

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Follow-up',
  'Converted',
  'Closed',
];

const CHATBOT_LANG_OPTIONS: Array<{ code: ChatLanguageCode; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi (हिन्दी)' },
  { code: 'hinglish', label: 'Hinglish' },
  { code: 'kn', label: 'Kannada (ಕನ್ನಡ)' },
  { code: 'ur', label: 'Urdu (اردو - RTL)' },
  { code: 'te', label: 'Telugu (తెలుగు)' },
];

export function AdminPage() {
  const {
    config,
    updateConfig,
    resetConfig,
    enquiries,
    updateEnquiryMeta,
    deleteEnquiry,
    clearEnquiries,
    hasCustomPasscode,
    isAdminUnlocked,
    unlockAdmin,
    setupAdminPasscode,
    lockAdmin,
  } = useSite();

  const [pinInput, setPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [savedNotice, setSavedNotice] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<
    'All' | EnquiryStatus
  >('All');
  const [confirmDeleteMediaId, setConfirmDeleteMediaId] = useState<string | null>(
    null
  );
  const [galleryUploadCategory, setGalleryUploadCategory] =
    useState<FactoryGalleryCategory>('manufacturing-facility');
  const [galleryTitleInput, setGalleryTitleInput] = useState('');
  const [galleryCaptionInput, setGalleryCaptionInput] = useState('');
  const [newSizeInputs, setNewSizeInputs] = useState<Record<CollectionKey, string>>({
    blueWhite: '',
    blackGold: '',
  });

  const completeness = useMemo(() => getBusinessCompleteness(draft), [draft]);

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((e) => {
      const statusOk =
        enquiryStatusFilter === 'All' || e.status === enquiryStatusFilter;
      if (!statusOk) return false;
      if (!q) return true;
      return (
        e.customerName.toLowerCase().includes(q) ||
        e.phone.toLowerCase().includes(q) ||
        e.whatsappNumber.toLowerCase().includes(q) ||
        e.city.toLowerCase().includes(q) ||
        e.businessName.toLowerCase().includes(q) ||
        e.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, enquirySearch, enquiryStatusFilter]);

  const handleSetupPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (pinInput.trim().length < 4) {
      setAuthError('Choose a passcode of at least 4 characters.');
      return;
    }
    if (pinInput !== confirmPinInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    await setupAdminPasscode(pinInput.trim());
    setPinInput('');
    setConfirmPinInput('');
    setDraft(config);
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const ok = await unlockAdmin(pinInput.trim());
    if (!ok) {
      setAuthError('Incorrect passcode for this browser.');
      return;
    }
    setPinInput('');
    setDraft(config);
  };

  const handleSaveChanges = () => {
    setUploadError('');
    const result = updateConfig(draft);
    if (!result.saved) {
      setUploadError(
        result.error ||
          'Failed to persist changes to localStorage. Try removing unused media files.'
      );
      return;
    }
    setSavedNotice(
      'Saved to this browser preview. Changes are active across all website pages immediately.'
    );
    setTimeout(() => setSavedNotice(''), 4000);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '1000-galaxy-siteConfig.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<SiteConfig>;
      const merged: SiteConfig = {
        ...draft,
        ...parsed,
        business: { ...draft.business, ...(parsed.business || {}) },
        contact: { ...draft.contact, ...(parsed.contact || {}) },
        compliance: { ...draft.compliance, ...(parsed.compliance || {}) },
        enquirySettings: {
          ...draft.enquirySettings,
          ...(parsed.enquirySettings || {}),
        },
        chatbot: { ...draft.chatbot, ...(parsed.chatbot || {}) },
        copy: { ...draft.copy, ...(parsed.copy || {}) },
        seo: { ...draft.seo, ...(parsed.seo || {}) },
        languages: { ...draft.languages, ...(parsed.languages || {}) },
        sections: { ...draft.sections, ...(parsed.sections || {}) },
        collections: parsed.collections
          ? {
              blueWhite: {
                ...draft.collections.blueWhite,
                ...(parsed.collections.blueWhite || {}),
              },
              blackGold: {
                ...draft.collections.blackGold,
                ...(parsed.collections.blackGold || {}),
              },
            }
          : draft.collections,
      };
      setDraft(merged);
      updateConfig(merged);
      setSavedNotice('Imported configuration JSON.');
    } catch {
      setSavedNotice('Invalid JSON configuration file.');
    }
  };

  const handleExportEnquiriesCsv = () => {
    const headers = [
      'ID',
      'Date',
      'Source',
      'Status',
      'Name',
      'Business',
      'Mobile',
      'WhatsApp',
      'Email',
      'City',
      'State',
      'Business Type',
      'Product',
      'Bottle Size',
      'Volume',
      'Message',
      'Notes',
    ];
    const escape = (val: string) =>
      `"${String(val || '').replace(/"/g, '""')}"`;
    const rows = filteredEnquiries.map((e) =>
      [
        e.id,
        e.createdAt,
        e.source || 'enquiry-form',
        e.status,
        e.customerName,
        e.businessName,
        e.phone,
        e.whatsappNumber,
        e.email,
        e.city,
        e.state,
        e.businessCategory,
        e.productRequirement,
        e.bottleSize,
        e.estimatedVolume,
        e.message,
        e.notes,
      ]
        .map(escape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '1000-galaxy-enquiries.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFactoryGalleryUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    try {
      const result = await compressImageFile(file, 1440, 0.85);
      const catMeta = FACTORY_GALLERY_CATEGORIES.find(
        (c) => c.id === galleryUploadCategory
      );
      const defaultTitle =
        galleryTitleInput.trim() ||
        file.name.replace(/\.[^.]+$/, '') ||
        catMeta?.label ||
        'Facility Photo';
      const item: FactoryPhotoItem = {
        id: `fphoto-${Date.now()}`,
        category: galleryUploadCategory,
        title: defaultTitle,
        caption: galleryCaptionInput.trim(),
        imageUrl: result.dataUrl,
        webpUrl: result.format === 'image/webp' ? result.dataUrl : undefined,
        altText: `${defaultTitle} — 1000 GALAXY Kapnoor Plant`,
        isOriginal: true,
        addedAt: new Date().toISOString(),
      };
      setDraft((prev) => ({
        ...prev,
        factoryGallery: [item, ...prev.factoryGallery],
      }));
      setGalleryTitleInput('');
      setGalleryCaptionInput('');
      setSavedNotice(
        `Uploaded "${defaultTitle}" (${result.format}, ${formatBytes(result.sizeBytes)}). Click Save Changes to publish.`
      );
    } catch {
      setUploadError('Unable to process the selected factory photograph.');
    }
  };

  const handleMediaUpload = async (
    file: File | undefined,
    replaceId?: string
  ) => {
    if (!file) return;
    setUploadError('');
    if (file.type.startsWith('image/')) {
      try {
        const result = await compressImageFile(file);
        const asset: MediaAsset = {
          id: replaceId || `media-${Date.now()}`,
          name: file.name,
          kind: 'image',
          format: result.format,
          sizeBytes: result.sizeBytes,
          originalSizeBytes: result.originalSizeBytes,
          compressionStatus: result.compressed ? 'optimized' : 'original',
          url: result.dataUrl,
          altText: file.name.replace(/\.[^.]+$/, ''),
          addedAt: new Date().toISOString(),
        };
        setDraft((prev) => ({
          ...prev,
          mediaLibrary: replaceId
            ? prev.mediaLibrary.map((m) => (m.id === replaceId ? asset : m))
            : [asset, ...prev.mediaLibrary],
        }));
        setSavedNotice(
          `Uploaded "${file.name}" (${result.format}, ${formatBytes(result.sizeBytes)}). Click Save Changes to persist.`
        );
      } catch {
        setUploadError('Failed to compress or process the selected image file.');
      }
      return;
    }

    if (file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      const asset: MediaAsset = {
        id: replaceId || `media-${Date.now()}`,
        name: file.name,
        kind: 'video',
        format: file.type,
        sizeBytes: file.size,
        compressionStatus: 'original',
        url,
        altText: file.name,
        addedAt: new Date().toISOString(),
      };
      setDraft((prev) => ({
        ...prev,
        mediaLibrary: replaceId
          ? prev.mediaLibrary.map((m) => (m.id === replaceId ? asset : m))
          : [asset, ...prev.mediaLibrary],
      }));
      setSavedNotice(`Attached video "${file.name}" for this browser session.`);
      return;
    }

    setUploadError('Unsupported media format. Please choose an image or MP4/WebM video.');
  };

  const handleBrandLogoUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, SVG, JPG, or WebP) for the brand logo.');
      return;
    }
    try {
      const result = await compressImageFile(file, 512, 0.9);
      setDraft((prev) => ({
        ...prev,
        business: { ...prev.business, logoUrl: result.dataUrl },
      }));
      setSavedNotice(
        `Brand logo processed (${result.format}, ${formatBytes(result.sizeBytes)}). Click Save Changes to publish across Header & Footer.`
      );
    } catch {
      setUploadError('Unable to process the selected brand logo image.');
    }
  };

  const handleCollectionPhotoUpload = async (
    collectionKey: CollectionKey,
    field: 'primaryImageUrl' | 'rangeImageUrl',
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid collection photograph (JPG, PNG, or WebP).');
      return;
    }
    try {
      const result = await compressImageFile(file, 1200, 0.86);
      setDraft((prev) => ({
        ...prev,
        collections: {
          ...prev.collections,
          [collectionKey]: {
            ...prev.collections[collectionKey],
            [field]: result.dataUrl,
          },
        },
      }));
      setSavedNotice(
        `Collection photograph converted (${result.format}, ${formatBytes(result.sizeBytes)}). Click Save Changes to publish.`
      );
    } catch {
      setUploadError('Unable to process the selected collection photograph.');
    }
  };

  const moveHeroSlide = (slideId: string, direction: -1 | 1) => {
    setDraft((prev) => {
      const sorted = [...prev.heroSlides].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((s) => s.id === slideId);
      const targetIdx = idx + direction;
      if (idx === -1 || targetIdx < 0 || targetIdx >= sorted.length) {
        return prev;
      }
      const next = [...sorted];
      const temp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = temp;
      const renumbered = next.map((s, i) => ({ ...s, order: i + 1 }));
      return { ...prev, heroSlides: renumbered };
    });
  };

  const handleSlideImageUpload = async (
    slideId: string,
    field: 'desktopImageUrl' | 'mobileImageUrl',
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadError('');
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid slide image (JPG, PNG, or WebP).');
      return;
    }
    try {
      const maxWidth = field === 'mobileImageUrl' ? 768 : 1440;
      const result = await compressImageFile(file, maxWidth, 0.84);
      setDraft((prev) => ({
        ...prev,
        heroSlides: prev.heroSlides.map((s) =>
          s.id === slideId ? { ...s, [field]: result.dataUrl } : s
        ),
      }));
      setSavedNotice(
        `Slide image compressed (${result.format}, ${formatBytes(result.sizeBytes)}). Click Save Changes to publish.`
      );
    } catch {
      setUploadError('Unable to process the selected hero slide image.');
    }
  };

  if (!isAdminUnlocked) {
    return (
      <div className="bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-md px-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#081529] text-white flex items-center justify-center">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 className="font-display text-xl font-bold text-[#081529]">
                {hasCustomPasscode
                  ? 'Unlock Admin Console'
                  : 'Create Local Browser Passcode'}
              </h1>
              <p className="text-xs text-slate-600 leading-relaxed">
                {hasCustomPasscode
                  ? 'Enter the passcode set in this browser to edit local website configuration drafts.'
                  : 'Set a local passcode for this browser. Notice: this ₹0 static website does not include a server-side auth database; production multi-user login requires connecting an external authentication backend.'}
              </p>
            </div>

            <form
              onSubmit={hasCustomPasscode ? handleUnlock : handleSetupPin}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block text-xs font-semibold text-[#081529] mb-1.5"
                >
                  Passcode
                </label>
                <input
                  id="admin-pin"
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Minimum 4 characters"
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>

              {!hasCustomPasscode && (
                <div>
                  <label
                    htmlFor="admin-pin-confirm"
                    className="block text-xs font-semibold text-[#081529] mb-1.5"
                  >
                    Confirm Passcode
                  </label>
                  <input
                    id="admin-pin-confirm"
                    type="password"
                    value={confirmPinInput}
                    onChange={(e) => setConfirmPinInput(e.target.value)}
                    placeholder="Re-enter passcode"
                    className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>
              )}

              {authError && (
                <p className="text-xs text-red-600 font-medium">{authError}</p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-sm font-semibold hover:bg-[#0F2342] transition-colors cursor-pointer"
              >
                <Unlock className="w-4 h-4" aria-hidden="true" />
                <span>
                  {hasCustomPasscode ? 'Unlock Console' : 'Set Passcode & Open'}
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Console Header */}
        <div className="bg-[#081529] text-white rounded-2xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#DBB76C]">
              1000 GALAXY Content &amp; Business Console (Static Client-Side Mode)
            </p>
            <h1 className="font-display text-2xl font-bold">
              Website Administration Dashboard
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Manage factory address, Google Maps URLs, official phone numbers,
              WhatsApp settings, original facility photo galleries, products,
              enquiry settings, Virtual Assistant FAQs, and CRM leads.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#C89D4A] text-[#081529] text-xs font-bold hover:bg-[#DBB76C] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-600 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer">
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Import JSON</span>
              <input
                type="file"
                accept="application/json"
                onChange={(e) => handleImportJson(e.target.files?.[0])}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={lockAdmin}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-600 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl">
          {(
            [
              ['overview', `Checklist (${completeness.completedCount}/${completeness.totalCount})`],
              ['business', 'Business, Phone & WhatsApp'],
              ['gallery', `Factory Photos (${draft.factoryGallery.length})`],
              ['products', 'Collections (2)'],
              ['assistant', 'Enquiry & Chatbot'],
              ['enquiries', `CRM Leads (${enquiries.length})`],
              ['pages', 'Sections & Website FAQs'],
              ['quality', 'Quality & Testimonials'],
              ['branches', `Branches (${draft.branches.length})`],
              ['hero', `Hero Slides (${draft.heroSlides.length})`],
              ['media', `Media Library (${draft.mediaLibrary.length})`],
              ['seo', 'SEO & Languages'],
            ] as const
          ).map(([id, label]) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#081529] text-white'
                    : 'text-slate-600 hover:text-[#081529] hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* 1. COMPLETENESS CHECKLIST */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#081529]">
                    Pre-Publication Business Information Completeness Checklist
                  </h2>
                  <p className="text-sm text-slate-600">
                    Review verified plant contact numbers, WhatsApp verification,
                    original factory photos, and regulatory compliance entries.
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-[#0284C7] shrink-0">
                  {completeness.completedCount} / {completeness.totalCount} Complete
                </span>
              </div>

              {completeness.completedCount < completeness.totalCount && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <p>
                    <strong>Configuration Status:</strong> Kapnoor Industrial Area
                    address and numbers 9036660910 / 9620053007 are saved. Remaining
                    items such as owner WhatsApp verification, original Kalaburagi
                    plant photography, and FSSAI/BIS license numbers can be completed
                    below.
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {completeness.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setActiveTab(
                        item.section === 'contact'
                          ? 'business'
                          : (item.section as AdminTab)
                      )
                    }
                    className={`p-4 rounded-xl border text-start flex items-start gap-3 cursor-pointer transition-colors ${
                      item.complete
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-[#F8FAFC] border-slate-200 hover:border-[#0284C7]'
                    }`}
                  >
                    {item.complete ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="text-xs font-bold text-[#081529]">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {item.complete ? 'Configured' : 'Needs verified entry'}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. BUSINESS, ADDRESS, MAPS, PHONE & WHATSAPP SETTINGS */}
          {activeTab === 'business' && (
            <div className="space-y-8">
              {/* Brand Emblem & Custom Logo Manager */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-2xs">
                    <GalaxyLogo
                      variant="header"
                      logoUrl={draft.business.logoUrl}
                      brandName={draft.business.brandName}
                    />
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-[#081529]">
                      {draft.business.logoUrl
                        ? 'Custom Brand Logo Active'
                        : 'Architectural Vector Crest Active (1000 GALAXY Seal)'}
                    </p>
                    <p className="text-slate-600">
                      Upload a custom PNG/SVG/WebP logo or keep the built-in hydro-crest identity.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#DBB76C]" aria-hidden="true" />
                    <span>Upload Brand Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        handleBrandLogoUpload(e.target.files?.[0]);
                        e.currentTarget.value = '';
                      }}
                      className="hidden"
                    />
                  </label>
                  {draft.business.logoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          business: { ...prev.business, logoUrl: '' },
                        }))
                      }
                      className="px-3 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Reset to Vector Crest
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Plant Location, Google Maps &amp; Brand Identity
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(
                    [
                      ['brandName', 'Brand Name', draft.business.brandName],
                      ['tagline', 'Tagline', draft.business.tagline],
                      ['logoUrl', 'Brand Logo URL (optional)', draft.business.logoUrl],
                      ['legalCompanyName', 'Legal Business Name', draft.business.legalCompanyName],
                      ['landmark', 'Landmark', draft.business.landmark],
                      ['industrialArea', 'Industrial Area', draft.business.industrialArea],
                      ['factoryAddress', 'Full Street Address', draft.business.factoryAddress],
                      ['city', 'City', draft.business.city],
                      ['state', 'State', draft.business.state],
                      ['postalCode', 'PIN / Postal Code', draft.business.postalCode],
                      ['country', 'Country', draft.business.country],
                      ['googleMapsUrl', 'Google Maps Search / Share URL', draft.business.googleMapsUrl],
                      ['googleMapsEmbedUrl', 'Free Google Maps Embed URL', draft.business.googleMapsEmbedUrl],
                      ['businessHours', 'Business Hours (only if verified)', draft.business.businessHours],
                      ['deliveryCoverage', 'Delivery Coverage', draft.business.deliveryCoverage],
                      ['productionCapacity', 'Production Capacity', draft.business.productionCapacity],
                    ] as const
                  ).map(([key, label, value]) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold text-[#081529] mb-1">
                        {label}
                      </label>
                      <input
                        type="text"
                        value={value}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            business: { ...prev.business, [key]: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h3 className="font-display text-base font-bold text-[#081529]">
                  Official Contact Numbers &amp; WhatsApp Desk
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5">
                    <label className="block text-xs font-semibold text-[#081529]">
                      Primary Official Phone Number
                    </label>
                    <input
                      type="text"
                      value={draft.contact.phone}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, phone: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[40px] text-sm rounded-lg border border-slate-300 bg-white"
                    />
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={draft.contact.phoneVerified}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              phoneVerified: e.target.checked,
                            },
                          }))
                        }
                      />
                      <span>Verified Official Desk Number</span>
                    </label>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5">
                    <label className="block text-xs font-semibold text-[#081529]">
                      Secondary Phone Number
                    </label>
                    <input
                      type="text"
                      value={draft.contact.secondaryPhone}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            secondaryPhone: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[40px] text-sm rounded-lg border border-slate-300 bg-white"
                    />
                    <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={draft.contact.secondaryPhoneVerified}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              secondaryPhoneVerified: e.target.checked,
                            },
                          }))
                        }
                      />
                      <span>Verified Official Secondary Number</span>
                    </label>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5">
                    <label className="block text-xs font-semibold text-[#081529]">
                      Primary WhatsApp Number (international digits, e.g. 919036660910)
                    </label>
                    <input
                      type="text"
                      value={draft.contact.whatsappNumber}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            whatsappNumber: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[40px] text-sm rounded-lg border border-slate-300 bg-white"
                    />
                    <div className="flex flex-wrap gap-4 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={draft.contact.whatsappVerified}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              contact: {
                                ...prev.contact,
                                whatsappVerified: e.target.checked,
                              },
                            }))
                          }
                        />
                        <span>WhatsApp Active Status Confirmed by Owner</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={draft.contact.floatingWhatsappEnabled}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              contact: {
                                ...prev.contact,
                                floatingWhatsappEnabled: e.target.checked,
                              },
                            }))
                          }
                        />
                        <span>Enable Floating WhatsApp Button</span>
                      </label>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5">
                    <label className="block text-xs font-semibold text-[#081529]">
                      WhatsApp Pre-filled Welcome Message
                    </label>
                    <textarea
                      rows={2}
                      value={draft.contact.whatsappPrefillMessage}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            whatsappPrefillMessage: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Official Email Address
                    </label>
                    <input
                      type="email"
                      value={draft.contact.email}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, email: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Free Enquiry Webhook URL (optional)
                    </label>
                    <input
                      type="url"
                      value={draft.contact.enquiryWebhookUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          contact: {
                            ...prev.contact,
                            enquiryWebhookUrl: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. ORIGINAL FACTORY & FACILITY PHOTO GALLERY (6 SECTIONS) */}
          {activeTab === 'gallery' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Original Factory &amp; Facility Photo Gallery (6 Sections)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Upload authentic Kapnoor Industrial Area photos directly into each
                  dedicated gallery section. Uploaded images are automatically
                  converted to compressed WebP (max 1440px).
                </p>
              </div>

              {/* Upload Panel */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Target Facility Section
                    </label>
                    <select
                      value={galleryUploadCategory}
                      onChange={(e) =>
                        setGalleryUploadCategory(
                          e.target.value as FactoryGalleryCategory
                        )
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-xs rounded-lg border border-slate-300 bg-white"
                    >
                      {FACTORY_GALLERY_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Photo Title (optional)
                    </label>
                    <input
                      type="text"
                      value={galleryTitleInput}
                      onChange={(e) => setGalleryTitleInput(e.target.value)}
                      placeholder="e.g. RO Membrane Skid — Kapnoor"
                      className="w-full px-3 py-2 min-h-[42px] text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Caption (optional)
                    </label>
                    <input
                      type="text"
                      value={galleryCaptionInput}
                      onChange={(e) => setGalleryCaptionInput(e.target.value)}
                      placeholder="Brief authentic description"
                      className="w-full px-3 py-2 min-h-[42px] text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] cursor-pointer">
                  <Camera className="w-4 h-4 text-[#DBB76C]" aria-hidden="true" />
                  <span>Upload Original Photograph (Auto WebP)</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleFactoryGalleryUpload(e.target.files?.[0])
                    }
                    className="hidden"
                  />
                </label>
              </div>

              {/* Uploaded Photos List */}
              {draft.factoryGallery.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  No original plant photographs uploaded yet. Use the upload form
                  above to add authentic photos to the 6 facility sections.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {draft.factoryGallery.map((photo) => {
                    const cat = FACTORY_GALLERY_CATEGORIES.find(
                      (c) => c.id === photo.category
                    );
                    return (
                      <div
                        key={photo.id}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                          <img
                            src={photo.webpUrl || photo.imageUrl}
                            alt={photo.altText || photo.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3.5 space-y-2 text-xs flex-1 flex flex-col justify-between">
                          <div>
                            <p className="font-mono text-[10px] font-semibold text-[#0284C7] uppercase">
                              {cat?.label}
                            </p>
                            <p className="font-bold text-[#081529] mt-0.5">
                              {photo.title}
                            </p>
                            {photo.caption && (
                              <p className="text-slate-600 mt-0.5">
                                {photo.caption}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                factoryGallery: prev.factoryGallery.filter(
                                  (x) => x.id !== photo.id
                                ),
                              }))
                            }
                            className="inline-flex items-center gap-1 text-red-600 font-semibold cursor-pointer self-start pt-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove Photo</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 4. TWO MAIN PRODUCT COLLECTIONS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Main Product Collections (Blue &amp; White · Black Collection)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Manage your two core 1000 GALAXY collections, verified bottle sizes,
                  and authentic product photography (auto-optimized to WebP, displayed
                  full-frame without cropping bottle labels).
                </p>
              </div>

              <div className="space-y-6">
                {(['blueWhite', 'blackGold'] as const).map((colKey) => {
                  const col = draft.collections[colKey];
                  const isBlack = colKey === 'blackGold';
                  const updateCol = (
                    patch: Partial<SiteConfig['collections']['blueWhite']>
                  ) =>
                    setDraft((prev) => ({
                      ...prev,
                      collections: {
                        ...prev.collections,
                        [colKey]: { ...prev.collections[colKey], ...patch },
                      },
                    }));

                  return (
                    <div
                      key={colKey}
                      className={`p-5 sm:p-6 rounded-2xl border space-y-5 ${
                        isBlack
                          ? 'border-slate-300 bg-slate-50/80'
                          : 'border-sky-200/80 bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-3 h-3 rounded-full ${
                              isBlack ? 'bg-[#081529] ring-2 ring-[#C89D4A]' : 'bg-[#0284C7]'
                            }`}
                          />
                          <h3 className="font-display text-base font-bold text-[#081529]">
                            {isBlack
                              ? 'Collection 2: Black Collection (Black & Gold)'
                              : 'Collection 1: Blue & White Collection'}
                          </h3>
                        </div>
                        <select
                          value={col.availability}
                          onChange={(e) =>
                            updateCol({
                              availability: e.target.value as ProductAvailability,
                            })
                          }
                          aria-label={`${col.name} availability`}
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#081529]"
                        >
                          <option value="available-on-enquiry">Available on Enquiry</option>
                          <option value="in-stock">In Stock</option>
                          <option value="seasonal">Seasonal / Made to Order</option>
                          <option value="out-of-stock">Out of Stock</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Collection Name
                          </label>
                          <input
                            type="text"
                            value={col.name}
                            onChange={(e) => updateCol({ name: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Collection Tagline
                          </label>
                          <input
                            type="text"
                            value={col.tagline}
                            onChange={(e) => updateCol({ tagline: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Intended Use
                          </label>
                          <input
                            type="text"
                            value={col.intendedUse}
                            onChange={(e) => updateCol({ intendedUse: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                            Packaging Note
                          </label>
                          <input
                            type="text"
                            value={col.packagingNote}
                            onChange={(e) => updateCol({ packagingNote: e.target.value })}
                            className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Collection Description
                        </label>
                        <textarea
                          rows={2}
                          value={col.description}
                          onChange={(e) => updateCol({ description: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                        />
                      </div>

                      {/* Verified Bottle Sizes Manager */}
                      <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold text-[#081529]">
                              Available Bottle Sizes
                            </p>
                            <p className="text-[11px] text-slate-500">
                              Only verified sizes are shown as selectable buttons to customers.
                            </p>
                          </div>
                          <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#081529]">
                            <input
                              type="checkbox"
                              checked={col.sizesVerified}
                              onChange={(e) =>
                                updateCol({ sizesVerified: e.target.checked })
                              }
                            />
                            <span>Sizes Verified by Owner</span>
                          </label>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {col.sizes.map((size) => (
                            <span
                              key={size}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-300 text-xs font-mono font-semibold text-[#081529]"
                            >
                              <span>{size}</span>
                              <button
                                type="button"
                                aria-label={`Remove size ${size}`}
                                onClick={() =>
                                  updateCol({
                                    sizes: col.sizes.filter((s) => s !== size),
                                  })
                                }
                                className="text-red-600 hover:text-red-700 font-bold cursor-pointer"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                          {col.sizes.length === 0 && (
                            <span className="text-xs text-amber-700">
                              No confirmed sizes listed yet.
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={newSizeInputs[colKey]}
                            onChange={(e) =>
                              setNewSizeInputs((prev) => ({
                                ...prev,
                                [colKey]: e.target.value,
                              }))
                            }
                            placeholder="Add confirmed size (e.g. 250 ml, 500 ml, 1000 ml)"
                            className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const val = newSizeInputs[colKey].trim();
                              if (!val || col.sizes.includes(val)) return;
                              updateCol({ sizes: [...col.sizes, val] });
                              setNewSizeInputs((prev) => ({
                                ...prev,
                                [colKey]: '',
                              }));
                            }}
                            className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Size</span>
                          </button>
                        </div>

                        {!col.sizesVerified && (
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                              Public Notice When Sizes Are Unconfirmed
                            </label>
                            <input
                              type="text"
                              value={col.unverifiedSizeNote}
                              onChange={(e) =>
                                updateCol({ unverifiedSizeNote: e.target.value })
                              }
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                            />
                          </div>
                        )}
                      </div>

                      {/* Primary + Range Collection Photographs */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {(
                          [
                            {
                              field: 'primaryImageUrl',
                              label: 'Primary Collection Photo',
                              value: col.primaryImageUrl || '',
                            },
                            {
                              field: 'rangeImageUrl',
                              label: 'Multi-Size Range Photo (Optional)',
                              value: col.rangeImageUrl || '',
                            },
                          ] as const
                        ).map((slot) => (
                          <div
                            key={slot.field}
                            className="p-4 rounded-xl border border-slate-200 bg-white space-y-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-[#081529]">
                                {slot.label}
                              </p>
                              {slot.value && (
                                <button
                                  type="button"
                                  onClick={() => updateCol({ [slot.field]: '' })}
                                  className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                                >
                                  Remove Photo
                                </button>
                              )}
                            </div>

                            <div className="flex items-center gap-3">
                              {slot.value ? (
                                <img
                                  src={slot.value}
                                  alt={`${col.name} preview`}
                                  className="w-20 h-16 rounded-lg object-contain border border-slate-200 bg-slate-50 p-1 shrink-0"
                                />
                              ) : (
                                <div className="w-20 h-16 rounded-lg border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-[10px] text-slate-400 shrink-0 text-center px-1">
                                  No photo
                                </div>
                              )}
                              <div className="flex-1 space-y-2 min-w-0">
                                <input
                                  type="text"
                                  value={slot.value}
                                  onChange={(e) =>
                                    updateCol({ [slot.field]: e.target.value })
                                  }
                                  placeholder="Image URL or upload file"
                                  className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300"
                                />
                                <div className="flex flex-wrap items-center gap-2">
                                  <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#081529] text-white text-[11px] font-semibold cursor-pointer hover:bg-[#0F2342]">
                                    <Upload className="w-3 h-3 text-[#DBB76C]" />
                                    <span>Upload Photo</span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) => {
                                        handleCollectionPhotoUpload(
                                          colKey,
                                          slot.field,
                                          e.target.files?.[0]
                                        );
                                        e.currentTarget.value = '';
                                      }}
                                      className="hidden"
                                    />
                                  </label>

                                  {draft.mediaLibrary.some((m) => m.kind === 'image') && (
                                    <select
                                      aria-label={`Assign media library image to ${slot.label}`}
                                      value=""
                                      onChange={(e) => {
                                        if (!e.target.value) return;
                                        updateCol({ [slot.field]: e.target.value });
                                      }}
                                      className="px-2 py-1.5 text-[11px] rounded-lg border border-slate-300 bg-white text-[#081529]"
                                    >
                                      <option value="">Media Library…</option>
                                      {draft.mediaLibrary
                                        .filter((m) => m.kind === 'image')
                                        .map((m) => (
                                          <option key={m.id} value={m.url}>
                                            {m.name}
                                          </option>
                                        ))}
                                    </select>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. ENQUIRY FORM & RULE-BASED CHATBOT SETTINGS */}
          {activeTab === 'assistant' && (
            <div className="space-y-8">
              {/* Enquiry Form Controls */}
              <div className="space-y-4">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Business Enquiry Form Settings
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Default Business Type Selection
                    </label>
                    <select
                      value={draft.enquirySettings.defaultBusinessType}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          enquirySettings: {
                            ...prev.enquirySettings,
                            defaultBusinessType: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300 bg-white"
                    >
                      {[
                        'Distributor',
                        'Wholesaler',
                        'Retailer',
                        'Hotel / Restaurant',
                        'Corporate',
                        'Event / Catering',
                        'Other',
                      ].map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Post-Submission Confirmation Message
                    </label>
                    <input
                      type="text"
                      value={draft.enquirySettings.confirmationNote}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          enquirySettings: {
                            ...prev.enquirySettings,
                            confirmationNote: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs">
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]">
                    <input
                      type="checkbox"
                      checked={draft.enquirySettings.requireEmail}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          enquirySettings: {
                            ...prev.enquirySettings,
                            requireEmail: e.target.checked,
                          },
                        }))
                      }
                    />
                    <span className="font-medium text-[#081529]">
                      Require Email Address on Form
                    </span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]">
                    <input
                      type="checkbox"
                      checked={draft.enquirySettings.requireVolume}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          enquirySettings: {
                            ...prev.enquirySettings,
                            requireVolume: e.target.checked,
                          },
                        }))
                      }
                    />
                    <span className="font-medium text-[#081529]">
                      Require Required Quantity / Volume Field
                    </span>
                  </label>
                </div>
              </div>

              {/* Virtual Business Assistant Settings */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#0284C7]" />
                  <h2 className="font-display text-lg font-bold text-[#081529]">
                    Virtual Business Assistant (Rule-Based Chatbot) Settings
                  </h2>
                </div>

                <div className="flex flex-wrap gap-4 text-xs">
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]">
                    <input
                      type="checkbox"
                      checked={draft.chatbot.enabled}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          chatbot: { ...prev.chatbot, enabled: e.target.checked },
                        }))
                      }
                    />
                    <span className="font-medium text-[#081529]">
                      Enable Floating Business Assistant Widget
                    </span>
                  </label>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]">
                    <input
                      type="checkbox"
                      checked={draft.chatbot.leadCaptureEnabled}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          chatbot: {
                            ...prev.chatbot,
                            leadCaptureEnabled: e.target.checked,
                          },
                        }))
                      }
                    />
                    <span className="font-medium text-[#081529]">
                      Enable 5-Step Guided Lead Capture in Chat
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Assistant Title
                    </label>
                    <input
                      type="text"
                      value={draft.chatbot.assistantTitle}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          chatbot: {
                            ...prev.chatbot,
                            assistantTitle: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Welcome Message
                    </label>
                    <input
                      type="text"
                      value={draft.chatbot.welcomeMessage}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          chatbot: {
                            ...prev.chatbot,
                            welcomeMessage: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#081529] mb-2">
                    Enabled Assistant Languages
                  </p>
                  <div className="flex flex-wrap gap-2.5 text-xs">
                    {CHATBOT_LANG_OPTIONS.map((opt) => {
                      const active = draft.chatbot.supportedLanguages.includes(
                        opt.code
                      );
                      return (
                        <label
                          key={opt.code}
                          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]"
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            disabled={opt.code === 'en'}
                            onChange={(e) => {
                              const next = e.target.checked
                                ? [...draft.chatbot.supportedLanguages, opt.code]
                                : draft.chatbot.supportedLanguages.filter(
                                    (c) => c !== opt.code
                                  );
                              setDraft((prev) => ({
                                ...prev,
                                chatbot: {
                                  ...prev.chatbot,
                                  supportedLanguages: next,
                                },
                              }));
                            }}
                          />
                          <span className="font-medium text-[#081529]">
                            {opt.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Chatbot Custom FAQ Keyword Rules */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#081529]">
                      Chatbot Custom FAQ Rules ({draft.chatbot.customFaqs.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      Comma/space-separated keywords trigger instant verified
                      responses inside the assistant.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextFaq: ChatbotCustomFaq = {
                        id: `cfaq-${Date.now()}`,
                        keywords: 'dealership, distributor, franchise',
                        question: 'How do I apply for distributorship?',
                        answer:
                          'Share your city, current retail network, and monthly volume via our Business Enquiry form or call 9036660910 / 9620053007.',
                      };
                      setDraft((prev) => ({
                        ...prev,
                        chatbot: {
                          ...prev.chatbot,
                          customFaqs: [...prev.chatbot.customFaqs, nextFaq],
                        },
                      }));
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Chatbot Rule</span>
                  </button>
                </div>

                {draft.chatbot.customFaqs.map((rule) => (
                  <div
                    key={rule.id}
                    className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="text"
                        value={rule.keywords}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            chatbot: {
                              ...prev.chatbot,
                              customFaqs: prev.chatbot.customFaqs.map((r) =>
                                r.id === rule.id
                                  ? { ...r, keywords: e.target.value }
                                  : r
                              ),
                            },
                          }))
                        }
                        placeholder="Trigger keywords (space/comma separated)"
                        className="sm:w-1/3 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="text"
                        value={rule.question}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            chatbot: {
                              ...prev.chatbot,
                              customFaqs: prev.chatbot.customFaqs.map((r) =>
                                r.id === rule.id
                                  ? { ...r, question: e.target.value }
                                  : r
                              ),
                            },
                          }))
                        }
                        placeholder="Topic Question"
                        className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            chatbot: {
                              ...prev.chatbot,
                              customFaqs: prev.chatbot.customFaqs.filter(
                                (r) => r.id !== rule.id
                              ),
                            },
                          }))
                        }
                        className="text-xs font-semibold text-red-600 cursor-pointer shrink-0"
                      >
                        Delete
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={rule.answer}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          chatbot: {
                            ...prev.chatbot,
                            customFaqs: prev.chatbot.customFaqs.map((r) =>
                              r.id === rule.id
                                ? { ...r, answer: e.target.value }
                                : r
                            ),
                          },
                        }))
                      }
                      placeholder="Verified reply message"
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. HERO SLIDES & VIDEOS */}
          {activeTab === 'hero' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Hero Carousel Slides &amp; Video Backgrounds
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    const nextSlide: HeroSlide = {
                      id: `slide-${Date.now()}`,
                      order: draft.heroSlides.length + 1,
                      active: true,
                      eyebrow: '1000 GALAXY',
                      headline: 'New Hero Slide Headline',
                      description: 'Supporting slide description.',
                      primaryCtaLabel: 'Explore Products',
                      primaryCtaRoute: '/products',
                      secondaryCtaLabel: 'Request Business Enquiry',
                      secondaryCtaRoute: '/enquiry',
                      visualMode: 'image-banner',
                    };
                    setDraft((prev) => ({
                      ...prev,
                      heroSlides: [...prev.heroSlides, nextSlide],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Slide</span>
                </button>
              </div>

              <div className="space-y-4">
                {[...draft.heroSlides]
                  .sort((a, b) => a.order - b.order)
                  .map((slide, slideIdx, arr) => (
                  <div
                    key={slide.id}
                    className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs font-bold text-[#081529]">
                        <input
                          type="checkbox"
                          checked={slide.active}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              heroSlides: prev.heroSlides.map((s) =>
                                s.id === slide.id
                                  ? { ...s, active: e.target.checked }
                                  : s
                              ),
                            }))
                          }
                        />
                        <span>Active · Order #{slide.order}</span>
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={slideIdx === 0}
                          onClick={() => moveHeroSlide(slide.id, -1)}
                          aria-label={`Move slide ${slide.headline} up`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold text-[#081529] disabled:opacity-40 cursor-pointer"
                        >
                          <ArrowUp className="w-3 h-3" />
                          <span>Up</span>
                        </button>
                        <button
                          type="button"
                          disabled={slideIdx === arr.length - 1}
                          onClick={() => moveHeroSlide(slide.id, 1)}
                          aria-label={`Move slide ${slide.headline} down`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-300 bg-white text-[11px] font-semibold text-[#081529] disabled:opacity-40 cursor-pointer"
                        >
                          <ArrowDown className="w-3 h-3" />
                          <span>Down</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              heroSlides: prev.heroSlides.filter(
                                (s) => s.id !== slide.id
                              ),
                            }))
                          }
                          className="text-xs font-semibold text-red-600 cursor-pointer ms-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={slide.eyebrow}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? { ...s, eyebrow: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="Eyebrow Label"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="text"
                        value={slide.headline}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? { ...s, headline: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="Headline"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <select
                        value={slide.visualMode}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? {
                                    ...s,
                                    visualMode: e.target.value as HeroSlide['visualMode'],
                                  }
                                : s
                            ),
                          }))
                        }
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option value="brand-showcase">Brand Crest &amp; Plant Identity</option>
                        <option value="blue-white-showcase">Blue &amp; White Collection Slide</option>
                        <option value="black-gold-showcase">Black Collection (Black &amp; Gold)</option>
                        <option value="trade-cta">Trade &amp; Hospitality Supply Slide</option>
                        <option value="image-banner">Responsive Image Banner</option>
                        <option value="video-banner">Background Video (MP4/WebM)</option>
                      </select>
                      <input
                        type="text"
                        value={slide.description}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? { ...s, description: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="Slide description"
                        className="sm:col-span-2 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <select
                        value={slide.primaryCtaRoute}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? {
                                    ...s,
                                    primaryCtaRoute: e.target.value as PageRoute,
                                  }
                                : s
                            ),
                          }))
                        }
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option value="/products">CTA → Products</option>
                        <option value="/enquiry">CTA → Enquiry</option>
                        <option value="/quality">CTA → Quality</option>
                        <option value="/infrastructure">CTA → Infrastructure</option>
                        <option value="/contact">CTA → Contact</option>
                        <option value="/branches">CTA → Branches</option>
                      </select>
                      <input
                        type="text"
                        value={slide.desktopImageUrl || ''}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? { ...s, desktopImageUrl: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="Desktop image URL"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="text"
                        value={slide.mobileImageUrl || ''}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? { ...s, mobileImageUrl: e.target.value }
                                : s
                            ),
                          }))
                        }
                        placeholder="Mobile image URL"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="number"
                        value={slide.order}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            heroSlides: prev.heroSlides.map((s) =>
                              s.id === slide.id
                                ? { ...s, order: Number(e.target.value) || 1 }
                                : s
                            ),
                          }))
                        }
                        placeholder="Order"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                    </div>

                    <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-2.5">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#081529] cursor-pointer hover:bg-slate-50">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Desktop Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            handleSlideImageUpload(slide.id, 'desktopImageUrl', e.target.files?.[0]);
                            e.currentTarget.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#081529] cursor-pointer hover:bg-slate-50">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Mobile Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            handleSlideImageUpload(slide.id, 'mobileImageUrl', e.target.files?.[0]);
                            e.currentTarget.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                      {(slide.desktopImageUrl || slide.mobileImageUrl) && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              heroSlides: prev.heroSlides.map((s) =>
                                s.id === slide.id
                                  ? { ...s, desktopImageUrl: '', mobileImageUrl: '' }
                                  : s
                              ),
                            }))
                          }
                          className="px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        >
                          Clear Slide Images
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. BRANCHES */}
          {activeTab === 'branches' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#081529]">
                    Branches &amp; Map Coordinates
                  </h2>
                  <p className="text-xs text-slate-600">
                    Add verified branches with addresses, optional coordinates
                    for OpenStreetMap previews, and Google Maps links.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const b: BranchItem = {
                      id: `branch-${Date.now()}`,
                      name: 'New Branch',
                      address: '',
                      city: '',
                      state: '',
                      pinCode: '',
                      phone: '',
                      email: '',
                      latitude: '',
                      longitude: '',
                      mapUrl: '',
                      businessHours: '',
                      isPrimary: draft.branches.length === 0,
                    };
                    setDraft((prev) => ({
                      ...prev,
                      branches: [...prev.branches, b],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Branch</span>
                </button>
              </div>

              {draft.branches.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No branches added yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {draft.branches.map((branch) => (
                    <div
                      key={branch.id}
                      className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-[#081529]">
                          {branch.name}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              branches: prev.branches.filter(
                                (b) => b.id !== branch.id
                              ),
                            }))
                          }
                          className="text-xs font-semibold text-red-600 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {(
                          [
                            ['name', 'Branch Name', branch.name],
                            ['address', 'Street Address', branch.address],
                            ['city', 'City', branch.city],
                            ['state', 'State', branch.state],
                            ['pinCode', 'PIN Code', branch.pinCode],
                            ['phone', 'Phone', branch.phone],
                            ['email', 'Email', branch.email],
                            ['latitude', 'Latitude (only if verified)', branch.latitude],
                            ['longitude', 'Longitude (only if verified)', branch.longitude],
                            ['mapUrl', 'Verified Google Maps URL', branch.mapUrl],
                            ['businessHours', 'Business Hours', branch.businessHours],
                            ['imageUrl', 'Branch Photo URL', branch.imageUrl || ''],
                          ] as const
                        ).map(([key, label, value]) => (
                          <input
                            key={key}
                            type="text"
                            value={value}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                branches: prev.branches.map((b) =>
                                  b.id === branch.id
                                    ? { ...b, [key]: e.target.value }
                                    : b
                                ),
                              }))
                            }
                            placeholder={label}
                            className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 8. QUALITY, COMPLIANCE DOCS & TESTIMONIALS */}
          {activeTab === 'quality' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Regulatory &amp; Quality References
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={draft.compliance.fssaiNumber}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        compliance: {
                          ...prev.compliance,
                          fssaiNumber: e.target.value,
                        },
                      }))
                    }
                    placeholder="FSSAI License Number"
                    className="px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                  />
                  <input
                    type="text"
                    value={draft.compliance.bisNumber}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        compliance: {
                          ...prev.compliance,
                          bisNumber: e.target.value,
                        },
                      }))
                    }
                    placeholder="BIS / ISI Number"
                    className="px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                  />
                  <input
                    type="text"
                    value={draft.compliance.labReportReference}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        compliance: {
                          ...prev.compliance,
                          labReportReference: e.target.value,
                        },
                      }))
                    }
                    placeholder="Lab Report Reference"
                    className="px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#081529]">
                    Downloadable Compliance Certificates
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const doc: ComplianceDocument = {
                        id: `doc-${Date.now()}`,
                        title: 'Certificate Title',
                        issuer: '',
                        referenceNumber: '',
                        fileUrl: '',
                        note: '',
                      };
                      setDraft((prev) => ({
                        ...prev,
                        complianceDocs: [...prev.complianceDocs, doc],
                      }));
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Document</span>
                  </button>
                </div>
                {draft.complianceDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
                  >
                    <input
                      type="text"
                      value={doc.title}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          complianceDocs: prev.complianceDocs.map((d) =>
                            d.id === doc.id ? { ...d, title: e.target.value } : d
                          ),
                        }))
                      }
                      placeholder="Document Title"
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <input
                      type="text"
                      value={doc.issuer}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          complianceDocs: prev.complianceDocs.map((d) =>
                            d.id === doc.id ? { ...d, issuer: e.target.value } : d
                          ),
                        }))
                      }
                      placeholder="Issuing Authority"
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <input
                      type="text"
                      value={doc.referenceNumber}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          complianceDocs: prev.complianceDocs.map((d) =>
                            d.id === doc.id
                              ? { ...d, referenceNumber: e.target.value }
                              : d
                          ),
                        }))
                      }
                      placeholder="Reference Number"
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="url"
                        value={doc.fileUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            complianceDocs: prev.complianceDocs.map((d) =>
                              d.id === doc.id
                                ? { ...d, fileUrl: e.target.value }
                                : d
                            ),
                          }))
                        }
                        placeholder="PDF / Certificate URL"
                        className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            complianceDocs: prev.complianceDocs.filter(
                              (d) => d.id !== doc.id
                            ),
                          }))
                        }
                        className="text-xs text-red-600 font-semibold cursor-pointer"
                      >
                        Del
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#081529]">
                      Authorized Partner Testimonials
                    </h3>
                    <p className="text-xs text-slate-500">
                      Only publish genuine, customer-authorized testimonials.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const item: TestimonialItem = {
                        id: `test-${Date.now()}`,
                        authorName: '',
                        role: '',
                        organization: '',
                        quote: '',
                        authorized: false,
                      };
                      setDraft((prev) => ({
                        ...prev,
                        testimonials: [...prev.testimonials, item],
                      }));
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Testimonial</span>
                  </button>
                </div>

                {draft.testimonials.map((tItem) => (
                  <div
                    key={tItem.id}
                    className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#081529]">
                        <input
                          type="checkbox"
                          checked={tItem.authorized}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              testimonials: prev.testimonials.map((x) =>
                                x.id === tItem.id
                                  ? { ...x, authorized: e.target.checked }
                                  : x
                              ),
                            }))
                          }
                        />
                        <span>Verified &amp; Authorized for Public Display</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.filter(
                              (x) => x.id !== tItem.id
                            ),
                          }))
                        }
                        className="text-xs text-red-600 font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={tItem.authorName}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((x) =>
                              x.id === tItem.id
                                ? { ...x, authorName: e.target.value }
                                : x
                            ),
                          }))
                        }
                        placeholder="Author Name"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="text"
                        value={tItem.role}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((x) =>
                              x.id === tItem.id ? { ...x, role: e.target.value } : x
                            ),
                          }))
                        }
                        placeholder="Role"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <input
                        type="text"
                        value={tItem.organization}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            testimonials: prev.testimonials.map((x) =>
                              x.id === tItem.id
                                ? { ...x, organization: e.target.value }
                                : x
                            ),
                          }))
                        }
                        placeholder="Organization"
                        className="px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={tItem.quote}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          testimonials: prev.testimonials.map((x) =>
                            x.id === tItem.id
                              ? { ...x, quote: e.target.value }
                              : x
                          ),
                        }))
                      }
                      placeholder="Quote text"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. PAGES, SECTIONS & WEBSITE FAQS */}
          {activeTab === 'pages' && (
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Homepage Section Visibility
                </h2>
                <div className="flex flex-wrap gap-4 text-xs">
                  {(
                    [
                      ['showProducts', 'Products'],
                      ['showAbout', 'About'],
                      ['showQuality', 'Quality'],
                      ['showInfrastructure', 'Infrastructure'],
                      ['showFactoryGallery', '6-Section Factory Photo Gallery'],
                      ['showLocationMap', 'Kapnoor Google Maps Location'],
                      ['showWhyChoose', 'Why Choose Us'],
                      ['showTestimonials', 'Authorized Testimonials'],
                      ['showBranches', 'Branches Preview'],
                    ] as const
                  ).map(([key, label]) => (
                    <label
                      key={key}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]"
                    >
                      <input
                        type="checkbox"
                        checked={draft.sections[key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            sections: {
                              ...prev.sections,
                              [key]: e.target.checked,
                            },
                          }))
                        }
                      />
                      <span className="font-medium text-[#081529]">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-base font-bold text-[#081529]">
                  Page Copy &amp; Footer Content
                </h3>
                {(
                  [
                    ['heroHeadline', 'Primary Hero Headline', draft.copy.heroHeadline],
                    ['heroSubheadline', 'Primary Hero Description', draft.copy.heroSubheadline],
                    ['aboutIntroTitle', 'About Headline', draft.copy.aboutIntroTitle],
                    ['aboutIntroBody', 'About Intro', draft.copy.aboutIntroBody],
                    ['aboutVision', 'Vision Statement', draft.copy.aboutVision],
                    ['aboutMission', 'Mission Statement', draft.copy.aboutMission],
                    ['qualitySummary', 'Quality Summary', draft.copy.qualitySummary],
                    ['infrastructureSummary', 'Infrastructure Summary', draft.copy.infrastructureSummary],
                    ['footerSummary', 'Footer Brand Summary', draft.copy.footerSummary],
                  ] as const
                ).map(([key, label, value]) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      {label}
                    </label>
                    <textarea
                      rows={2}
                      value={value}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          copy: { ...prev.copy, [key]: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                ))}
              </div>

              {/* Website FAQs Manager */}
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-[#081529]">
                    Website FAQ Entries ({draft.faqs.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        faqs: [
                          ...prev.faqs,
                          {
                            id: `faq-${Date.now()}`,
                            category: 'business',
                            question: 'New question',
                            answer: 'Answer details.',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add FAQ</span>
                  </button>
                </div>

                {draft.faqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <select
                        value={faq.category}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f) =>
                              f.id === faq.id
                                ? { ...f, category: e.target.value as FaqCategory }
                                : f
                            ),
                          }))
                        }
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                      >
                        <option value="products">Products</option>
                        <option value="quality">Quality</option>
                        <option value="business">Business</option>
                        <option value="orders">Coverage &amp; Enquiries</option>
                      </select>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f) =>
                              f.id === faq.id
                                ? { ...f, question: e.target.value }
                                : f
                            ),
                          }))
                        }
                        className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            faqs: prev.faqs.filter((f) => f.id !== faq.id),
                          }))
                        }
                        className="text-xs font-semibold text-red-600 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f) =>
                            f.id === faq.id ? { ...f, answer: e.target.value } : f
                          ),
                        }))
                      }
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. ENQUIRIES CRM */}
          {activeTab === 'enquiries' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#081529]">
                    Business Enquiries &amp; Virtual Assistant Leads
                  </h2>
                  <p className="text-xs text-slate-600">
                    Submissions from the Business Enquiry Form and Virtual Business Assistant are stored in this browser&apos;s local CRM (or forwarded when a free Enquiry Webhook URL is configured). Export CSV regularly for backup.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {enquiries.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={handleExportEnquiriesCsv}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export CSV</span>
                      </button>
                      <button
                        type="button"
                        onClick={clearEnquiries}
                        className="px-3 py-2 rounded-lg border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 cursor-pointer"
                      >
                        Clear All
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={enquirySearch}
                    onChange={(e) => setEnquirySearch(e.target.value)}
                    placeholder="Search enquiries by name, mobile, WhatsApp, city, or message..."
                    className="w-full ps-9 pe-3 py-2 min-h-[40px] text-xs rounded-lg border border-slate-300"
                  />
                </div>
                <select
                  value={enquiryStatusFilter}
                  onChange={(e) =>
                    setEnquiryStatusFilter(
                      e.target.value as 'All' | EnquiryStatus
                    )
                  }
                  className="px-3 py-2 min-h-[40px] text-xs rounded-lg border border-slate-300 bg-white"
                >
                  <option value="All">All Statuses</option>
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {filteredEnquiries.length === 0 ? (
                <p className="text-sm text-slate-500 py-6">
                  No enquiries match the current filter.
                </p>
              ) : (
                <div className="space-y-3">
                  {filteredEnquiries.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] text-xs space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#081529]">
                          {item.customerName} · {item.phone}
                          {item.whatsappNumber &&
                          item.whatsappNumber !== item.phone
                            ? ` (WA: ${item.whatsappNumber})`
                            : ''}
                        </span>
                        <span className="text-slate-500">
                          {item.source === 'chatbot'
                            ? 'Virtual Assistant'
                            : 'Enquiry Form'}{' '}
                          · {new Date(item.createdAt).toLocaleString()} ·{' '}
                          {item.deliveryChannel}
                        </span>
                      </div>
                      <p className="text-slate-700">
                        {item.businessName || 'Individual'} · {item.city}
                        {item.state ? `, ${item.state}` : ''} ·{' '}
                        {item.businessCategory} · {item.productRequirement}
                        {item.bottleSize ? ` (${item.bottleSize})` : ''}
                        {item.estimatedVolume ? ` · Qty: ${item.estimatedVolume}` : ''}
                      </p>
                      <p className="text-slate-600">{item.message}</p>

                      <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center gap-2">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            updateEnquiryMeta(
                              item.id,
                              e.target.value as EnquiryStatus,
                              item.notes
                            )
                          }
                          aria-label="Enquiry status"
                          className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={item.notes}
                          onChange={(e) =>
                            updateEnquiryMeta(item.id, item.status, e.target.value)
                          }
                          placeholder="Internal follow-up notes..."
                          className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => deleteEnquiry(item.id)}
                          className="text-red-600 font-semibold hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 11. MEDIA LIBRARY */}
          {activeTab === 'media' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#081529]">
                    Media Library &amp; Compression Manager
                  </h2>
                  <p className="text-xs text-slate-600">
                    Uploaded images are automatically compressed into WebP (max
                    1440px width).
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer hover:bg-[#0F2342] shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image / Video</span>
                  <input
                    type="file"
                    accept="image/*,video/mp4,video/webm"
                    onChange={(e) => handleMediaUpload(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {draft.mediaLibrary.map((asset) => (
                  <div
                    key={asset.id}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-900 flex items-center justify-center overflow-hidden">
                      {asset.kind === 'image' ? (
                        <img
                          src={asset.url}
                          alt={asset.altText}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <video
                          src={asset.url}
                          controls
                          muted
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    <div className="p-4 space-y-2 text-xs flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-[#081529]">
                          {asset.kind === 'image' ? (
                            <ImageIcon className="w-3.5 h-3.5 text-[#0284C7]" />
                          ) : (
                            <Film className="w-3.5 h-3.5 text-[#0284C7]" />
                          )}
                          <span className="truncate">{asset.name}</span>
                        </div>
                        <p className="text-slate-500">
                          {asset.format} · {formatBytes(asset.sizeBytes)}
                          {asset.originalSizeBytes &&
                          asset.originalSizeBytes > asset.sizeBytes
                            ? ` (from ${formatBytes(asset.originalSizeBytes)})`
                            : ''}
                          {' · '}
                          {asset.compressionStatus}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(asset.url);
                            setSavedNotice(`Copied URL for ${asset.name}.`);
                            setTimeout(() => setSavedNotice(''), 2500);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-300 bg-white text-[#081529] font-medium cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copy URL</span>
                        </button>
                        <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-slate-300 bg-white text-[#081529] font-medium cursor-pointer">
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="image/*,video/mp4,video/webm"
                            onChange={(e) =>
                              handleMediaUpload(e.target.files?.[0], asset.id)
                            }
                            className="hidden"
                          />
                        </label>
                        {confirmDeleteMediaId === asset.id ? (
                          <button
                            type="button"
                            onClick={() => {
                              setDraft((prev) => ({
                                ...prev,
                                mediaLibrary: prev.mediaLibrary.filter(
                                  (m) => m.id !== asset.id
                                ),
                              }));
                              setConfirmDeleteMediaId(null);
                            }}
                            className="px-2.5 py-1.5 rounded bg-red-600 text-white font-semibold cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteMediaId(asset.id)}
                            className="px-2.5 py-1.5 rounded text-red-600 font-semibold cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 12. SEO & WEBSITE LANGUAGES */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  SEO, Search Console &amp; Schema Settings
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Google Search Console Verification Code
                    </label>
                    <input
                      type="text"
                      value={draft.seo.googleSiteVerification}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          seo: {
                            ...prev.seo,
                            googleSiteVerification: e.target.value,
                          },
                        }))
                      }
                      placeholder="Paste verification token"
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#081529] mb-1">
                      Default Open Graph Social Image URL
                    </label>
                    <input
                      type="text"
                      value={draft.seo.defaultOgImageUrl}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          seo: {
                            ...prev.seo,
                            defaultOgImageUrl: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 min-h-[42px] text-sm rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-4 text-xs">
                  {(
                    [
                      ['enableOrganizationSchema', 'Organization Schema'],
                      ['enableLocalBusinessSchema', 'LocalBusiness Schema (Kalaburagi)'],
                      ['enableFaqSchema', 'FAQPage Schema'],
                    ] as const
                  ).map(([key, label]) => (
                    <label
                      key={key}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]"
                    >
                      <input
                        type="checkbox"
                        checked={draft.seo[key]}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            seo: { ...prev.seo, [key]: e.target.checked },
                          }))
                        }
                      />
                      <span className="font-medium text-[#081529]">{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h3 className="font-display text-base font-bold text-[#081529]">
                  Multilingual Website Bar Languages
                </h3>
                <div className="flex flex-wrap gap-3 text-xs">
                  {LANGUAGES.map((lang) => {
                    const enabled = draft.languages.enabledLanguages.includes(
                      lang.code
                    );
                    return (
                      <label
                        key={lang.code}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-[#F8FAFC]"
                      >
                        <input
                          type="checkbox"
                          checked={enabled}
                          disabled={lang.code === 'en'}
                          onChange={(e) => {
                            const nextList: LanguageCode[] = e.target.checked
                              ? [...draft.languages.enabledLanguages, lang.code]
                              : draft.languages.enabledLanguages.filter(
                                  (c) => c !== lang.code
                                );
                            setDraft((prev) => ({
                              ...prev,
                              languages: {
                                ...prev.languages,
                                enabledLanguages: nextList,
                              },
                            }));
                          }}
                        />
                        <span className="font-medium text-[#081529]">
                          {lang.label} ({lang.nativeName})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Save Bar */}
          {activeTab !== 'enquiries' && (
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSaveChanges}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save Changes</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetConfig();
                    setDraft(DEFAULT_SITE_CONFIG);
                    setSavedNotice('Reset local edits back to default site configuration.');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {uploadError && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{uploadError}</span>
                  </p>
                )}
                {savedNotice && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{savedNotice}</span>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
