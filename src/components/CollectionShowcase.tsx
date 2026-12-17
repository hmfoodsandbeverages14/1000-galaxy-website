import React, { useState } from 'react';
import { ArrowRight, Award, Camera, Check, Droplets } from 'lucide-react';
import type { CollectionConfig, ProductItem } from '../types/site';
import { useSite } from '../context/SiteContext';
import { isConfiguredValue, isSafeMediaUrl } from '../config/siteConfig';
import { GalaxyLogoMark } from './GalaxyLogo';

interface CollectionShowcaseProps {
  collection: CollectionConfig;
  onEnquire: (product: ProductItem) => void;
}

/**
 * Architectural Product Collection Showcase for 1000 GALAXY's two flagship lines:
 * - Blue & White Collection (250 ml, 500 ml, 1000 ml)
 * - Black Collection / Black & Gold Edition (250 ml, 500 ml, 1000 ml)
 * Keeps full bottles visible via object-contain inside clean theme pedestals.
 */
export function CollectionShowcase({
  collection,
  onEnquire,
}: CollectionShowcaseProps) {
  const { t, config } = useSite();
  const isGold = collection.id === 'black-gold';

  const displaySizes =
    collection.sizes.length > 0
      ? collection.sizes
      : ['250 ml', '500 ml', '1000 ml'];
  const [selectedSize, setSelectedSize] = useState<string>(
    displaySizes[0] || '500 ml'
  );
  const [activePhotoMode, setActivePhotoMode] = useState<'primary' | 'range'>(
    'primary'
  );
  const [imgFailed, setImgFailed] = useState(false);

  const hasPrimary = isSafeMediaUrl(collection.primaryImageUrl);
  const hasRange = isSafeMediaUrl(collection.rangeImageUrl);
  const displayPhotoUrl =
    activePhotoMode === 'range' && hasRange
      ? collection.rangeImageUrl
      : hasPrimary
      ? collection.primaryImageUrl
      : hasRange
      ? collection.rangeImageUrl
      : '';

  const availabilityLabel =
    t.products.availabilityMap[collection.availability] ||
    t.products.availabilityMap['available-on-enquiry'];

  const handleEnquireClick = () => {
    const labelWithSize = selectedSize
      ? `${collection.name} — ${selectedSize}`
      : collection.name;
    onEnquire({
      id: `collection-${collection.id}`,
      name: labelWithSize,
      category: collection.tagline,
      series: collection.name,
      visualStyle: isGold ? 'black-gold' : 'blue-white',
      packSize: selectedSize || '250 ml / 500 ml / 1000 ml',
      packagingType: collection.packagingNote,
      availability: collection.availability,
      description: collection.description,
      intendedUse: collection.intendedUse,
      imageUrl: displayPhotoUrl || undefined,
      active: collection.active,
    });
  };

  return (
    <article
      id={isGold ? 'black-collection-showcase' : 'blue-white-collection-showcase'}
      className={`group rounded-2xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-shadow duration-200 ${
        isGold
          ? 'bg-[#081529] border-[#C89D4A]/45 text-white'
          : 'bg-white border-slate-200 text-[#081529]'
      }`}
    >
      {/* Image Pedestal Column (5/12 desktop) */}
      <div
        className={`lg:col-span-5 relative flex flex-col justify-between p-5 sm:p-6 min-h-[290px] sm:min-h-[340px] ${
          isGold
            ? 'bg-gradient-to-br from-[#040914] via-[#071122] to-[#0B172B] border-b lg:border-b-0 lg:border-e border-[#C89D4A]/25'
            : 'bg-gradient-to-br from-[#FFFFFF] via-[#F4F8FD] to-[#E5F1FC] border-b lg:border-b-0 lg:border-e border-slate-200'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs">
          <span
            className={`font-semibold tracking-wider uppercase ${
              isGold ? 'text-[#DBB76C]' : 'text-[#0284C7]'
            }`}
          >
            {isGold ? 'Black & Gold Edition' : 'Signature Line'}
          </span>
          {isGold ? (
            <Award className="w-4 h-4 text-[#C89D4A]" aria-hidden="true" />
          ) : (
            <Droplets className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
          )}
        </div>

        {/* Visual Frame: Real Photograph with object-contain OR Honest Typographic Architecture */}
        {displayPhotoUrl && !imgFailed ? (
          <div className="my-4 flex-1 flex items-center justify-center rounded-xl overflow-hidden">
            <img
              src={displayPhotoUrl}
              alt={`1000 GALAXY ${collection.name}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-[260px] w-full h-full object-contain transition-transform duration-300 lg:group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <div className="my-auto py-8 flex flex-col items-center text-center space-y-3">
            <GalaxyLogoMark tone={isGold ? 'dark' : 'light'} size={64} />
            <div className="space-y-1">
              <p
                dir="ltr"
                className={`font-display text-lg font-extrabold tracking-wide ${
                  isGold ? 'text-white' : 'text-[#081529]'
                }`}
              >
                <span className={isGold ? 'text-[#DBB76C]' : 'text-[#0284C7]'}>
                  1000
                </span>{' '}
                GALAXY
              </p>
              <p
                className={`text-xs font-medium ${
                  isGold ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {collection.name}
              </p>
            </div>
            <div
              className={`inline-flex items-center gap-1.5 text-[11px] pt-1 ${
                isGold ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <Camera
                className={`w-3.5 h-3.5 ${
                  isGold ? 'text-[#C89D4A]' : 'text-[#0284C7]'
                }`}
                aria-hidden="true"
              />
              <span>Genuine photograph uploadable in Admin</span>
            </div>
          </div>
        )}

        {/* Photo View Switcher if both Primary & Multi-Size Range photographs exist */}
        {hasPrimary && hasRange && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setActivePhotoMode('primary');
                setImgFailed(false);
              }}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                activePhotoMode === 'primary'
                  ? isGold
                    ? 'bg-[#C89D4A] text-[#081529]'
                    : 'bg-[#081529] text-white'
                  : isGold
                  ? 'bg-slate-800 text-slate-300 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              Collection View
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePhotoMode('range');
                setImgFailed(false);
              }}
              className={`px-3 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                activePhotoMode === 'range'
                  ? isGold
                    ? 'bg-[#C89D4A] text-[#081529]'
                    : 'bg-[#081529] text-white'
                  : isGold
                  ? 'bg-slate-800 text-slate-300 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              Range Gallery
            </button>
          </div>
        )}
      </div>

      {/* Collection Details, Interactive Sizes & Enquiry CTA Column (7/12 desktop) */}
      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-3">
          <div
            className={`flex flex-wrap items-center gap-2 text-xs ${
              isGold ? 'text-[#DBB76C]' : 'text-[#0284C7]'
            }`}
          >
            <span className="font-semibold">{collection.tagline}</span>
            <span aria-hidden="true">·</span>
            <span className={isGold ? 'text-slate-300' : 'text-slate-500'}>
              {availabilityLabel}
            </span>
          </div>

          <h3
            className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isGold ? 'text-white' : 'text-[#081529]'
            }`}
          >
            {collection.name}
          </h3>

          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isGold ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {collection.description}
          </p>
        </div>

        {/* Confirmed Bottle Sizes Selector */}
        <div className="space-y-2.5">
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              isGold ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Available Bottle Sizes
          </p>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={`Select ${collection.name} bottle size`}
          >
            {displaySizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                    isSelected
                      ? isGold
                        ? 'bg-[#C89D4A] text-[#081529]'
                        : 'bg-[#081529] text-white'
                      : isGold
                      ? 'bg-[#0F2342] text-slate-200 border border-[#C89D4A]/40 hover:border-[#C89D4A]'
                      : 'bg-[#F8FAFC] text-[#081529] border border-slate-200 hover:border-[#0284C7]'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{size}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Metadata Specification Grid */}
        <dl
          className={`pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs ${
            isGold ? 'border-slate-700/80' : 'border-slate-200/80'
          }`}
        >
          <div>
            <dt className={isGold ? 'text-slate-400' : 'text-slate-500'}>
              Ideal Applications
            </dt>
            <dd
              className={`mt-1 font-semibold ${
                isGold ? 'text-slate-100' : 'text-[#081529]'
              }`}
            >
              {collection.intendedUse}
            </dd>
          </div>
          <div>
            <dt className={isGold ? 'text-slate-400' : 'text-slate-500'}>
              {t.products.packagingLabel}
            </dt>
            <dd
              className={`mt-1 font-semibold ${
                isGold ? 'text-slate-100' : 'text-[#081529]'
              }`}
            >
              {isConfiguredValue(collection.packagingNote)
                ? collection.packagingNote
                : `Confirmed on enquiry · ${config.business.city}`}
            </dd>
          </div>
        </dl>

        {/* Primary Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={handleEnquireClick}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
              isGold
                ? 'bg-[#C89D4A] text-[#081529] hover:bg-[#DBB76C]'
                : 'bg-[#081529] text-white hover:bg-[#0F2342]'
            }`}
          >
            <span>
              {selectedSize
                ? `Enquire ${collection.name} (${selectedSize})`
                : `Enquire ${collection.name}`}
            </span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </button>

          <span
            className={`text-xs ${
              isGold ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Direct Plant Desk · Kalaburagi
          </span>
        </div>
      </div>
    </article>
  );
}
