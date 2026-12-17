import React, { useEffect, useState } from 'react';
import { Globe, MapPin, Menu, Phone, X } from 'lucide-react';
import type { LanguageCode, PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { LANGUAGES } from '../i18n/translations';
import { buildTelUrl } from '../config/siteConfig';
import { GalaxyLogo } from './GalaxyLogo';
import { PWAInstallButton } from './PWAControls';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const { config, language, setLanguage, t } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);

  const enabledLangs = LANGUAGES.filter((l) =>
    config.languages.enabledLanguages.includes(l.code)
  );

  const primaryTel = buildTelUrl(config.contact.phone);
  const secondaryTel = buildTelUrl(config.contact.secondaryPhone);

  const DESKTOP_NAV: Array<{ label: string; route: PageRoute }> = [
    { label: t.nav.home, route: '/' },
    { label: t.nav.about, route: '/about' },
    { label: t.nav.products, route: '/products' },
    { label: t.nav.quality, route: '/quality' },
    { label: t.nav.contact, route: '/contact' },
  ];

  const MOBILE_NAV: Array<{ label: string; route: PageRoute }> = [
    { label: t.nav.home, route: '/' },
    { label: t.nav.about, route: '/about' },
    { label: t.nav.products, route: '/products' },
    { label: t.nav.quality, route: '/quality' },
    { label: t.nav.infrastructure, route: '/infrastructure' },
    { label: t.nav.whyChoose, route: '/why-choose-us' },
    { label: t.nav.branches, route: '/branches' },
    { label: t.nav.faq, route: '/faq' },
    { label: t.nav.contact, route: '/contact' },
    { label: t.nav.enquiry, route: '/enquiry' },
    { label: t.nav.privacy, route: '/privacy-policy' },
    { label: t.nav.terms, route: '/terms' },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Official Utility Strip — Non-Sticky */}
      <div className="bg-[#081529] text-slate-200 border-b border-slate-800/80 text-[11px] w-full">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap min-w-0">
            {primaryTel && (
              <a
                href={primaryTel}
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#DBB76C] transition-colors tabular-nums font-medium whitespace-nowrap"
              >
                <Phone className="w-3 h-3 text-[#C89D4A] shrink-0" aria-hidden="true" />
                <span>{config.contact.phone}</span>
              </a>
            )}
            {secondaryTel && (
              <a
                href={secondaryTel}
                dir="ltr"
                className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-[#DBB76C] transition-colors tabular-nums font-medium whitespace-nowrap"
              >
                <span className="text-slate-600">/</span>
                <span>{config.contact.secondaryPhone}</span>
              </a>
            )}
            <span className="hidden lg:inline-flex items-center gap-1 text-slate-400">
              <MapPin className="w-3 h-3 text-[#C89D4A]" aria-hidden="true" />
              <span>Kapnoor Industrial Area, Kalaburagi</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 flex-wrap max-w-full">
            <a
              href="/branches"
              onClick={(e) => handleLinkClick(e, '/branches')}
              className="hidden sm:inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
            >
              <span>{t.nav.branches}</span>
            </a>

            <div className="hidden sm:block">
              <PWAInstallButton compact />
            </div>

            {enabledLangs.length > 1 && (
              <div
                className="inline-flex items-center flex-wrap gap-0.5 sm:gap-1 sm:ps-1.5 sm:border-s sm:border-slate-700/80"
                role="group"
                aria-label="Website language selector"
              >
                <Globe className="w-3 h-3 text-[#C89D4A] shrink-0 hidden sm:inline" aria-hidden="true" />
                {enabledLangs.map((lang) => {
                  const active = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setLanguage(lang.code as LanguageCode)}
                      aria-pressed={active}
                      className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#C89D4A] text-[#081529] font-bold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {lang.nativeName}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Strict 3-Zone Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-2 sm:gap-6 lg:gap-8">
          {/* Zone 1: Custom Brand Emblem & Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center min-w-0 flex-1 md:flex-initial md:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm"
          >
            <GalaxyLogo
              variant="header"
              logoUrl={config.business.logoUrl}
              brandName={config.business.brandName}
            />
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600"
          >
            {DESKTOP_NAV.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-sm ${
                    active
                      ? 'text-[#081529] font-semibold'
                      : 'text-slate-600 hover:text-[#081529]'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute start-0 end-0 -bottom-0.5 h-0.5 bg-[#C89D4A]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Quick Call Action + Business Enquiry CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {primaryTel && (
              <a
                href={primaryTel}
                dir="ltr"
                aria-label={`Call ${config.contact.phone}`}
                className="sm:hidden inline-flex items-center justify-center gap-1 px-2.5 min-h-[40px] rounded-lg border border-slate-200 bg-white text-[#081529] text-xs font-semibold hover:bg-slate-50 tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => onNavigate('/enquiry')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#081529] hover:bg-[#0F2342] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
            >
              {t.nav.businessEnquiryCta}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 rounded-lg text-[#081529] hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[82vh] overflow-y-auto space-y-3"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {MOBILE_NAV.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3 py-2.5 min-h-[44px] flex items-center rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#F0F7FF] text-[#081529] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#081529]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {(primaryTel || secondaryTel) && (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Official Phone Numbers
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {primaryTel && (
                    <a
                      href={primaryTel}
                      dir="ltr"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#081529] text-xs font-semibold tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                      <span>{config.contact.phone}</span>
                    </a>
                  )}
                  {secondaryTel && (
                    <a
                      href={secondaryTel}
                      dir="ltr"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-[#F8FAFC] text-[#081529] text-xs font-semibold tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                      <span>{config.contact.secondaryPhone}</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
              <PWAInstallButton compact />
              <button
                type="button"
                onClick={() => {
                  onNavigate('/enquiry');
                  setMobileOpen(false);
                }}
                className="flex-1 inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold cursor-pointer"
              >
                {t.nav.businessEnquiryCta}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
