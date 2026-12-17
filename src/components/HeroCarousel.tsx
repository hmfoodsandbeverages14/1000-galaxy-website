import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Factory,
  MapPin,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import type { HeroSlide, PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  buildTelUrl,
  formatFactoryFullAddress,
  isConfiguredValue,
  isSafeMediaUrl,
} from '../config/siteConfig';
import { GalaxyLogo } from './GalaxyLogo';

interface HeroCarouselProps {
  onNavigate: (route: PageRoute) => void;
}

const AUTOPLAY_INTERVAL_MS = 5000;

export function HeroCarousel({ onNavigate }: HeroCarouselProps) {
  const { config, language, t } = useSite();
  const [index, setIndex] = useState(0);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const slides: HeroSlide[] = useMemo(() => {
    const active = config.heroSlides
      .filter((s) => s.active)
      .sort((a, b) => a.order - b.order);
    return active.length > 0
      ? active
      : [
          {
            id: 'fallback-slide',
            order: 1,
            active: true,
            eyebrow: t.home.heroEyebrow,
            headline: t.home.heroHeadline,
            description: t.home.heroSubheadline,
            primaryCtaLabel: t.common.exploreProducts,
            primaryCtaRoute: '/products',
            secondaryCtaLabel: t.common.contactUs,
            secondaryCtaRoute: '/contact',
            visualMode: 'brand-showcase',
          },
        ];
  }, [config.heroSlides, t]);

  const safeIndex = index % slides.length;
  const current = slides[safeIndex];

  const goNext = useCallback(
    (pauseAfter = false) => {
      setIndex((prev) => (prev + 1) % slides.length);
      if (pauseAfter) setIsAutoplayPaused(true);
    },
    [slides.length]
  );

  const goPrev = useCallback(
    (pauseAfter = false) => {
      setIndex((prev) => (prev - 1 + slides.length) % slides.length);
      if (pauseAfter) setIsAutoplayPaused(true);
    },
    [slides.length]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion && videoRef.current) {
      videoRef.current.pause();
      setIsVideoPaused(true);
    }
  }, [safeIndex, prefersReducedMotion]);

  // 5-second autoplay respecting hover, user pause, tab visibility & reduced motion
  useEffect(() => {
    if (
      slides.length <= 1 ||
      isAutoplayPaused ||
      isHoverPaused ||
      prefersReducedMotion
    ) {
      return;
    }

    let timer: number | undefined;
    const startTimer = () => {
      if (document.hidden) return;
      timer = window.setInterval(() => {
        if (!document.hidden) {
          setIndex((prev) => (prev + 1) % slides.length);
        }
      }, AUTOPLAY_INTERVAL_MS);
    };

    const handleVisibility = () => {
      if (document.hidden && timer !== undefined) {
        window.clearInterval(timer);
        timer = undefined;
      } else if (!document.hidden && timer === undefined) {
        startTimer();
      }
    };

    startTimer();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [slides.length, isAutoplayPaused, isHoverPaused, prefersReducedMotion]);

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
      if (isRtl) goPrev(true);
      else goNext(true);
    } else {
      if (isRtl) goNext(true);
      else goPrev(true);
    }
  };

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      videoRef.current.pause();
      setIsVideoPaused(true);
    }
  };

  const uploadedFactoryPhoto = config.factoryGallery.find((p) =>
    isSafeMediaUrl(p.webpUrl || p.imageUrl)
  );
  const bluePhoto =
    config.collections?.blueWhite?.primaryImageUrl ||
    config.products.find(
      (p) => p.visualStyle === 'blue-white' && isSafeMediaUrl(p.imageUrl)
    )?.imageUrl ||
    '';
  const blackPhoto =
    config.collections?.blackGold?.primaryImageUrl ||
    config.products.find(
      (p) => p.visualStyle === 'black-gold' && isSafeMediaUrl(p.imageUrl)
    )?.imageUrl ||
    '';

  const fullAddress =
    formatFactoryFullAddress(config.business) ||
    'Opposite Patil Saradgi Dall Mill, Kapnoor / Kapanoor Industrial Area, Kalaburagi, Karnataka – 585104, India';

  const primaryTel = buildTelUrl(config.contact.phone);
  const secondaryTel = buildTelUrl(config.contact.secondaryPhone);

  const getSlideMedia = (slide: HeroSlide) => {
    const hasMp4 = isSafeMediaUrl(slide.videoMp4Url);
    const hasWebm = isSafeMediaUrl(slide.videoWebmUrl);
    const hasVideo = slide.visualMode === 'video-banner' && (hasMp4 || hasWebm);

    const desktopImg = isSafeMediaUrl(slide.desktopImageUrl)
      ? slide.desktopImageUrl!
      : slide.id === 'slide-kapnoor-plant' && uploadedFactoryPhoto
      ? uploadedFactoryPhoto.webpUrl || uploadedFactoryPhoto.imageUrl
      : '';
    const mobileImg = isSafeMediaUrl(slide.mobileImageUrl)
      ? slide.mobileImageUrl!
      : desktopImg;
    const posterImg = isSafeMediaUrl(slide.posterImageUrl)
      ? slide.posterImageUrl
      : desktopImg;

    return { hasVideo, hasMp4, hasWebm, desktopImg, mobileImg, posterImg };
  };

  const resolveSlideCopy = (slide: HeroSlide) => {
    const isBrandLead = slide.id === 'slide-signature-brand';
    if (language === 'en') {
      return {
        eyebrow: slide.eyebrow,
        headline: isBrandLead
          ? config.copy.heroHeadline || slide.headline
          : slide.headline,
        description: isBrandLead
          ? config.copy.heroSubheadline || slide.description
          : slide.description,
        primaryCta: slide.primaryCtaLabel,
        secondaryCta: slide.secondaryCtaLabel,
      };
    }
    return {
      eyebrow: isBrandLead ? t.home.heroEyebrow : slide.eyebrow,
      headline: isBrandLead ? t.home.heroHeadline : slide.headline,
      description: isBrandLead ? t.home.heroSubheadline : slide.description,
      primaryCta: isBrandLead ? t.common.exploreProducts : slide.primaryCtaLabel,
      secondaryCta: isBrandLead
        ? t.common.requestEnquiry
        : slide.secondaryCtaLabel,
    };
  };

  const currentMedia = getSlideMedia(current);
  const currentCopy = resolveSlideCopy(current);
  const isLightBlueSlide =
    current.visualMode === 'blue-white-showcase' &&
    !currentMedia.desktopImg &&
    !currentMedia.hasVideo;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="1000 GALAXY Featured Brand Showcase"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      onFocusCapture={() => setIsHoverPaused(true)}
      onBlurCapture={() => setIsHoverPaused(false)}
      onKeyDown={(e) => {
        if (slides.length <= 1) return;
        const isRtl = document.documentElement.dir === 'rtl';
        if (e.key === 'ArrowLeft') {
          if (isRtl) goNext(true);
          else goPrev(true);
        } else if (e.key === 'ArrowRight') {
          if (isRtl) goPrev(true);
          else goNext(true);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative bg-[#050D1A] border-b border-slate-200"
    >
      {/* Full-Width Cohesive Hero Stage */}
      <div
        id="hero-carousel-stage"
        className={`relative w-full min-h-[470px] sm:min-h-[520px] lg:min-h-[570px] overflow-hidden transition-colors duration-500 ${
          isLightBlueSlide
            ? 'bg-gradient-to-br from-[#F4F8FD] via-[#EBF3FC] to-[#DCEBFA] text-[#081529]'
            : 'bg-gradient-to-br from-[#050D1A] via-[#081529] to-[#0F2342] text-white'
        }`}
      >
        {/* Background Layer for Photo/Video Slides */}
        {currentMedia.hasVideo ? (
          <div className="absolute inset-0">
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              poster={currentMedia.posterImg || undefined}
              className="w-full h-full object-cover"
            >
              {currentMedia.hasWebm && (
                <source src={current.videoWebmUrl} type="video/webm" />
              )}
              {currentMedia.hasMp4 && (
                <source src={current.videoMp4Url} type="video/mp4" />
              )}
            </video>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#050D1A]/90 via-[#050D1A]/65 to-[#050D1A]/35"
            />
          </div>
        ) : currentMedia.desktopImg || currentMedia.mobileImg ? (
          <div className="absolute inset-0">
            <picture className="block w-full h-full">
              {currentMedia.mobileImg && (
                <source media="(max-width: 640px)" srcSet={currentMedia.mobileImg} />
              )}
              <img
                src={currentMedia.desktopImg || currentMedia.mobileImg}
                alt={currentCopy.headline}
                loading="eager"
                decoding="sync"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </picture>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#050D1A]/92 via-[#050D1A]/70 to-[#050D1A]/35"
            />
          </div>
        ) : (
          /* Subtle geometric luxury architectural radial accent — zero noisy patterns */
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className={`absolute -top-32 -end-24 w-[480px] h-[480px] rounded-full blur-3xl ${
                isLightBlueSlide ? 'bg-[#0284C7]/15' : 'bg-[#0284C7]/18'
              }`}
            />
            <div
              className={`absolute -bottom-32 -start-24 w-[420px] h-[420px] rounded-full blur-3xl ${
                isLightBlueSlide ? 'bg-[#081529]/5' : 'bg-[#C89D4A]/12'
              }`}
            />
          </div>
        )}

        {/* Unified Foreground Composition Grid */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-24">
          <div
            key={current.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center animate-[fadeIn_350ms_ease-out]"
          >
            {/* Left / Story Column */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-5">
              <p
                className={`text-xs font-semibold tracking-[0.16em] uppercase ${
                  isLightBlueSlide ? 'text-[#0284C7]' : 'text-[#DBB76C]'
                }`}
              >
                {currentCopy.eyebrow}
              </p>

              {safeIndex === 0 ? (
                <h1
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] rtl:leading-[1.4]"
                  style={{ textWrap: 'balance' }}
                >
                  {currentCopy.headline}
                </h1>
              ) : (
                <h2
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] rtl:leading-[1.4]"
                  style={{ textWrap: 'balance' }}
                >
                  {currentCopy.headline}
                </h2>
              )}

              <p
                className={`text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl ${
                  isLightBlueSlide ? 'text-slate-700' : 'text-slate-200'
                }`}
              >
                {currentCopy.description}
              </p>

              {/* Verified Context Micro-Row */}
              {current.visualMode === 'blue-white-showcase' && (
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#081529] tabular-nums">
                  Verified Formats:{' '}
                  {(config.collections?.blueWhite?.sizes || ['250 ml', '500 ml', '1000 ml']).join(' · ')}
                </p>
              )}

              {current.visualMode === 'black-gold-showcase' && (
                <p className="font-mono text-xs sm:text-sm font-semibold text-[#DBB76C] tabular-nums">
                  Confirmed Formats:{' '}
                  {(config.collections?.blackGold?.sizes?.length
                    ? config.collections.blackGold.sizes
                    : ['250 ml', '500 ml', '1000 ml']
                  ).join(' · ')}
                </p>
              )}

              {current.visualMode === 'trade-cta' && (primaryTel || secondaryTel) && (
                <div dir="ltr" className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-white">
                  {primaryTel && (
                    <a
                      href={primaryTel}
                      className="inline-flex items-center gap-1.5 hover:text-[#DBB76C] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#DBB76C]" aria-hidden="true" />
                      <span>{config.contact.phone}</span>
                    </a>
                  )}
                  {secondaryTel && (
                    <a
                      href={secondaryTel}
                      className="inline-flex items-center gap-1.5 hover:text-[#DBB76C] transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#DBB76C]" aria-hidden="true" />
                      <span>{config.contact.secondaryPhone}</span>
                    </a>
                  )}
                </div>
              )}

              {/* Primary + Secondary CTAs */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(current.primaryCtaRoute)}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    isLightBlueSlide
                      ? 'bg-[#081529] text-white hover:bg-[#0F2342]'
                      : 'bg-[#C89D4A] text-[#081529] hover:bg-[#DBB76C]'
                  }`}
                >
                  <span>{currentCopy.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate(current.secondaryCtaRoute)}
                  className={`inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap border ${
                    isLightBlueSlide
                      ? 'border-slate-300 bg-white text-[#081529] hover:bg-slate-50'
                      : 'border-slate-500/70 bg-white/5 text-white hover:bg-white/10'
                  }`}
                >
                  {currentCopy.secondaryCta}
                </button>

                {currentMedia.hasVideo && (
                  <button
                    type="button"
                    onClick={toggleVideo}
                    aria-label={isVideoPaused ? 'Play video' : 'Pause video'}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg border border-slate-500/60 bg-black/30 text-white text-xs font-medium cursor-pointer"
                  >
                    {isVideoPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    <span>{isVideoPaused ? 'Play Video' : 'Pause Video'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right / Visual Anchor Column */}
            <div className="lg:col-span-5">
              {current.visualMode === 'blue-white-showcase' ? (
                <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-5 sm:p-6 shadow-sm space-y-4">
                  {bluePhoto ? (
                    <div className="aspect-[4/3] rounded-xl bg-[#F4F8FD] overflow-hidden flex items-center justify-center">
                      <img
                        src={bluePhoto}
                        alt="1000 GALAXY Blue & White Collection"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-3"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] rounded-xl border border-slate-200 bg-gradient-to-br from-[#FFFFFF] via-[#F4F8FD] to-[#E5F1FC] p-6 flex flex-col justify-between text-[#081529]">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold tracking-wider text-[#0284C7] uppercase">
                          Signature Everyday Line
                        </span>
                        <Droplets className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                      </div>
                      <div className="my-auto text-center space-y-2">
                        <GalaxyLogo
                          variant="header"
                          logoUrl={config.business.logoUrl}
                          brandName={config.business.brandName}
                          subtitle="Blue & White Collection"
                          className="justify-center"
                        />
                        <p className="font-mono text-xs font-semibold text-[#081529] tabular-nums pt-1">
                          {(config.collections?.blueWhite?.sizes || ['250 ml', '500 ml', '1000 ml']).join(' · ')}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                        <span>Authentic collection photo uploadable in Admin</span>
                      </p>
                    </div>
                  )}
                </div>
              ) : current.visualMode === 'black-gold-showcase' ? (
                <div className="rounded-2xl border border-[#C89D4A]/45 bg-[#060C18]/90 p-5 sm:p-6 space-y-4">
                  {blackPhoto ? (
                    <div className="aspect-[4/3] rounded-xl bg-[#040914] overflow-hidden flex items-center justify-center">
                      <img
                        src={blackPhoto}
                        alt="1000 GALAXY Black Collection"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-3"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/3] rounded-xl border border-[#C89D4A]/30 bg-gradient-to-br from-[#050B16] via-[#0B172B] to-[#081529] p-6 flex flex-col justify-between text-white">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold tracking-wider text-[#DBB76C] uppercase">
                          Black &amp; Gold Hospitality
                        </span>
                        <Award className="w-4 h-4 text-[#C89D4A]" aria-hidden="true" />
                      </div>
                      <div className="my-auto flex justify-center">
                        <GalaxyLogo
                          variant="seal"
                          logoUrl={config.business.logoUrl}
                          brandName={config.business.brandName}
                          subtitle="Black Collection"
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#C89D4A]" aria-hidden="true" />
                        <span>Authentic hospitality photo uploadable in Admin</span>
                      </p>
                    </div>
                  )}
                </div>
              ) : current.visualMode === 'image-banner' &&
                !currentMedia.desktopImg &&
                !currentMedia.mobileImg ? (
                <div className="rounded-2xl border border-slate-700/80 bg-[#0B172B]/85 p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between text-[#DBB76C]">
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Kapnoor Plant Facility
                    </span>
                    <Factory className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-bold text-white">
                    {config.business.brandName} Bottling Plant
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#DBB76C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{fullAddress}</span>
                  </p>
                  <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>Kapnoor Plant Photo Documentation</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/infrastructure')}
                      className="text-[#DBB76C] font-semibold hover:underline cursor-pointer"
                    >
                      Explore Plant Gallery →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#C89D4A]/35 bg-[#081529]/80 backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <GalaxyLogo
                    variant="seal"
                    logoUrl={config.business.logoUrl}
                    brandName={config.business.brandName}
                    subtitle="Packaged Drinking Water"
                  />
                  <div className="w-full pt-4 border-t border-slate-700/70 grid grid-cols-2 gap-4 text-start text-xs">
                    <div>
                      <p className="text-slate-400">Primary Line</p>
                      <p className="font-semibold text-white mt-0.5">
                        Blue &amp; White Collection
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">Hospitality Line</p>
                      <p className="font-semibold text-[#DBB76C] mt-0.5">
                        Black &amp; Gold Edition
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Attached Slider Controls Anchored Cleanly Inside Bottom Hero Strip */}
        {slides.length > 1 && (
          <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-5 sm:pb-6">
            <div
              className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                isLightBlueSlide ? 'border-slate-300/80' : 'border-white/15'
              }`}
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => goPrev(true)}
                  aria-label="Previous slide"
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                    isLightBlueSlide
                      ? 'border-slate-300 bg-white text-[#081529] hover:bg-slate-50'
                      : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Hero slide indicators"
                >
                  {slides.map((s, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setIndex(idx);
                          setIsAutoplayPaused(true);
                        }}
                        aria-label={`Slide ${idx + 1}: ${s.headline}`}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                          active
                            ? isLightBlueSlide
                              ? 'w-7 bg-[#081529]'
                              : 'w-7 bg-[#C89D4A]'
                            : isLightBlueSlide
                            ? 'w-2.5 bg-slate-300 hover:bg-slate-400'
                            : 'w-2.5 bg-white/35 hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => goNext(true)}
                  aria-label="Next slide"
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                    isLightBlueSlide
                      ? 'border-slate-300 bg-white text-[#081529] hover:bg-slate-50'
                      : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAutoplayPaused((p) => !p)}
                  aria-label={isAutoplayPaused ? 'Resume slide rotation' : 'Pause slide rotation'}
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                    isLightBlueSlide
                      ? 'border-slate-300 bg-white text-[#081529] hover:bg-slate-50'
                      : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {isAutoplayPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>

                <span
                  className={`ms-1 font-mono text-xs font-semibold tabular-nums shrink-0 ${
                    isLightBlueSlide ? 'text-[#081529]' : 'text-white'
                  }`}
                >
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(slides.length).padStart(2, '0')}
                </span>
              </div>

              <p
                className={`hidden md:block text-xs truncate max-w-xs ${
                  isLightBlueSlide ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {currentCopy.eyebrow}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Clean White 4-Pillar Trust Bar Directly Below Hero Slider */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-slate-200 rtl:lg:divide-x-reverse">
          <div className="lg:pe-6">
            <p className="text-xs font-medium text-slate-500">
              {t.home.pillarIdentityLabel}
            </p>
            <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#081529]">
              {t.home.pillarIdentityVal}
            </p>
          </div>
          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500">
              {t.home.pillarReserveLabel}
            </p>
            <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#081529]">
              {t.home.pillarReserveVal}
            </p>
          </div>
          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500">
              {t.home.pillarChannelsLabel}
            </p>
            <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#081529]">
              {t.home.pillarChannelsVal}
            </p>
          </div>
          <div className="lg:ps-6">
            <p className="text-xs font-medium text-slate-500">
              {t.home.pillarQualityLabel}
            </p>
            <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#081529]">
              {t.home.pillarQualityVal}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
