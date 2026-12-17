import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { isConfiguredValue } from '../config/siteConfig';
import { HeroCollectionVisual } from '../components/BrandBottleArt';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { config, t } = useSite();

  const verifiedFields = [
    { label: 'Brand Name', value: config.business.brandName },
    { label: 'Legal Company Name', value: config.business.legalCompanyName },
    { label: 'Delivery Coverage', value: config.business.deliveryCoverage },
    { label: 'Registered Address', value: config.business.factoryAddress },
    {
      label: 'City & State',
      value: [config.business.city, config.business.state]
        .filter(isConfiguredValue)
        .join(', '),
    },
    { label: 'Business Hours', value: config.business.businessHours },
  ].filter((item) => isConfiguredValue(item.value));

  const bluePhoto =
    config.collections?.blueWhite?.primaryImageUrl ||
    config.products.find((p) => p.visualStyle === 'blue-white' && p.imageUrl)?.imageUrl;
  const goldPhoto =
    config.collections?.blackGold?.primaryImageUrl ||
    config.products.find((p) => p.visualStyle === 'black-gold' && p.imageUrl)?.imageUrl;

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs currentLabel={t.nav.about} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.about.eyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]"
            style={{ textWrap: 'balance' }}
          >
            {config.copy.aboutIntroTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {config.copy.aboutIntroBody}
          </p>
        </div>

        {/* Brand Identity Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <HeroCollectionVisual
              bluePhotoUrl={bluePhoto}
              goldPhotoUrl={goldPhoto}
              compact
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-bold text-[#081529]">
                {t.about.philosophyTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {config.copy.aboutPhilosophy}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <h3 className="font-display text-sm font-bold text-[#081529]">
                  {t.about.visionTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {config.copy.aboutVision}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
                <h3 className="font-display text-sm font-bold text-[#081529]">
                  {t.about.missionTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {config.copy.aboutMission}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h3 className="font-display text-sm font-bold text-[#081529]">
                {t.about.valuesTitle}
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <strong className="text-[#081529]">01. Hygiene &amp; Cleanliness:</strong>{' '}
                  Disciplined container handling and tamper-evident sealing practices.
                </li>
                <li>
                  <strong className="text-[#081529]">02. Brand Distinction:</strong>{' '}
                  Signature Blue &amp; White everyday packs paired with the Black &amp; Gold reserve concept.
                </li>
                <li>
                  <strong className="text-[#081529]">03. Transparent Communication:</strong>{' '}
                  Only verified business, branch, and regulatory information is published.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Verified Profile (shows only verified fields, no "To be configured" placeholders) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-xl font-bold text-[#081529]">
            Company Profile &amp; Trade Desk
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            {verifiedFields.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-slate-500">{item.label}</dt>
                <dd className="mt-1 font-semibold text-[#081529]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors cursor-pointer"
            >
              <span>{t.common.exploreProducts}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span>{t.common.requestEnquiry}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
