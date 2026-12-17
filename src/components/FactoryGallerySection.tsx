import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Maximize2,
  X,
} from 'lucide-react';
import type {
  FactoryGalleryCategory,
  PageRoute,
} from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  FACTORY_GALLERY_CATEGORIES,
  getPublicPhotoTitle,
  isSafeMediaUrl,
} from '../config/siteConfig';

interface FactoryGallerySectionProps {
  onNavigate?: (route: PageRoute) => void;
  defaultCategory?: FactoryGalleryCategory | 'all';
  compact?: boolean;
  eyebrow?: string;
  heading?: string;
}

export function FactoryGallerySection({
  onNavigate,
  defaultCategory = 'all',
  compact = false,
  eyebrow,
  heading,
}: FactoryGallerySectionProps) {
  const { config, t } = useSite();
  const [selectedCategory, setSelectedCategory] = useState<
    FactoryGalleryCategory | 'all'
  >(defaultCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const validPhotos = useMemo(
    () =>
      config.factoryGallery.filter((item) =>
        isSafeMediaUrl(item.webpUrl || item.imageUrl)
      ),
    [config.factoryGallery]
  );

  const categoriesToDisplay = useMemo(
    () =>
      selectedCategory === 'all'
        ? FACTORY_GALLERY_CATEGORIES
        : FACTORY_GALLERY_CATEGORIES.filter((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  // Flattened ordered list of currently visible photographs for lightbox Prev/Next navigation
  const visiblePhotosWithMeta = useMemo(() => {
    const list: Array<{
      id: string;
      src: string;
      title: string;
      caption: string;
      altText: string;
      categoryLabel: string;
    }> = [];
    for (const cat of categoriesToDisplay) {
      const catPhotos = validPhotos.filter((p) => p.category === cat.id);
      for (const p of catPhotos) {
        const displayTitle = getPublicPhotoTitle(p.title, cat.label);
        list.push({
          id: p.id,
          src: p.webpUrl || p.imageUrl,
          title: displayTitle,
          caption: p.caption || cat.description,
          altText: p.altText && !/^\d{5,}$/.test(p.altText) ? p.altText : `${displayTitle} — 1000 GALAXY Kalaburagi`,
          categoryLabel: cat.label,
        });
      }
    }
    return list;
  }, [categoriesToDisplay, validPhotos]);

  const activeLightboxPhoto =
    lightboxIndex !== null &&
    lightboxIndex >= 0 &&
    lightboxIndex < visiblePhotosWithMeta.length
      ? visiblePhotosWithMeta[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrevPhoto = useCallback(() => {
    if (visiblePhotosWithMeta.length <= 1) return;
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visiblePhotosWithMeta.length) % visiblePhotosWithMeta.length
    );
  }, [visiblePhotosWithMeta.length]);

  const showNextPhoto = useCallback(() => {
    if (visiblePhotosWithMeta.length <= 1) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotosWithMeta.length
    );
  }, [visiblePhotosWithMeta.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        const isRtl = document.documentElement.dir === 'rtl';
        if (isRtl) showNextPhoto();
        else showPrevPhoto();
      } else if (e.key === 'ArrowRight') {
        const isRtl = document.documentElement.dir === 'rtl';
        if (isRtl) showPrevPhoto();
        else showNextPhoto();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, closeLightbox, showPrevPhoto, showNextPhoto]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(deltaX) < 44 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    const isRtl = document.documentElement.dir === 'rtl';
    if (deltaX < 0) {
      if (isRtl) showPrevPhoto();
      else showNextPhoto();
    } else {
      if (isRtl) showNextPhoto();
      else showPrevPhoto();
    }
  };

  return (
    <section
      aria-labelledby="factory-gallery-heading"
      className={
        compact
          ? 'py-12 sm:py-16 bg-white border-y border-slate-200'
          : 'space-y-8'
      }
    >
      <div
        className={
          compact
            ? 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8'
            : 'space-y-8'
        }
      >
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              {eyebrow || t.home.galleryEyebrow}
            </p>
            <h2
              id="factory-gallery-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#081529]"
              style={{ textWrap: 'balance' }}
            >
              {heading || t.home.galleryTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Visual documentation of our Kapnoor Industrial Area manufacturing infrastructure, treatment zones, laboratory testing, and packaging operations.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/admin')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-slate-300 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
            >
              <ImagePlus className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
              <span>Manage Facility Photos</span>
            </button>
          )}
        </div>

        {/* Clean Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Facility documentation categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#081529] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Facility Areas
          </button>
          {FACTORY_GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Facility Photo Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesToDisplay.map((category) => {
            const sectionPhotos = validPhotos.filter(
              (p) => p.category === category.id
            );
            return (
              <article
                key={category.id}
                data-gallery-category={category.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-sm"
              >
                {/* Clean Corporate Category Header (No technical numbering or asset counts) */}
                <div className="p-5 border-b border-slate-200 bg-white space-y-1.5">
                  <p className="text-[11px] font-semibold tracking-wider text-[#0284C7] uppercase">
                    Kapnoor Plant · Kalaburagi
                  </p>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#081529]">
                    {category.label}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Photos Grid or Clean Neutral Placeholder */}
                <div className="p-4 flex-1 flex flex-col justify-center">
                  {sectionPhotos.length > 0 ? (
                    <div
                      className={`grid gap-3 ${
                        sectionPhotos.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                      }`}
                    >
                      {sectionPhotos.map((photo) => {
                        const src = photo.webpUrl || photo.imageUrl;
                        const displayTitle = getPublicPhotoTitle(
                          photo.title,
                          category.label
                        );
                        const flatIndex = visiblePhotosWithMeta.findIndex(
                          (item) => item.id === photo.id
                        );
                        return (
                          <div
                            key={photo.id}
                            className="group relative rounded-xl overflow-hidden border border-slate-200 bg-white shadow-2xs"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxIndex(flatIndex >= 0 ? flatIndex : 0)
                              }
                              aria-label={`View larger image: ${displayTitle}`}
                              className="relative block w-full aspect-[4/3] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                            >
                              <img
                                src={src}
                                alt={`${displayTitle} — 1000 GALAXY Kalaburagi`}
                                loading="lazy"
                                decoding="async"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                              />
                              <span
                                aria-hidden="true"
                                className="absolute top-2 end-2 w-8 h-8 rounded-lg bg-[#081529]/80 text-white inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Maximize2 className="w-4 h-4" />
                              </span>
                            </button>
                            <div className="p-3 bg-white">
                              <p className="text-xs font-bold text-[#081529] truncate">
                                {displayTitle}
                              </p>
                              {photo.caption && (
                                <p className="text-[11px] text-slate-600 line-clamp-2 mt-0.5 leading-snug">
                                  {photo.caption}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="aspect-[4/3] rounded-xl border border-dashed border-slate-300 bg-white p-5 flex flex-col items-center justify-center text-center space-y-2.5">
                      <div className="w-10 h-10 rounded-full bg-[#F0F7FF] text-[#0284C7] flex items-center justify-center">
                        <Camera className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <p className="text-xs font-bold text-[#081529]">
                        {category.label}
                      </p>
                      <p className="text-[11px] text-slate-500 leading-relaxed max-w-[235px]">
                        Verified facility photographs for this area can be uploaded directly in the Admin gallery manager.
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Responsive Lightbox Modal with Prev/Next, Keyboard & Touch Swipe */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#050D1A]/90 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden border border-slate-200 shadow-2xl"
          >
            {/* Top Lightbox Header */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                  {activeLightboxPhoto.categoryLabel}
                </p>
                <h3 className="font-display text-sm sm:text-base font-bold text-[#081529] truncate">
                  {activeLightboxPhoto.title}
                </h3>
                {activeLightboxPhoto.caption && (
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                    {activeLightboxPhoto.caption}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {visiblePhotosWithMeta.length > 1 && (
                  <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums px-2">
                    {lightboxIndex + 1} / {visiblePhotosWithMeta.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close full image view"
                  className="w-10 h-10 rounded-lg hover:bg-slate-100 inline-flex items-center justify-center text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image Stage + Prev / Next Navigation Controls */}
            <div className="relative bg-[#050D1A] max-h-[75vh] min-h-[260px] flex items-center justify-center overflow-hidden">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.altText}
                className="max-h-[75vh] w-auto object-contain select-none"
              />

              {visiblePhotosWithMeta.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevPhoto}
                    aria-label="Previous facility photograph"
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#081529] hover:bg-white shadow-lg inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    aria-label="Next facility photograph"
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#081529] hover:bg-white shadow-lg inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
