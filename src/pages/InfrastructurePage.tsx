import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { formatFactoryFullAddress, isConfiguredValue } from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FactoryGallerySection } from '../components/FactoryGallerySection';
import { FactoryLocationSection } from '../components/FactoryLocationSection';

interface InfrastructurePageProps {
  onNavigate: (route: PageRoute) => void;
}

const INFRASTRUCTURE_ZONES = [
  {
    code: '01 · Intake & Storage',
    title: 'Raw Water Reception & Storage',
    description:
      'Sanitary holding vessels and stainless-steel intake manifolds structured to keep incoming water isolated prior to multi-stage treatment.',
  },
  {
    code: '02 · Treatment Skids',
    title: 'Purification & Mineral Balancing',
    description:
      'Multi-media filtration, activated carbon, reverse osmosis, and UV/ozone treatment stages aligned to consistent packaged drinking water practices.',
  },
  {
    code: '03 · Automated Line',
    title: 'Automated Rinsing, Filling & Capping',
    description:
      'Protected bottling line layout where empty bottles are rinsed, filled, and capped with tamper-evident closures in an enclosed zone.',
  },
  {
    code: '04 · Dispatch Bays',
    title: 'Labeling, Case Packaging & Storage',
    description:
      'Labeling for Blue & White and Black & Gold lines, clean case shrink/box packing, pallet staging, and distribution-ready dispatch bays.',
  },
];

export function InfrastructurePage({ onNavigate }: InfrastructurePageProps) {
  const { config, t } = useSite();

  const fullAddr = formatFactoryFullAddress(config.business);
  const verifiedPlantDetails = [
    { label: 'Plant Address', value: fullAddr || config.business.factoryAddress },
    { label: 'Distribution Coverage', value: config.business.deliveryCoverage },
    { label: 'Production Capacity', value: config.business.productionCapacity },
  ].filter((d) => isConfiguredValue(d.value));

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs currentLabel={t.nav.infrastructure} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.infrastructure.eyebrow}
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]"
            style={{ textWrap: 'balance' }}
          >
            {t.infrastructure.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {config.copy.infrastructureSummary}
          </p>
        </div>

        {/* All 6 Dedicated Original Facility Gallery Sections */}
        <FactoryGallerySection onNavigate={onNavigate} />

        {/* Process Flow Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {INFRASTRUCTURE_ZONES.map((zone) => (
            <div
              key={zone.code}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2"
            >
              <span className="text-xs font-semibold text-[#0284C7]">
                {zone.code}
              </span>
              <h2 className="font-display text-lg font-bold text-[#081529]">
                {zone.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {zone.description}
              </p>
            </div>
          ))}
        </div>

        <FactoryLocationSection variant="prominent" onNavigate={onNavigate} />

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {verifiedPlantDetails.length > 0 ? (
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 text-sm">
              {verifiedPlantDetails.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs text-slate-500">{item.label}</dt>
                  <dd className="mt-1 font-semibold text-[#081529]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="text-sm text-slate-600 max-w-2xl">
              Confirmed production capacity, facility address, and distribution
              coverage are shared directly upon trade enquiry or updated via
              verified business settings.
            </p>
          )}

          <button
            type="button"
            onClick={() => onNavigate('/enquiry')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Discuss Supply &amp; Distribution</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
