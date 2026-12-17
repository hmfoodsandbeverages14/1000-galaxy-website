import React from 'react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { isConfiguredValue } from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface LegalPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPolicyPage({ onNavigate }: LegalPageProps) {
  const { config, t } = useSite();

  const hasLegalName = isConfiguredValue(config.business.legalCompanyName);
  const hasContactEmail = isConfiguredValue(config.contact.email);
  const hasContactPhone = isConfiguredValue(config.contact.phone);

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs currentLabel={t.nav.privacy} onNavigate={onNavigate} />
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
          <header className="space-y-2 border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              {t.nav.privacy}
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#081529]">
              Privacy Policy — {config.business.brandName}
            </h1>
            {hasLegalName && (
              <p className="text-xs text-slate-500">
                Business Entity: {config.business.legalCompanyName}
              </p>
            )}
          </header>

          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <strong className="text-[#081529]">Legal Review Notice:</strong>{' '}
            This template summarizes standard enquiry and browser-storage practices
            for {config.business.brandName}. Business-owner and qualified legal
            counsel review is recommended prior to commercial publication.
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              1. Enquiry Information You Provide
            </h2>
            <p>
              When submitting an enquiry, you may provide your name, organization,
              phone number, email address, city, state, business category, and
              product requirement details. We do not collect financial card
              numbers or sensitive personal records on this website.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              2. Browser Storage &amp; Language Preferences
            </h2>
            <p>
              Your chosen language preference and, where applicable, local enquiry
              drafts are saved in your browser&rsquo;s local storage so the interface
              remains responsive across pages. Sensitive admin drafts or private
              enquiries are excluded from public offline service-worker caches.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              3. Third-Party Handoffs
            </h2>
            <p>
              Choosing to initiate a WhatsApp message, phone call, or email opens
              your own messaging or email client under those providers&rsquo;
              respective terms and privacy policies.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              4. Privacy Contact
            </h2>
            <p>
              For requests regarding data you submitted via enquiry, please reach
              out through our Contact Us page
              {hasContactEmail ? ` (${config.contact.email})` : ''}
              {hasContactPhone ? ` or ${config.contact.phone}` : ''}.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
