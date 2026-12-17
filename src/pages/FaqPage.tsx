import React, { useMemo, useState } from 'react';
import { ChevronDown, ArrowRight, Search } from 'lucide-react';
import type { FaqCategory, PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface FaqPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  const { config, t } = useSite();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(
    config.faqs[0]?.id ?? null
  );

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return config.faqs.filter((faq) => {
      const catOk = category === 'all' || faq.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q)
      );
    });
  }, [config.faqs, search, category]);

  return (
    <div className="bg-[#F8FAFC] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <Breadcrumbs currentLabel={t.nav.faq} onNavigate={onNavigate} />
          <p className="text-xs font-semibold tracking-wider text-[#0284C7] uppercase">
            {t.faq.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#081529]">
            {t.faq.title}
          </h1>
          <p className="text-base text-slate-600">{t.faq.subtitle}</p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.faq.searchPlaceholder}
              aria-label={t.faq.searchPlaceholder}
              className="w-full ps-10 pe-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
          </div>

          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(
              [
                ['all', t.faq.allCategories],
                ['products', t.faq.categories.products],
                ['quality', t.faq.categories.quality],
                ['business', t.faq.categories.business],
                ['orders', t.faq.categories.orders],
              ] as const
            ).map(([key, label]) => {
              const active = category === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(key)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#081529] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-[#081529]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ List */}
        {filteredFaqs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
            {t.faq.noResults}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-6 py-4 min-h-[54px] flex items-center justify-between gap-4 text-start cursor-pointer hover:bg-slate-50/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <div>
                      <span className="block text-[11px] font-medium text-[#0284C7] mb-0.5">
                        {t.faq.categories[faq.category] || faq.category}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-[#081529]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-bold text-[#081529]">
              Have a specific trade or supply question?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Send your question directly through our Business Enquiry form.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/enquiry')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#081529] text-white text-xs font-semibold hover:bg-[#0F2342] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{t.common.requestEnquiry}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
