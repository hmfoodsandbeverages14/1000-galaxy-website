import React from 'react';
import {
  ShieldCheck,
  Droplets,
  FlaskConical,
  PackageCheck,
  FileDown,
  Camera,
} from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  getPublicPhotoTitle,
  isConfiguredValue,
  isSafeHttpOrRelativeUrl,
  isSafeMediaUrl,
} from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FactoryGallerySection } from '../components/FactoryGallerySection';

interface QualityPageProps {
  onNavigate: (route: PageRoute) => void;
}

const QUALITY_STAGES = [
  {
    step: '01',
    title: 'Source Screening & Pre-Filtration',
    detail:
      'Incoming water passes through sediment and multi-media filtration stages designed to remove suspended particulates prior to fine purification.',
    icon: Droplets,
  },
  {
    step: '02',
    title: 'Multi-Stage Purification & Disinfection',
    detail:
      'Structured reverse osmosis, activated carbon polishing, and UV/ozonation treatment steps intended to support clean, consistent drinking water.',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Sanitary Bottling & Tamper-Evident Sealing',
    detail:
      'Hygienic bottle rinsing, enclosed filling, and secure cap sealing protocols minimize manual contact from line to case.',
    icon: PackageCheck,
  },
  {
    step: '04',
    title: 'Batch Quality & Documentation Discipline',
    detail:
      'Routine parameter checks and traceable batch records ensure compliance documentation can be verified alongside official license details.',
    icon: FlaskConical,
  },
];

export function QualityPage({ onNavigate }: QualityPageProps) {
  const { config, t } = useSite();

  const verifiedCompliance = [
    { label: 'FSSAI License Number', value: config.compliance.fssaiNumber },
    { label: 'BIS / ISI Certification', value: config.compliance.bisNumber },
    { label: 'Lab Test Report Reference', value: config.compliance.labReportReference },
  ].filter((c) => isConfiguredValue(c.value));

  const qualityFaqs = config.faqs.filter((f) => f.category === 'quality');
  const originalLabPhoto = config.factoryGallery.find(
    (p) =>
      (p.category === 'laboratory-testing' ||
        p.category === 'quality-inspection' ||
        p.category === 'water-treatment-ro') &&
      isSafeMediaUrl(p.webpUrl || p.imageUrl)
  );

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-3.5">
            <Breadcrumbs currentLabel={t.nav.quality} onNavigate={onNavigate} />
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              {t.quality.eyebrow}
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]"
              style={{ textWrap: 'balance' }}
            >
              {t.quality.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              {config.copy.qualitySummary}
            </p>
          </div>

          <div className="lg:col-span-6">
            {originalLabPhoto ? (
              <div className="space-y-2">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
                  <img
                    src={originalLabPhoto.webpUrl || originalLabPhoto.imageUrl}
                    alt={originalLabPhoto.altText || originalLabPhoto.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs text-slate-500">
                  Original Facility Photograph ·{' '}
                  {getPublicPhotoTitle(
                    originalLabPhoto.title,
                    'Laboratory & Quality Inspection'
                  )}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-[#F0F7FF] text-[#0284C7] flex items-center justify-center">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  Laboratory &amp; RO Plant Photographs
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To preserve authenticity, we display only genuine photographs from the Kapnoor Industrial Area, Kalaburagi facility—never stock laboratory photos. Upload original RO plant, quality inspection, and laboratory photos in Admin.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/admin')}
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] cursor-pointer"
                >
                  Manage Original Gallery
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4 Process Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {QUALITY_STAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0284C7] tabular-nums">
                    {item.step}.
                  </span>
                  <Icon className="w-5 h-5 text-[#081529]" aria-hidden="true" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quality, RO & Lab Sections in Dedicated Gallery */}
        <FactoryGallerySection
          onNavigate={onNavigate}
          defaultCategory="laboratory-testing"
          eyebrow="Kalaburagi Quality Documentation"
          heading="RO Plant, Quality Inspection & Laboratory Photo Sections"
        />

        {/* Verified Compliance & Documents */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="font-display text-xl font-bold text-[#081529]">
              {t.quality.complianceTitle}
            </h2>
            <p className="text-sm text-slate-600">
              {config.compliance.qualityNote}
            </p>
          </div>

          {verifiedCompliance.length > 0 && (
            <dl className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {verifiedCompliance.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200"
                >
                  <dt className="text-xs text-slate-500">{item.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#081529]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Downloadable Compliance Documents */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h3 className="font-display text-base font-bold text-[#081529]">
              {t.quality.docsTitle}
            </h3>
            {config.complianceDocs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {config.complianceDocs.map((doc) => {
                  const hasFile = isSafeHttpOrRelativeUrl(doc.fileUrl);
                  return (
                    <div
                      key={doc.id}
                      className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="font-display text-sm font-bold text-[#081529]">
                          {doc.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {[doc.issuer, doc.referenceNumber]
                            .filter(isConfiguredValue)
                            .join(' · ')}
                        </p>
                        {doc.note && (
                          <p className="text-xs text-slate-600">{doc.note}</p>
                        )}
                      </div>
                      {hasFile && (
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] shrink-0"
                        >
                          <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View</span>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-600">{t.quality.docsEmpty}</p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/infrastructure')}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors cursor-pointer"
            >
              {t.nav.infrastructure}
            </button>
          </div>
        </div>

        {/* Quality-related FAQs */}
        {qualityFaqs.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#081529]">
              {t.quality.faqsTitle}
            </h2>
            <div className="divide-y divide-slate-100">
              {qualityFaqs.map((faq) => (
                <div key={faq.id} className="py-4 first:pt-1 last:pb-1 space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#081529]">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
