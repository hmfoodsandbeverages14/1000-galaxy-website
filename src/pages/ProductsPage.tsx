import React, { useMemo, useState } from 'react';
import type { CollectionConfig, PageRoute, ProductItem } from '../types/site';
import { useSite } from '../context/SiteContext';
import { CollectionShowcase } from '../components/CollectionShowcase';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface ProductsPageProps {
  onNavigate: (route: PageRoute, product?: ProductItem) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const { config, t } = useSite();
  const [filter, setFilter] = useState<'all' | 'blue-white' | 'black-gold'>('all');

  const collectionsList = useMemo(() => {
    const items: CollectionConfig[] = [];
    if (config.collections?.blueWhite?.active !== false && config.collections?.blueWhite) {
      items.push(config.collections.blueWhite);
    }
    if (config.collections?.blackGold?.active !== false && config.collections?.blackGold) {
      items.push(config.collections.blackGold);
    }
    return items;
  }, [config.collections]);

  const filteredCollections = useMemo(() => {
    if (filter === 'all') return collectionsList;
    return collectionsList.filter((c) => c.id === filter);
  }, [collectionsList, filter]);

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <Breadcrumbs currentLabel={t.nav.products} onNavigate={onNavigate} />
            <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
              {t.products.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]">
              1000 GALAXY Bottle Collections
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Our packaged drinking water portfolio is organized into two flagship collections—our everyday Blue &amp; White Collection and our hospitality-focused Black Collection.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter product collections"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start"
          >
            {[
              { id: 'all', label: `All Collections (${collectionsList.length})` },
              { id: 'blue-white', label: 'Blue & White Collection' },
              { id: 'black-gold', label: 'Black Collection' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() =>
                    setFilter(tab.id as 'all' | 'blue-white' | 'black-gold')
                  }
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#081529] text-white'
                      : 'text-slate-600 hover:text-[#081529] hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredCollections.length > 0 ? (
          <div className="space-y-6 sm:space-y-8">
            {filteredCollections.map((collection) => (
              <CollectionShowcase
                key={collection.id}
                collection={collection}
                onEnquire={(p) => onNavigate('/enquiry', p)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
            <p className="font-display text-base font-bold text-[#081529]">
              No collections visible
            </p>
            <p className="text-sm text-slate-600">
              Enable Blue &amp; White Collection or Black Collection in Admin settings, or contact us directly for supply enquiries.
            </p>
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-bold text-[#081529]">
              {t.products.ctaTitle}
            </h2>
            <p className="text-sm text-slate-600">{t.products.ctaBody}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/enquiry')}
            className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors whitespace-nowrap cursor-pointer shrink-0"
          >
            {t.common.requestEnquiry}
          </button>
        </div>
      </div>
    </div>
  );
}
