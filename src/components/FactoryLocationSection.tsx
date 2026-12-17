import React, { useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Clock,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import {
  buildFactoryDirectionsUrl,
  buildFactoryEmbedUrl,
  buildFactoryMapsSearchUrl,
  buildTelUrl,
  formatFactoryFullAddress,
  isConfiguredValue,
} from '../config/siteConfig';
import type { PageRoute } from '../types/site';

interface FactoryLocationSectionProps {
  variant?: 'compact' | 'prominent';
  onNavigate?: (route: PageRoute) => void;
}

export function FactoryLocationSection({
  variant = 'prominent',
  onNavigate,
}: FactoryLocationSectionProps) {
  const { config, t } = useSite();
  const [mapLoaded, setMapLoaded] = useState(false);

  const fullAddress =
    formatFactoryFullAddress(config.business) ||
    'Opposite Patil Saradgi Dall Mill, Kapnoor / Kapanoor Industrial Area, Kalaburagi, Karnataka – 585104, India';

  const mapsSearchUrl = buildFactoryMapsSearchUrl(config.business);
  const directionsUrl = buildFactoryDirectionsUrl(config.business);
  const embedUrl = buildFactoryEmbedUrl(config.business);

  const primaryTel = buildTelUrl(config.contact.phone);
  const secondaryTel = buildTelUrl(config.contact.secondaryPhone);

  const isCompact = variant === 'compact';

  return (
    <section
      aria-labelledby="factory-location-heading"
      className={
        isCompact
          ? 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16'
          : 'bg-white border border-slate-200 rounded-2xl overflow-hidden'
      }
    >
      <div
        className={
          isCompact
            ? 'bg-white border border-slate-200 rounded-2xl overflow-hidden'
            : ''
        }
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Verified Plant Address & Actions */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                  {t.home.locationEyebrow}
                </p>
                <h2
                  id="factory-location-heading"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#081529]"
                  style={{ textWrap: 'balance' }}
                >
                  {isCompact
                    ? t.home.locationTitle
                    : `${config.business.brandName} PACKAGED DRINKING WATER — Plant Location`}
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="w-5 h-5 text-[#C89D4A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-display text-sm font-bold text-[#081529]">
                      1000 GALAXY PACKAGED DRINKING WATER
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {fullAddress}
                    </p>
                  </div>
                </div>

                {isConfiguredValue(config.business.businessHours) && (
                  <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 border-t border-slate-200">
                    <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{config.business.businessHours}</span>
                  </div>
                )}
              </div>

              {/* Official Verified Numbers */}
              {(primaryTel || secondaryTel) && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Official Business Numbers
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {primaryTel && (
                      <a
                        href={primaryTel}
                        dir="ltr"
                        className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white text-[#081529] text-xs font-semibold hover:border-[#0284C7] hover:text-[#0284C7] transition-colors tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                        <span>{config.contact.phone}</span>
                      </a>
                    )}
                    {secondaryTel && (
                      <a
                        href={secondaryTel}
                        dir="ltr"
                        className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white text-[#081529] text-xs font-semibold hover:border-[#0284C7] hover:text-[#0284C7] transition-colors tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                        <span>{config.contact.secondaryPhone}</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Map Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-bold hover:bg-[#0F2342] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-[#DBB76C]" aria-hidden="true" />
                <span>{t.common.getDirections}</span>
              </a>

              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>{t.common.openInMaps}</span>
              </a>

              {isCompact && onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center px-3 py-2 min-h-[40px] text-xs font-semibold text-[#0284C7] hover:text-[#081529] transition-colors cursor-pointer"
                >
                  {t.common.contactUs}
                </button>
              )}
            </div>
          </div>

          {/* Right: Free Responsive Google Maps Embed with Offline Location Marker Fallback */}
          <div
            className={`lg:col-span-7 relative bg-[#EAF3FA] border-t lg:border-t-0 lg:border-s border-slate-200 ${
              isCompact ? 'min-h-[300px] sm:min-h-[340px]' : 'min-h-[340px] sm:min-h-[420px]'
            }`}
          >
            {/* Always-present crisp marker backdrop when offline / external frame blocked */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F0F7FF] via-[#E6F1FC] to-[#DCEBFA]">
              <div className="bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-5 max-w-sm shadow-sm space-y-2.5">
                <div className="mx-auto w-11 h-11 rounded-full bg-[#081529] text-[#DBB76C] flex items-center justify-center">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="font-display text-sm font-bold text-[#081529]">
                  1000 GALAXY PACKAGED DRINKING WATER
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {fullAddress}
                </p>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:underline pt-1"
                >
                  <span>{t.common.openInMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <iframe
              title="1000 GALAXY Packaged Drinking Water — Kapnoor Industrial Area, Kalaburagi Map"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setMapLoaded(true)}
              className={`relative z-10 w-full h-full border-0 transition-opacity duration-300 ${
                mapLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ minHeight: isCompact ? '320px' : '400px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
