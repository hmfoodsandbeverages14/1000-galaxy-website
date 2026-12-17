import React from 'react';
import type { PageRoute, ProductItem } from '../types/site';
import { useSite } from '../context/SiteContext';
import { EnquiryPanel } from '../components/EnquiryPanel';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface EnquiryPageProps {
  selectedProduct: ProductItem | null;
  onNavigate: (route: PageRoute) => void;
}

export function EnquiryPage({ selectedProduct, onNavigate }: EnquiryPageProps) {
  const { t } = useSite();

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-3">
          <Breadcrumbs currentLabel={t.nav.enquiry} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.enquiry.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]">
            {t.enquiry.title}
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            {t.enquiry.subtitle}
          </p>
        </div>

        <EnquiryPanel initialProductNote={selectedProduct?.name} />
      </div>
    </div>
  );
}
