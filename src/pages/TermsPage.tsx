import React from 'react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { isConfiguredValue } from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface TermsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  const { config, t } = useSite();

  const hasLegalName = isConfiguredValue(config.business.legalCompanyName);

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs currentLabel={t.nav.terms} onNavigate={onNavigate} />
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
          <header className="space-y-2 border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              {t.nav.terms}
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#081529]">
              Terms &amp; Conditions — {config.business.brandName}
            </h1>
            {hasLegalName && (
              <p className="text-xs text-slate-500">
                Business Entity: {config.business.legalCompanyName}
              </p>
            )}
          </header>

          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 leading-relaxed">
            <strong className="text-[#081529]">Legal Review Notice:</strong>{' '}
            These general website terms require review and approval by the
            business owner and legal advisor before final commercial deployment.
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              1. Informational Purpose
            </h2>
            <p>
              This website presents brand, packaging, and enquiry information for{' '}
              {config.business.brandName}. Submitting an enquiry does not constitute
              a binding supply contract until availability, pricing, and delivery
              terms are confirmed in writing by an authorized representative.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              2. Brand &amp; Intellectual Property
            </h2>
            <p>
              The 1000 GALAXY name, Blue &amp; White visual styling, and Black &amp;
              Gold label concept displayed on this website belong to their
              respective brand owner and may not be reproduced commercially without
              written permission.
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-relaxed">
            <h2 className="font-display text-lg font-bold text-[#081529]">
              3. Illustrative Visuals &amp; Specifications
            </h2>
            <p>
              Facility and laboratory visuals explicitly labeled as illustrative are
              representative only. Specific pack formats, regulatory registration
              numbers, and branch availability are governed by verified records
              confirmed upon enquiry.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
