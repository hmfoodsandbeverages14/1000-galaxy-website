import React from 'react';
import { ArrowRight, ExternalLink, Phone } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  buildFactoryMapsSearchUrl,
  buildMailtoEnquiryUrl,
  buildTelUrl,
  formatFactoryFullAddress,
  isConfiguredValue,
} from '../config/siteConfig';
import { GalaxyLogo } from './GalaxyLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { config, t } = useSite();

  const COMPANY_LINKS: Array<{ label: string; route: PageRoute }> = [
    { label: t.nav.home, route: '/' },
    { label: t.nav.about, route: '/about' },
    { label: t.nav.products, route: '/products' },
    { label: t.nav.quality, route: '/quality' },
    { label: t.nav.infrastructure, route: '/infrastructure' },
  ];

  const SUPPORT_LINKS: Array<{ label: string; route: PageRoute }> = [
    { label: t.nav.whyChoose, route: '/why-choose-us' },
    { label: t.nav.branches, route: '/branches' },
    { label: t.nav.faq, route: '/faq' },
    { label: t.nav.contact, route: '/contact' },
    { label: t.nav.enquiry, route: '/enquiry' },
    { label: t.nav.privacy, route: '/privacy-policy' },
    { label: t.nav.terms, route: '/terms' },
  ];

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    e.preventDefault();
    onNavigate(route);
  };

  const hasLegal = isConfiguredValue(config.business.legalCompanyName);
  const telUrl = buildTelUrl(config.contact.phone);
  const secondaryTelUrl = buildTelUrl(config.contact.secondaryPhone);
  const mailUrl = buildMailtoEnquiryUrl(
    config.contact.email,
    `${config.business.brandName} Enquiry`,
    ''
  );
  const formattedAddress = formatFactoryFullAddress(config.business);
  const mapsUrl = buildFactoryMapsSearchUrl(config.business);

  const hasAnyDeskDetail =
    hasLegal ||
    Boolean(telUrl) ||
    Boolean(secondaryTelUrl) ||
    Boolean(mailUrl) ||
    Boolean(formattedAddress) ||
    config.branches.length > 0;

  return (
    <footer className="bg-[#081529] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D4A] rounded-sm"
            >
              <GalaxyLogo
                variant="footer"
                logoUrl={config.business.logoUrl}
                brandName={config.business.brandName}
              />
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              {config.copy.footerSummary}
            </p>
            <p className="text-xs text-[#DBB76C] font-medium">
              {config.business.tagline}
            </p>
          </div>

          {/* Brand & Standards */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white mb-3.5">
              {t.footer.brandSection}
            </h2>
            <ul className="space-y-2 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(e, item.route)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Enquiries & Information */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white mb-3.5">
              {t.footer.supportSection}
            </h2>
            <ul className="space-y-2 text-sm">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleLink(e, item.route)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Business Desk */}
          <div className="space-y-3 text-sm">
            <h2 className="font-display text-sm font-semibold text-white mb-3.5">
              {t.footer.deskSection}
            </h2>

            {hasAnyDeskDetail ? (
              <div className="space-y-2.5">
                {hasLegal && (
                  <div>
                    <span className="block text-xs text-slate-400">
                      Legal Business Name
                    </span>
                    <span className="text-slate-100 font-medium">
                      {config.business.legalCompanyName}
                    </span>
                  </div>
                )}

                {(telUrl || secondaryTelUrl) && (
                  <div>
                    <span className="block text-xs text-slate-400 mb-1">
                      Official Phone Numbers
                    </span>
                    <div dir="ltr" className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {telUrl && (
                        <a
                          href={telUrl}
                          className="inline-flex items-center gap-1.5 text-slate-100 font-semibold hover:text-[#DBB76C] transition-colors tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#DBB76C]" aria-hidden="true" />
                          <span>{config.contact.phone}</span>
                        </a>
                      )}
                      {secondaryTelUrl && (
                        <a
                          href={secondaryTelUrl}
                          className="inline-flex items-center gap-1.5 text-slate-100 font-semibold hover:text-[#DBB76C] transition-colors tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#DBB76C]" aria-hidden="true" />
                          <span>{config.contact.secondaryPhone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {mailUrl && (
                  <div>
                    <span className="block text-xs text-slate-400">Email</span>
                    <a
                      href={mailUrl}
                      className="text-slate-100 hover:text-[#DBB76C] transition-colors break-all"
                    >
                      {config.contact.email}
                    </a>
                  </div>
                )}

                {formattedAddress && (
                  <div className="space-y-1">
                    <span className="block text-xs text-slate-400">
                      Plant &amp; Office Address
                    </span>
                    <span className="block text-slate-200 leading-relaxed text-xs sm:text-sm">
                      {formattedAddress}
                    </span>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#DBB76C] hover:text-white transition-colors pt-0.5"
                    >
                      <span>{t.common.openInMaps}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.footer.deskFallbackNote}
                </p>
                <a
                  href="/enquiry"
                  onClick={(e) => handleLink(e, '/enquiry')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DBB76C] hover:text-white transition-colors"
                >
                  <span>{t.nav.enquiry}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <span dir="ltr" className="inline-block">
              {config.business.brandName}
            </span>
            . All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacy-policy"
              onClick={(e) => handleLink(e, '/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              {t.nav.privacy}
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-white transition-colors"
            >
              {t.nav.terms}
            </a>
            <a
              href="/admin"
              onClick={(e) => handleLink(e, '/admin')}
              className="hover:text-white transition-colors"
            >
              {t.footer.contentSettings}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
