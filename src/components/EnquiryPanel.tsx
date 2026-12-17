import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Mail,
  Phone,
  Send,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  MapPin,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  buildFactoryMapsSearchUrl,
  buildMailtoEnquiryUrl,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
  formatFactoryFullAddress,
  isConfiguredValue,
  isSafeHttpOrRelativeUrl,
} from '../config/siteConfig';
import type { EnquiryFormValues } from '../types/site';

interface EnquiryPanelProps {
  initialProductNote?: string;
}

const BUSINESS_TYPES = [
  'Distributor',
  'Wholesaler',
  'Retailer',
  'Hotel / Restaurant',
  'Corporate',
  'Event / Catering',
  'Other',
];

export function EnquiryPanel({ initialProductNote }: EnquiryPanelProps) {
  const { config, addEnquiry, t } = useSite();

  const collectionOptions = useMemo(
    () => [
      config.collections.blueWhite.name,
      `${config.collections.blackGold.name} (Black & Gold)`,
      'Both Collections (Mixed Supply)',
    ],
    [config.collections.blueWhite.name, config.collections.blackGold.name]
  );

  const bottleSizes = useMemo(() => {
    const merged = Array.from(
      new Set([
        ...config.collections.blueWhite.sizes,
        ...config.collections.blackGold.sizes,
      ])
    ).filter(Boolean);
    const base = merged.length > 0 ? merged : ['250 ml', '500 ml', '1000 ml'];
    return [...base, 'Mixed Sizes (250 ml / 500 ml / 1000 ml)'];
  }, [config.collections.blueWhite.sizes, config.collections.blackGold.sizes]);

  const defaultBizType =
    config.enquirySettings?.defaultBusinessType || BUSINESS_TYPES[0];

  const [form, setForm] = useState<EnquiryFormValues>({
    customerName: '',
    businessName: '',
    phone: '',
    whatsappNumber: '',
    email: '',
    city: '',
    state: '',
    businessCategory: defaultBizType,
    productRequirement: initialProductNote || collectionOptions[0],
    bottleSize: bottleSizes[1] || bottleSizes[0],
    estimatedVolume: '',
    preferredPackaging: collectionOptions[0],
    message: initialProductNote
      ? `Interested in ${initialProductNote}. Please share availability and business supply terms.`
      : '',
  });

  // Honeypot spam trap
  const [honeypot, setHoneypot] = useState('');
  const lastSubmitTs = useRef<number>(0);

  useEffect(() => {
    if (initialProductNote) {
      const lower = initialProductNote.toLowerCase();
      const matchedSize = lower.includes('250')
        ? '250 ml'
        : lower.includes('1000')
        ? '1000 ml'
        : lower.includes('500')
        ? '500 ml'
        : bottleSizes[1] || bottleSizes[0];
      const matchedCol = lower.includes('black')
        ? collectionOptions[1]
        : collectionOptions[0];
      setForm((prev) => ({
        ...prev,
        productRequirement: matchedCol,
        bottleSize: matchedSize,
        preferredPackaging: matchedCol,
        message: `Interested in ${initialProductNote}. Please share availability and business supply terms.`,
      }));
    }
  }, [initialProductNote, collectionOptions, bottleSizes]);

  const [errors, setErrors] = useState<
    Partial<Record<keyof EnquiryFormValues, string>>
  >({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'info' | 'error';
    title: string;
    detail: string;
    whatsappLink?: string | null;
    mailtoLink?: string | null;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const hasWhatsApp = isConfiguredValue(config.contact.whatsappNumber);
  const hasEmail = isConfiguredValue(config.contact.email);
  const telUrl = buildTelUrl(config.contact.phone);
  const secondaryTelUrl = buildTelUrl(config.contact.secondaryPhone);
  const fullAddress = formatFactoryFullAddress(config.business);
  const mapsUrl = buildFactoryMapsSearchUrl(config.business);

  const composedMessage = useMemo(() => {
    return [
      `Hello ${config.business.brandName} Team,`,
      ``,
      `Business / Supply Enquiry:`,
      `Full Name: ${form.customerName.trim() || '-'}`,
      `Business / Company: ${form.businessName.trim() || 'Individual'}`,
      `Mobile Number: ${form.phone.trim() || '-'}`,
      `WhatsApp Number: ${form.whatsappNumber.trim() || form.phone.trim() || '-'}`,
      `Email: ${form.email.trim() || '-'}`,
      `City / State: ${[form.city.trim(), form.state.trim()].filter(Boolean).join(', ') || '-'}`,
      `Business Type: ${form.businessCategory}`,
      `Interested Product: ${form.productRequirement}`,
      `Bottle Size: ${form.bottleSize}`,
      `Required Quantity / Volume: ${form.estimatedVolume.trim() || '-'}`,
      `Message: ${form.message.trim() || '-'}`,
    ].join('\n');
  }, [config.business.brandName, form]);

  const whatsappUrl = useMemo(
    () => buildWhatsAppEnquiryUrl(config.contact.whatsappNumber, composedMessage),
    [config.contact.whatsappNumber, composedMessage]
  );

  const mailtoUrl = useMemo(
    () =>
      buildMailtoEnquiryUrl(
        config.contact.email,
        `${config.business.brandName} Enquiry — ${form.businessCategory} (${form.city || 'Location'})`,
        composedMessage
      ),
    [
      config.contact.email,
      config.business.brandName,
      form.businessCategory,
      form.city,
      composedMessage,
    ]
  );

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof EnquiryFormValues, string>> = {};
    if (form.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid 10 to 15 digit mobile number.';
    }
    if (form.whatsappNumber.trim()) {
      const waDigits = form.whatsappNumber.replace(/[^\d]/g, '');
      if (waDigits.length < 10 || waDigits.length > 15) {
        nextErrors.whatsappNumber = 'Enter a valid WhatsApp number or leave blank.';
      }
    }
    if (config.enquirySettings?.requireEmail && !form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address or leave blank.';
    }
    if (form.city.trim().length < 2) {
      nextErrors.city = 'Please enter your city.';
    }
    if (config.enquirySettings?.requireVolume && !form.estimatedVolume.trim()) {
      nextErrors.estimatedVolume = 'Please enter your estimated volume or cases.';
    }
    if (form.message.trim().length < 6) {
      nextErrors.message = 'Please add brief details about your requirement.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFieldChange = (field: keyof EnquiryFormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSaveOrSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      return;
    }
    const now = Date.now();
    if (now - lastSubmitTs.current < 4000) {
      setStatusMessage({
        type: 'info',
        title: 'Please wait a moment',
        detail: 'Your previous enquiry submission was just processed.',
      });
      return;
    }

    if (!validate()) {
      setStatusMessage({
        type: 'error',
        title: 'Please review the highlighted fields',
        detail: 'Complete all required fields before submitting.',
      });
      return;
    }

    lastSubmitTs.current = now;
    setSubmitting(true);

    const webhook = config.contact.enquiryWebhookUrl?.trim();
    if (webhook && isSafeHttpOrRelativeUrl(webhook)) {
      try {
        const res = await fetch(webhook, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            brand: config.business.brandName,
            ...form,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        addEnquiry({
          ...form,
          preferredPackaging: form.productRequirement,
          source: 'enquiry-form',
          id: `enq-${Date.now()}`,
          createdAt: new Date().toISOString(),
          deliveryChannel: 'webhook-delivered',
          status: 'New',
          notes: '',
        });
        setStatusMessage({
          type: 'success',
          title: 'Enquiry submitted to configured destination',
          detail:
            'Your enquiry was transmitted to the business endpoint and recorded locally.',
          whatsappLink: whatsappUrl,
          mailtoLink: mailtoUrl,
        });
        setSubmitting(false);
        return;
      } catch {
        setSubmitting(false);
        setStatusMessage({
          type: 'error',
          title: 'Unable to reach the configured enquiry endpoint',
          detail:
            'Your message could not be pushed externally. Use WhatsApp, Phone, or Email below to reach 1000 GALAXY directly.',
          whatsappLink: whatsappUrl,
          mailtoLink: mailtoUrl,
        });
        return;
      }
    }

    //Brief UX tick so loading state is clearly visible even for synchronous browser logging
    await new Promise((r) => setTimeout(r, 250));

    addEnquiry({
      ...form,
      preferredPackaging: form.productRequirement,
      source: 'enquiry-form',
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      deliveryChannel: 'local-draft',
      status: 'New',
      notes: '',
    });

    setSubmitting(false);
    setStatusMessage({
      type: 'success',
      title: 'Enquiry saved & prepared for 1000 GALAXY Desk',
      detail:
        config.enquirySettings?.confirmationNote ||
        (hasWhatsApp || hasEmail
          ? 'Saved locally in your browser Admin CRM. Click Send via WhatsApp or Call Official Desk below to transmit immediately.'
          : 'No central backend webhook is connected yet. This enquiry was saved locally in browser storage only.'),
      whatsappLink: whatsappUrl,
      mailtoLink: mailtoUrl,
    });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Structured 12-Field Business Enquiry Form */}
      <form
        onSubmit={handleSaveOrSend}
        noValidate
        className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xs"
      >
        <div className="pb-3 border-b border-slate-100">
          <h2 className="font-display text-xl font-bold text-[#081529]">
            {t.enquiry.formTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t.enquiry.subtitle}</p>
        </div>

        {/* Honeypot anti-spam trap */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="company-website-hp">Leave blank</label>
          <input
            id="company-website-hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Row 1: Full Name & Business Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="enq-name"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.nameLabel} <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-name"
              type="text"
              placeholder="Your full name"
              value={form.customerName}
              onChange={(e) => handleFieldChange('customerName', e.target.value)}
              aria-invalid={Boolean(errors.customerName)}
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                errors.customerName ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.customerName && (
              <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-business"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.businessLabel}
            </label>
            <input
              id="enq-business"
              type="text"
              placeholder="Company / Store / Hotel name"
              value={form.businessName}
              onChange={(e) => handleFieldChange('businessName', e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>
        </div>

        {/* Row 2: Mobile Number & WhatsApp Number */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="enq-phone"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.phoneLabel} <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-phone"
              type="tel"
              placeholder="10-digit mobile number"
              value={form.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                errors.phone ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-whatsapp"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.whatsappNumberLabel}
            </label>
            <input
              id="enq-whatsapp"
              type="tel"
              placeholder="Same as mobile or alternate WhatsApp"
              value={form.whatsappNumber}
              onChange={(e) =>
                handleFieldChange('whatsappNumber', e.target.value)
              }
              aria-invalid={Boolean(errors.whatsappNumber)}
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                errors.whatsappNumber ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.whatsappNumber && (
              <p className="mt-1 text-xs text-red-600">
                {errors.whatsappNumber}
              </p>
            )}
          </div>
        </div>

        {/* Row 3: Email, City & State */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="enq-email"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.emailLabel}{' '}
              {config.enquirySettings?.requireEmail && (
                <span className="text-red-600">*</span>
              )}
            </label>
            <input
              id="enq-email"
              type="email"
              placeholder="name@company.com"
              value={form.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                errors.email ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-city"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.cityLabel} <span className="text-red-600">*</span>
            </label>
            <input
              id="enq-city"
              type="text"
              placeholder="e.g. Kalaburagi"
              value={form.city}
              onChange={(e) => handleFieldChange('city', e.target.value)}
              aria-invalid={Boolean(errors.city)}
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                errors.city ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.city && (
              <p className="mt-1 text-xs text-red-600">{errors.city}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="enq-state"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.stateLabel}
            </label>
            <input
              id="enq-state"
              type="text"
              placeholder="e.g. Karnataka"
              value={form.state}
              onChange={(e) => handleFieldChange('state', e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>
        </div>

        {/* Row 4: Business Type & Interested Product */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="enq-category"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.categoryLabel}
            </label>
            <select
              id="enq-category"
              value={form.businessCategory}
              onChange={(e) =>
                handleFieldChange('businessCategory', e.target.value)
              }
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            >
              {BUSINESS_TYPES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enq-product"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.productReqLabel}
            </label>
            <select
              id="enq-product"
              value={form.productRequirement}
              onChange={(e) =>
                handleFieldChange('productRequirement', e.target.value)
              }
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            >
              {initialProductNote &&
                !collectionOptions.includes(initialProductNote) && (
                  <option value={initialProductNote}>{initialProductNote}</option>
                )}
              {collectionOptions.map((prod) => (
                <option key={prod} value={prod}>
                  {prod}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 5: Bottle Size & Required Quantity / Volume */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="enq-size"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.bottleSizeLabel}
            </label>
            <select
              id="enq-size"
              value={form.bottleSize}
              onChange={(e) => handleFieldChange('bottleSize', e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border border-slate-300 bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            >
              {bottleSizes.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="enq-volume"
              className="block text-xs font-semibold text-[#081529] mb-1.5"
            >
              {t.enquiry.volumeLabel}{' '}
              {config.enquirySettings?.requireVolume && (
                <span className="text-red-600">*</span>
              )}
            </label>
            <input
              id="enq-volume"
              type="text"
              value={form.estimatedVolume}
              onChange={(e) =>
                handleFieldChange('estimatedVolume', e.target.value)
              }
              aria-invalid={Boolean(errors.estimatedVolume)}
              placeholder="e.g. 200 cases / month or event quantity"
              className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
                errors.estimatedVolume ? 'border-red-500' : 'border-slate-300'
              }`}
            />
            {errors.estimatedVolume && (
              <p className="mt-1 text-xs text-red-600">
                {errors.estimatedVolume}
              </p>
            )}
          </div>
        </div>

        {/* Row 6: Message */}
        <div>
          <label
            htmlFor="enq-message"
            className="block text-xs font-semibold text-[#081529] mb-1.5"
          >
            {t.enquiry.messageLabel} <span className="text-red-600">*</span>
          </label>
          <textarea
            id="enq-message"
            rows={4}
            placeholder="Share your delivery location, monthly volume, event date, or enquiry notes..."
            value={form.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7] ${
              errors.message ? 'border-red-500' : 'border-slate-300'
            }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`rounded-xl p-4 border text-sm ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : statusMessage.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-900'
                : 'bg-[#F0F7FF] border-[#0284C7]/30 text-[#081529]'
            }`}
          >
            <div className="flex items-start gap-3">
              {statusMessage.type === 'error' ? (
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
              ) : (
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    statusMessage.type === 'success'
                      ? 'text-emerald-600'
                      : 'text-[#0284C7]'
                  }`}
                />
              )}
              <div className="space-y-2">
                <p className="font-semibold">{statusMessage.title}</p>
                <p className="text-xs leading-relaxed opacity-90">
                  {statusMessage.detail}
                </p>
                {(statusMessage.whatsappLink || statusMessage.mailtoLink) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {statusMessage.whatsappLink && (
                      <a
                        href={statusMessage.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#25D366] text-[#052E16] text-xs font-bold hover:bg-[#22C55E]"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.enquiry.whatsappBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {statusMessage.mailtoLink && (
                      <a
                        href={statusMessage.mailtoLink}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50"
                      >
                        <span>{t.enquiry.emailBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-sm font-semibold hover:bg-[#0F2342] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{submitting ? 'Submitting...' : t.enquiry.submitBtn}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMessage}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>{t.enquiry.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{t.enquiry.copyBtn}</span>
              </>
            )}
          </button>
        </div>

        {!isSafeHttpOrRelativeUrl(config.contact.enquiryWebhookUrl) && (
          <p className="text-[11px] text-slate-500 leading-relaxed pt-1">
            Note: Submitted enquiries save directly to local browser records and prepare a ready-to-send WhatsApp or phone summary (no central remote database connected).
          </p>
        )}
      </form>

      {/* Right: Official Contact Desk, Plant Location & Enquiry Preview */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h3 className="font-display text-lg font-bold text-[#081529]">
            Official Contact &amp; Direct Desk
          </h3>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#25D366] text-[#052E16] text-xs font-bold hover:bg-[#22C55E] transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>{t.enquiry.whatsappBtn}</span>
            </a>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
            {telUrl && (
              <a
                href={telUrl}
                dir="ltr"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-bold hover:bg-slate-50 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>{config.contact.phone}</span>
              </a>
            )}
            {secondaryTelUrl && (
              <a
                href={secondaryTelUrl}
                dir="ltr"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-bold hover:bg-slate-50 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>{config.contact.secondaryPhone}</span>
              </a>
            )}
          </div>

          {mailtoUrl && (
            <a
              href={mailtoUrl}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>{t.enquiry.emailBtn}</span>
            </a>
          )}

          {fullAddress && (
            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C89D4A] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-bold text-[#081529]">
                    1000 GALAXY PACKAGED DRINKING WATER
                  </p>
                  <p className="leading-relaxed">{fullAddress}</p>
                </div>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:underline"
              >
                <span>{t.common.openInMaps}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        <div className="bg-[#081529] text-slate-200 rounded-2xl p-6 space-y-3">
          <h4 className="font-display text-sm font-semibold text-white">
            Prepared Enquiry Summary
          </h4>
          <pre
            dir="ltr"
            className="text-xs font-mono whitespace-pre-wrap leading-relaxed text-slate-300 bg-[#050D1A] p-4 rounded-xl border border-slate-800"
          >
            {composedMessage}
          </pre>
        </div>
      </div>
    </div>
  );
}
