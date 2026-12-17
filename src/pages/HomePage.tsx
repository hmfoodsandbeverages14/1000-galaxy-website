import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Droplets,
  Factory,
  Award,
  MapPin,
  FlaskConical,
  ImagePlus,
} from 'lucide-react';
import type { PageRoute, ProductItem } from '../types/site';
import { useSite } from '../context/SiteContext';
import { HeroCarousel } from '../components/HeroCarousel';
import { CollectionShowcase } from '../components/CollectionShowcase';
import { FactoryGallerySection } from '../components/FactoryGallerySection';
import { FactoryLocationSection } from '../components/FactoryLocationSection';
import {
  buildBranchDirectionsUrl,
  formatFactoryFullAddress,
  getPublicPhotoTitle,
  isConfiguredValue,
  isSafeMediaUrl,
} from '../config/siteConfig';

interface HomePageProps {
  onNavigate: (route: PageRoute, product?: ProductItem) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { config, t } = useSite();

  const blueCollection = config.collections?.blueWhite;
  const blackCollection = config.collections?.blackGold;
  const authorizedTestimonials = config.testimonials.filter(
    (item) => item.authorized && isConfiguredValue(item.quote)
  );

  // Pull genuine uploaded facility photographs dynamically when available
  const qualityPhoto = config.factoryGallery.find(
    (p) =>
      (p.category === 'quality-inspection' ||
        p.category === 'laboratory-testing' ||
        p.category === 'water-treatment-ro') &&
      isSafeMediaUrl(p.webpUrl || p.imageUrl)
  );

  const facilityPhoto = config.factoryGallery.find(
    (p) =>
      (p.category === 'manufacturing-facility' ||
        p.category === 'production-machinery' ||
        p.category === 'bottling-packaging') &&
      isSafeMediaUrl(p.webpUrl || p.imageUrl)
  );

