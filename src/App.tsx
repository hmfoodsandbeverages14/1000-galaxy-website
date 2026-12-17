/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/PWAControls';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { BusinessChatbot } from './components/BusinessChatbot';
import { HomePage } from './pages/HomePage';
import type { PageRoute, ProductItem } from './types/site';
import { isSafeHttpOrRelativeUrl } from './config/siteConfig';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const QualityPage = lazy(() =>
  import('./pages/QualityPage').then((m) => ({ default: m.QualityPage }))
);
const InfrastructurePage = lazy(() =>
  import('./pages/InfrastructurePage').then((m) => ({
    default: m.InfrastructurePage,
  }))
);
const WhyChooseUsPage = lazy(() =>
  import('./pages/WhyChooseUsPage').then((m) => ({
    default: m.WhyChooseUsPage,
  }))
);
const BranchesPage = lazy(() =>
  import('./pages/BranchesPage').then((m) => ({ default: m.BranchesPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const EnquiryPage = lazy(() =>
  import('./pages/EnquiryPage').then((m) => ({ default: m.EnquiryPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/products',
  '/quality',
  '/infrastructure',
  '/why-choose-us',
  '/branches',
  '/faq',
  '/contact',
  '/enquiry',
  '/privacy-policy',
  '/terms',
  '/admin',
];

function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(clean as PageRoute)
    ? (clean as PageRoute)
    : '/';
}

function WebsiteShell() {
  const { t, config } = useSite();
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );

  const navigate = useCallback(
    (nextRoute: PageRoute, product?: ProductItem) => {
      if (product) {
        setSelectedProduct(product);
      } else if (nextRoute !== '/enquiry') {
        setSelectedProduct(null);
      }

      if (window.location.pathname !== nextRoute) {
        window.history.pushState({}, '', nextRoute);
      }
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  useEffect(() => {
    const handlePop = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    const meta = t.seo[route] || t.seo['/'];
    document.title = meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    setMeta('meta[name="description"]', meta.description);
    setMeta('meta[property="og:title"]', meta.title);
    setMeta('meta[property="og:description"]', meta.description);
    setMeta('meta[name="twitter:title"]', meta.title);
    setMeta('meta[name="twitter:description"]', meta.description);
    if (isSafeHttpOrRelativeUrl(config.seo.defaultOgImageUrl)) {
      setMeta('meta[property="og:image"]', config.seo.defaultOgImageUrl);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      `${window.location.origin}${route === '/' ? '' : route}`
    );
  }, [route, t, config.seo.defaultOgImageUrl]);

  const pageFallback = (
    <div className="py-16 text-center text-sm text-slate-500">Loading...</div>
  );

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/products':
        return <ProductsPage onNavigate={navigate} />;
      case '/quality':
        return <QualityPage onNavigate={navigate} />;
      case '/infrastructure':
        return <InfrastructurePage onNavigate={navigate} />;
      case '/why-choose-us':
        return <WhyChooseUsPage onNavigate={navigate} />;
      case '/branches':
        return <BranchesPage onNavigate={navigate} />;
      case '/faq':
        return <FaqPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} />;
      case '/enquiry':
        return (
          <EnquiryPage
            selectedProduct={selectedProduct}
            onNavigate={navigate}
          />
        );
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case '/terms':
        return <TermsPage onNavigate={navigate} />;
      case '/admin':
        return <AdminPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#081529]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#081529] focus:text-white focus:rounded-lg text-xs font-semibold"
      >
        Skip to main content
      </a>
      <Header currentRoute={route} onNavigate={(r) => navigate(r)} />
      <main id="main-content" className="flex-1">
        <Suspense fallback={pageFallback}>{renderPage()}</Suspense>
      </main>
      <Footer onNavigate={(r) => navigate(r)} />
      {route !== '/admin' && (
        <>
          <BusinessChatbot onNavigate={(r) => navigate(r)} />
          <FloatingWhatsAppButton />
        </>
      )}
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <WebsiteShell />
    </SiteProvider>
  );
}
