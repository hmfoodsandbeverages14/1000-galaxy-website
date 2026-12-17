import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface WhyChooseUsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const VALUE_PILLARS = [
  {
    number: '01',
    title: 'Dual Packaging Appeal (Blue & White + Black & Gold)',
    description:
      'Serve everyday retail shoppers with crisp blue-and-white 1000 GALAXY bottles while offering the Black & Gold Edition for hospitality, boardrooms, and formal events.',
  },
  {
    number: '02',
    title: 'Honest, Verifiable Business Disclosures',
    description:
      'We publish verified contact channels, regulatory license numbers, and branch locations transparently—never relying on inflated claims.',
  },
  {
    number: '03',
    title: 'Dedicated B2B & Distributor Focus',
    description:
      'Whether you manage a retail store, hotel banquet, or regional supply route, our enquiry workflow routes your exact requirement clearly.',
  },
  {
    number: '04',
    title: 'Hygienic Sealing & Tamper-Evident Presentation',
    description:
      'Every pack format is designed around clean visual presentation, secure capping, and sanitary case handling.',
  },
];

const IDEAL_PARTNERS = [
  'Retail grocery stores, supermarkets & convenience outlets',
  'Hotels, resorts, restaurants & banquet halls',
  'Corporate offices, institutions & conference organizers',
  'Regional beverage distributors & wholesale stockists',
  'Weddings, social gatherings & catered events',
];

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  const { config, t } = useSite();

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs currentLabel={t.nav.whyChoose} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.whyChoose.eyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]"
            style={{ textWrap: 'balance' }}
          >
            {t.whyChoose.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {config.copy.whyChooseSummary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {VALUE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-2.5"
            >
              <span className="font-mono text-xs font-semibold text-[#C89D4A]">
                {pillar.number}
              </span>
              <h2 className="font-display text-lg font-bold text-[#081529]">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#081529] text-white rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl font-bold">
              Built for Retail, Hospitality &amp; Bulk Buyers
            </h2>
            <ul className="space-y-2.5">
              {IDEAL_PARTNERS.map((partner) => (
                <li
                  key={partner}
                  className="flex items-start gap-3 text-sm text-slate-200"
                >
                  <Check
                    className="w-4 h-4 text-[#DBB76C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{partner}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#C89D4A] text-[#081529] text-sm font-bold hover:bg-[#DBB76C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.common.requestEnquiry}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center justify-center px-6 py-3.5 min-h-[44px] rounded-lg border border-slate-600 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.common.exploreProducts}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
