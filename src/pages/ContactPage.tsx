import React from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  ArrowRight,
  BadgeCheck,
} from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  buildMailtoEnquiryUrl,
  buildTelUrl,
  buildWhatsAppEnquiryUrl,
  isConfiguredValue,
} from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FactoryLocationSection } from '../components/FactoryLocationSection';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const { config, t } = useSite();

  const telUrl = buildTelUrl(config.contact.phone);
  const secondaryTelUrl = buildTelUrl(config.contact.secondaryPhone);
  const mailUrl = buildMailtoEnquiryUrl(
    config.contact.email,
    `${config.business.brandName} — Contact Enquiry`,
    `Hello ${config.business.brandName} team,\n\nI would like to get in touch regarding:`
  );
  const waUrl = buildWhatsAppEnquiryUrl(
    config.contact.whatsappNumber,
    config.contact.whatsappPrefillMessage ||
      `Hello ${config.business.brandName}! I would like to enquire about your packaged drinking water products and business supply.`
  );

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <Breadcrumbs currentLabel={t.nav.contact} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.contact.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]">
            {t.contact.title}
          </h1>
          <p className="text-base text-slate-600">{t.contact.subtitle}</p>
        </div>

        {/* Direct Official Phone & Messaging Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {telUrl && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Phone className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  {config.contact.phoneVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Official Desk</span>
                    </span>
                  )}
                </div>
                <h2 className="font-display text-base font-bold text-[#081529]">
                  Primary Phone
                </h2>
                <p
                  dir="ltr"
                  className="text-base font-bold text-[#081529] tabular-nums"
                >
                  {config.contact.phone}
                </p>
              </div>
              <a
                href={telUrl}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {config.contact.phone}</span>
              </a>
            </div>
          )}

          {secondaryTelUrl && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Phone className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  {config.contact.secondaryPhoneVerified && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Official Desk</span>
                    </span>
                  )}
                </div>
                <h2 className="font-display text-base font-bold text-[#081529]">
                  Secondary Phone
                </h2>
                <p
                  dir="ltr"
                  className="text-base font-bold text-[#081529] tabular-nums"
                >
                  {config.contact.secondaryPhone}
                </p>
              </div>
              <a
                href={secondaryTelUrl}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {config.contact.secondaryPhone}</span>
              </a>
            </div>
          )}

          {waUrl && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <MessageSquare
                    className="w-5 h-5 text-[#25D366]"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-semibold text-slate-500">
                    {config.contact.whatsappVerified
                      ? 'WhatsApp Verified'
                      : 'Verify in Admin'}
                  </span>
                </div>
                <h2 className="font-display text-base font-bold text-[#081529]">
                  WhatsApp Desk
                </h2>
                <p
                  dir="ltr"
                  className="text-sm font-semibold text-slate-700 tabular-nums break-words"
                >
                  +{config.contact.whatsappNumber.replace(/[^\d]/g, '')}
                </p>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#25D366] text-[#052E16] text-xs font-bold hover:bg-[#22C55E] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.enquiry.whatsappBtn}</span>
              </a>
            </div>
          )}

          {mailUrl ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <Mail className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#081529]">
                  Official Email
                </h2>
                <p className="text-sm text-slate-600 break-all">
                  {config.contact.email}
                </p>
              </div>
              <a
                href={mailUrl}
                className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 transition-colors"
              >
                {t.enquiry.emailBtn}
              </a>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <Mail className="w-5 h-5 text-[#C89D4A]" aria-hidden="true" />
                <h2 className="font-display text-base font-bold text-[#081529]">
                  Trade Enquiry Form
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isConfiguredValue(config.contact.email)
                    ? config.contact.email
                    : 'Submit distributor, hospitality, or bulk pack requirements online.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/enquiry')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Prominent Google Maps Factory Location Section */}
        <FactoryLocationSection variant="prominent" onNavigate={onNavigate} />

        {/* Structured Trade Enquiry Banner */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              Looking for retail, bulk, or event supply?
            </h2>
            <p className="text-sm text-slate-600">
              Use our structured Business Enquiry form to prepare and send your
              exact requirement.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/enquiry')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.common.requestEnquiry}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
