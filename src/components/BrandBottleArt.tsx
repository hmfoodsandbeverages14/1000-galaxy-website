import React, { useState } from 'react';
import { Award, Camera, Droplets, MapPin } from 'lucide-react';
import type { BottleVisualStyle } from '../types/site';
import { isConfiguredValue, isSafeMediaUrl } from '../config/siteConfig';

interface BrandBottleArtProps {
  styleType: BottleVisualStyle;
  imageUrl?: string;
  alt: string;
  packSize?: string;
  series?: string;
  className?: string;
}

/**
 * Displays ONLY a genuine uploaded product photograph when available.
 * When no genuine photograph has been uploaded yet, displays an intentional
 * architectural typographic collection showcase (never a dummy/fake bottle SVG).
 */
export function BrandBottleArt({
  styleType,
  imageUrl,
  alt,
  packSize,
  series,
  className = '',
}: BrandBottleArtProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && isSafeMediaUrl(imageUrl) && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden ${
          styleType === 'black-gold' ? 'bg-[#081529]' : 'bg-[#F4F8FD]'
        } ${className}`}
      >
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain p-2"
        />
      </div>
    );
  }

  const verifiedPack = isConfiguredValue(packSize) ? packSize!.trim() : '';

  if (styleType === 'black-gold') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#060C18] via-[#0B172B] to-[#081529] p-5 sm:p-6 flex flex-col justify-between text-white ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-[#C89D4A]/35"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-[#DBB76C] uppercase">
            Black &amp; Gold Edition
          </span>
          <Award className="w-4 h-4 text-[#C89D4A] shrink-0" aria-hidden="true" />
        </div>

        <div className="relative z-10 my-auto py-3 text-center space-y-1.5">
          <p
            dir="ltr"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white"
          >
            <span className="text-[#DBB76C]">1000</span> GALAXY
          </p>
          <p className="text-xs text-slate-300 font-medium">
            {verifiedPack || series || 'Hospitality Concept'}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <Camera className="w-3.5 h-3.5 text-[#C89D4A] shrink-0" aria-hidden="true" />
          <span>Product photograph coming soon</span>
        </div>
      </div>
    );
  }

  if (styleType === 'dispenser') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#EDF5FC] via-[#F7FBFF] to-[#DFEEFA] p-5 sm:p-6 flex flex-col justify-between text-[#081529] ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-[#0284C7]/20"
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-[#0284C7] uppercase">
            Institutional Supply
          </span>
          <Droplets className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
        </div>

        <div className="relative z-10 my-auto py-3 text-center space-y-1.5">
          <p
            dir="ltr"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#081529]"
          >
            <span className="text-[#0284C7]">1000</span> GALAXY
          </p>
          <p className="text-xs text-slate-600 font-medium">
            {verifiedPack || 'Bulk Hydration Format'}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <Camera className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
          <span>Product photograph coming soon</span>
        </div>
      </div>
    );
  }

  // Signature Blue & White Series (Typographic Architectural Card — Zero Dummy Bottle)
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F3F8FE] to-[#E5F1FC] p-5 sm:p-6 flex flex-col justify-between text-[#081529] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-lg border border-slate-200/90"
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-wider text-[#0284C7] uppercase">
          Blue &amp; White Series
        </span>
        {verifiedPack && (
          <span className="font-mono text-xs font-bold text-[#081529] tabular-nums">
            {verifiedPack}
          </span>
        )}
      </div>

      <div className="relative z-10 my-auto py-3 text-center space-y-1.5">
        <p
          dir="ltr"
          className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#081529]"
        >
          <span className="text-[#0284C7]">1000</span> GALAXY
        </p>
        <p className="text-xs text-slate-600 font-medium">
          {series || 'Standard Collection'}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
        <Camera className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
        <span>Product photograph coming soon</span>
      </div>
    </div>
  );
}

interface HeroCollectionVisualProps {
  blueLabel?: string;
  goldLabel?: string;
  bluePhotoUrl?: string;
  goldPhotoUrl?: string;
  compact?: boolean;
}

/**
 * Dual Collection Editorial Showcase (Blue & White Series + Black & Gold Edition).
 * Uses real uploaded photos when configured; otherwise presents clean brand-themed
 * editorial panels without dummy bottle SVG illustrations.
 */
export function HeroCollectionVisual({
  blueLabel = 'Blue & White Collection',
  goldLabel = 'Black Collection',
  bluePhotoUrl,
  goldPhotoUrl,
  compact = false,
}: HeroCollectionVisualProps = {}) {
  const hasBluePhoto = isSafeMediaUrl(bluePhotoUrl);
  const hasGoldPhoto = isSafeMediaUrl(goldPhotoUrl);

  return (
    <div
      className={`relative w-full h-full rounded-2xl overflow-hidden border border-slate-200 bg-white ${
        compact ? 'min-h-[240px]' : 'min-h-[220px] sm:min-h-[340px] lg:min-h-[380px]'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 h-full min-h-[220px] sm:min-h-[340px] lg:min-h-[380px]">
        {/* Panel 1: Signature Range · Blue & White Series */}
        <div className="relative bg-gradient-to-br from-[#FFFFFF] via-[#F3F8FE] to-[#E3F0FC] p-4 sm:p-8 lg:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-e border-slate-200">
          {hasBluePhoto ? (
            <div className="space-y-4 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                  Signature Range
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {blueLabel}
                </span>
              </div>
              <div className="flex-1 rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[4/3]">
                <img
                  src={bluePhotoUrl}
                  alt={`1000 GALAXY ${blueLabel}`}
                  className="w-full h-full object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
                  Signature Range
                </span>
                <Droplets className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
              </div>

              <div className="py-2.5 sm:py-7 space-y-1.5 sm:space-y-2.5">
                <p
                  dir="ltr"
                  className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-[#081529]"
                >
                  <span className="text-[#0284C7]">1000</span> GALAXY
                </p>
                <h2 className="font-display text-base sm:text-xl font-bold text-[#081529]">
                  {blueLabel}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
                  Clean Blue &amp; White packaged drinking water across 250 ml, 500 ml, and 1000 ml trade formats.
                </p>
              </div>

              <div className="pt-2.5 sm:pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500">
                <span className="font-mono tabular-nums text-[#081529] font-semibold">
                  250 ml · 500 ml · 1000 ml
                </span>
                <span>Photograph uploadable in Admin</span>
              </div>
            </>
          )}
        </div>

        {/* Panel 2: Hospitality Concept · Black & Gold Edition */}
        <div className="relative bg-gradient-to-br from-[#060D1A] via-[#0B172B] to-[#081529] text-white p-4 sm:p-8 lg:p-10 flex flex-col justify-between">
          {hasGoldPhoto ? (
            <div className="space-y-4 h-full flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-[#DBB76C] uppercase">
                  Hospitality Concept
                </span>
                <span className="text-xs font-medium text-slate-300">
                  {goldLabel}
                </span>
              </div>
              <div className="flex-1 rounded-xl overflow-hidden border border-[#C89D4A]/40 bg-[#081529] aspect-[4/3]">
                <img
                  src={goldPhotoUrl}
                  alt={`1000 GALAXY ${goldLabel}`}
                  className="w-full h-full object-contain p-2"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wider text-[#DBB76C] uppercase">
                  Hospitality Concept
                </span>
                <Award className="w-4 h-4 text-[#C89D4A] shrink-0" aria-hidden="true" />
              </div>

              <div className="py-2.5 sm:py-7 space-y-1.5 sm:space-y-2.5">
                <p
                  dir="ltr"
                  className="font-display text-xl sm:text-3xl font-extrabold tracking-tight text-white"
                >
                  <span className="text-[#DBB76C]">1000</span> GALAXY
                </p>
                <h2 className="font-display text-base sm:text-xl font-bold text-white">
                  {goldLabel}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
                  Distinguished Black &amp; Gold presentation curated for fine dining, hotels, boardrooms, and events.
                </p>
              </div>

              <div className="pt-2.5 sm:pt-3 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400">
                <span className="text-[#DBB76C] font-semibold">
                  Available on Trade Enquiry
                </span>
                <span>Product photograph coming soon</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface FacilitySlideEditorialProps {
  address: string;
}

export function FacilitySlideEditorial({ address }: FacilitySlideEditorialProps) {
  return (
    <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-br from-[#081529] via-[#0F2342] to-[#0B1C36] text-white p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#DBB76C] uppercase">
          <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Kapnoor Industrial Area · Kalaburagi</span>
        </span>
        <span className="text-xs text-slate-300">
          Direct Manufacturing Desk
        </span>
      </div>

      <div className="py-6 sm:py-8 max-w-2xl space-y-3">
        <h2
          className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
          style={{ textWrap: 'balance' }}
        >
          1000 GALAXY Packaged Drinking Water Facility
        </h2>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
          {address}
        </p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Multi-stage RO purification, enclosed sanitary bottling workflows, and dedicated regional trade supply—original plant photography can be uploaded directly via Admin.
        </p>
      </div>

      <div className="pt-4 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
        <span>Official Phone Lines: 9036660910 / 9620053007</span>
        <span className="text-[#DBB76C]">Original plant photographs uploadable in Admin</span>
      </div>
    </div>
  );
}