  return (
    <div className="bg-[#F8FAFC]">
      {/* 1. Full-Width 5-Slide Agency Hero Carousel */}
      <HeroCarousel onNavigate={(r) => onNavigate(r)} />

      {/* 2. Two Signature Collections Showcase */}
      {config.sections.showProducts && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase mb-1.5">
                {t.home.productsEyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#081529]">
                Two Signature Bottle Collections
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                Available in 250 ml, 500 ml, and 1000 ml formats across both our signature Blue &amp; White Collection and our distinguished Black &amp; Gold hospitality line.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#081529] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>{t.common.viewAll}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {blueCollection?.active !== false && blueCollection && (
              <CollectionShowcase
                collection={blueCollection}
                onEnquire={(p) => onNavigate('/enquiry', p)}
              />
            )}
            {blackCollection?.active !== false && blackCollection && (
              <CollectionShowcase
                collection={blackCollection}
                onEnquire={(p) => onNavigate('/enquiry', p)}
              />
            )}
          </div>
        </section>
      )}

      {/* 3. About & Quality Overview */}
      {(config.sections.showAbout || config.sections.showQuality) && (
        <section className="bg-white border-y border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                  {t.home.aboutEyebrow}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#081529]"
                  style={{ textWrap: 'balance' }}
                >
                  {config.copy.aboutIntroTitle}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {config.copy.aboutIntroBody}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {config.copy.qualitySummary}
                </p>
                <div className="pt-2 flex flex-wrap gap-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('/about')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#081529] hover:text-[#0284C7] transition-colors cursor-pointer"
                  >
                    <span>{t.common.readStory}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/quality')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#081529] transition-colors cursor-pointer"
                  >
                    <span>{t.nav.quality}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                {qualityPhoto ? (
                  <div className="space-y-2">
                    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                      <img
                        src={qualityPhoto.webpUrl || qualityPhoto.imageUrl}
                        alt={qualityPhoto.altText || qualityPhoto.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      Original Plant Photograph ·{' '}
                      {getPublicPhotoTitle(
                        qualityPhoto.title,
                        'Quality & Laboratory Testing'
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-8 space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                        Quality &amp; Laboratory Standards
                      </span>
                      <FlaskConical className="w-5 h-5 text-[#081529]" aria-hidden="true" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                        <p className="font-display text-sm font-bold text-[#081529]">
                          Multi-Stage RO &amp; UV
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Dedicated water treatment and mineral balancing stages prior to filling.
                        </p>
                      </div>
                      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                        <p className="font-display text-sm font-bold text-[#081529]">
                          Laboratory &amp; Batch Checks
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Routine parameter checks and tamper-evident sealing verification.
                        </p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-slate-500">
                        Kapnoor Industrial Area, Kalaburagi — Original lab &amp; RO photos uploadable in Admin.
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('/admin')}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:text-[#081529] cursor-pointer"
                      >
                        <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Upload Photo</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Infrastructure & Why Choose Us */}
      {(config.sections.showInfrastructure || config.sections.showWhyChoose) && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              {facilityPhoto ? (
                <div className="space-y-2">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                    <img
                      src={facilityPhoto.webpUrl || facilityPhoto.imageUrl}
                      alt={facilityPhoto.altText || facilityPhoto.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-500">
                    Original Plant Photograph ·{' '}
                    {getPublicPhotoTitle(
                      facilityPhoto.title,
                      'Manufacturing Infrastructure'
                    )}
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0284C7]">
                      Kalaburagi Production Architecture
                    </span>
                    <Factory className="w-5 h-5 text-[#081529]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#081529]">
                    {config.business.brandName} — Kapnoor Industrial Area
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {formatFactoryFullAddress(config.business)}
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                      <p className="text-[11px] font-semibold text-[#0284C7]">
                        Purification &amp; QC
                      </p>
                      <p className="text-xs font-bold text-[#081529] mt-0.5">
                        RO Treatment &amp; Testing
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                      <p className="text-[11px] font-semibold text-[#0284C7]">
                        Filling &amp; Dispatch
                      </p>
                      <p className="text-xs font-bold text-[#081529] mt-0.5">
                        Bottling &amp; Case Staging
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase mb-1.5">
                  {t.home.whyEyebrow}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#081529]"
                  style={{ textWrap: 'balance' }}
                >
                  {t.home.whyTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <Droplets className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#081529]">
                    {t.home.card1Title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.home.card1Body}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <ShieldCheck className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#081529]">
                    {t.home.card2Title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.home.card2Body}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <Factory className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#081529]">
                    {t.home.card3Title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.home.card3Body}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                  <Award className="w-5 h-5 text-[#C89D4A]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#081529]">
                    {t.home.card4Title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t.home.card4Body}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/infrastructure')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#081529] hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  <span>{t.nav.infrastructure}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/why-choose-us')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7] hover:text-[#081529] transition-colors cursor-pointer"
                >
                  <span>{t.nav.whyChoose}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. 6 Dedicated Original Factory & Facility Photo Galleries */}
      {config.sections.showFactoryGallery !== false && (
        <FactoryGallerySection onNavigate={onNavigate} compact />
      )}

      {/* 6. Compact Google Maps Location Section */}
      {config.sections.showLocationMap !== false && (
        <FactoryLocationSection variant="compact" onNavigate={onNavigate} />
      )}

      {/* Optional Authorized Testimonials (rendered ONLY when genuinely supplied & authorized) */}
      {config.sections.showTestimonials && authorizedTestimonials.length > 0 && (
        <section className="bg-white border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#081529]">
              Partner Perspectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {authorizedTestimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-4"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="text-xs text-slate-500">
                    <strong className="block text-[#081529] font-semibold">
                      {item.authorName}
                    </strong>
                    <span>
                      {[item.role, item.organization].filter(Boolean).join(' · ')}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Verified Branches Preview */}
      {config.sections.showBranches && config.branches.length > 0 && (
        <section className="bg-white border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-[#081529]">
                {t.branches.title}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/branches')}
                className="text-sm font-semibold text-[#0284C7] hover:text-[#081529] cursor-pointer"
              >
                {t.nav.branches}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {config.branches.slice(0, 3).map((b) => {
                const dirUrl = buildBranchDirectionsUrl(b);
                return (
                  <div
                    key={b.id}
                    className="p-5 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-2"
                  >
                    <div className="flex items-center gap-2 text-[#081529] font-display font-bold text-sm">
                      <MapPin className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                      <span>{b.name}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {[b.address, b.city, b.state, b.pinCode]
                        .filter(isConfiguredValue)
                        .join(', ')}
                    </p>
                    {dirUrl && (
                      <a
                        href={dirUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline pt-1"
                      >
                        <span>{t.common.getDirections}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Customer Enquiry CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="rounded-2xl bg-[#081529] text-white p-7 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-7 border border-slate-800">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold tracking-wider text-[#DBB76C] uppercase">
              {t.home.ctaEyebrow}
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.home.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.home.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-lg bg-[#C89D4A] text-[#081529] text-sm font-bold hover:bg-[#DBB76C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.common.requestEnquiry}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/faq')}
              className="inline-flex items-center justify-center px-5 py-3.5 min-h-[44px] rounded-lg border border-slate-600 text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.common.viewFaq}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
