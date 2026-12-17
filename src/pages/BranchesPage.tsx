import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  ArrowRight,
  Map as MapIcon,
} from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  buildBranchDirectionsUrl,
  buildMailtoEnquiryUrl,
  buildOsmEmbedUrl,
  buildTelUrl,
  isConfiguredValue,
} from '../config/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ResilientImage } from '../components/ResilientImage';

interface BranchesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function BranchesPage({ onNavigate }: BranchesPageProps) {
  const { config, t } = useSite();
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(
    config.branches[0]?.id || null
  );
  const [loadedOsmUrl, setLoadedOsmUrl] = useState<string | null>(null);

  const selectedBranch =
    config.branches.find((b) => b.id === selectedBranchId) ||
    config.branches[0] ||
    null;

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs currentLabel={t.nav.branches} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.branches.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]">
            {t.branches.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {t.branches.subtitle}
          </p>
        </div>

        {config.branches.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#F0F7FF] text-[#0284C7] flex items-center justify-center">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#081529]">
              {t.branches.emptyTitle}
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              {t.branches.emptyBody}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/enquiry')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] cursor-pointer"
              >
                <span>{t.common.requestEnquiry}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Branch Cards */}
            <div className="lg:col-span-6 space-y-4">
              {config.branches.map((branch) => {
                const isSelected = selectedBranch?.id === branch.id;
                const telUrl = buildTelUrl(branch.phone);
                const mailUrl = buildMailtoEnquiryUrl(
                  branch.email,
                  `${config.business.brandName} — ${branch.name}`,
                  ''
                );
                const directionsUrl = buildBranchDirectionsUrl(branch);

                return (
                  <article
                    key={branch.id}
                    className={`rounded-2xl border p-6 transition-colors ${
                      isSelected
                        ? 'bg-white border-[#0284C7] shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-[#0284C7]">
                          {branch.isPrimary ? 'Primary Location' : 'Branch Office'}
                        </p>
                        <h2 className="font-display text-lg font-bold text-[#081529] mt-0.5">
                          {branch.name}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBranchId(branch.id)}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#081529] hover:bg-slate-50 cursor-pointer shrink-0"
                      >
                        {isSelected ? 'Selected' : 'View Details'}
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {[
                        branch.address,
                        branch.city,
                        branch.state,
                        branch.pinCode,
                      ]
                        .filter(isConfiguredValue)
                        .join(', ')}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                      {telUrl && (
                        <a
                          href={telUrl}
                          className="inline-flex items-center gap-1.5 hover:text-[#081529]"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                          <span>{branch.phone}</span>
                        </a>
                      )}
                      {mailUrl && (
                        <a
                          href={mailUrl}
                          className="inline-flex items-center gap-1.5 hover:text-[#081529] break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                          <span>{branch.email}</span>
                        </a>
                      )}
                      {isConfiguredValue(branch.businessHours) && (
                        <div className="inline-flex items-center gap-1.5 sm:col-span-2">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {t.branches.hoursLabel}: {branch.businessHours}
                          </span>
                        </div>
                      )}
                    </div>

                    {directionsUrl && (
                      <div className="mt-4">
                        <a
                          href={directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors"
                        >
                          <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.common.getDirections}</span>
                        </a>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Selected Branch Map & Detail Panel */}
            {selectedBranch && (
              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5 lg:sticky lg:top-24">
                <h2 className="font-display text-lg font-bold text-[#081529]">
                  {selectedBranch.name}
                </h2>

                {isConfiguredValue(selectedBranch.imageUrl) && (
                  <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/9]">
                    <ResilientImage
                      src={selectedBranch.imageUrl || ''}
                      alt={selectedBranch.name}
                      fallbackTitle={selectedBranch.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {(() => {
                  const osmUrl = buildOsmEmbedUrl(selectedBranch);
                  const dirUrl = buildBranchDirectionsUrl(selectedBranch);
                  if (osmUrl) {
                    const isLoaded = loadedOsmUrl === osmUrl;
                    return (
                      <div className="space-y-2.5">
                        <div className="relative rounded-xl overflow-hidden border border-slate-200 aspect-[16/10] bg-[#F0F7FF]">
                          {!isLoaded && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center text-xs text-slate-600">
                              <MapIcon className="w-6 h-6 text-[#0284C7] mb-2" aria-hidden="true" />
                              <p className="font-semibold text-[#081529]">
                                {selectedBranch.name}
                              </p>
                              <p className="mt-1 text-slate-500">
                                Coordinates: {selectedBranch.latitude}, {selectedBranch.longitude}
                              </p>
                            </div>
                          )}
                          <iframe
                            title={`Map for ${selectedBranch.name}`}
                            src={osmUrl}
                            loading="lazy"
                            onLoad={() => setLoadedOsmUrl(osmUrl)}
                            className={`relative z-10 w-full h-full border-0 transition-opacity duration-300 ${
                              isLoaded ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500">
                            Map embed via OpenStreetMap ({selectedBranch.latitude}, {selectedBranch.longitude})
                          </span>
                          {dirUrl && (
                            <a
                              href={dirUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:underline"
                            >
                              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Open in Google Maps</span>
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                      <MapIcon
                        className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-2 text-xs text-slate-600">
                        <p>
                          Interactive OpenStreetMap preview activates automatically
                          when latitude &amp; longitude coordinates are saved for
                          this branch.
                        </p>
                        {dirUrl && (
                          <a
                            href={dirUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] hover:underline"
                          >
                            <span>{t.common.getDirections}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
