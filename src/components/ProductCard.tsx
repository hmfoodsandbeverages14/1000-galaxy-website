import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ProductItem } from '../types/site';
import { useSite } from '../context/SiteContext';
import { isConfiguredValue } from '../config/siteConfig';
import { BrandBottleArt } from './BrandBottleArt';

interface ProductCardProps {
  product: ProductItem;
  onEnquire: (product: ProductItem) => void;
}

export function ProductCard({ product, onEnquire }: ProductCardProps) {
  const { t } = useSite();
  const isGold = product.visualStyle === 'black-gold';

  const packSizeText = isConfiguredValue(product.packSize)
    ? product.packSize
    : t.products.specPending;
  const packagingText = isConfiguredValue(product.packagingType)
    ? product.packagingType
    : t.products.specPending;
  const availabilityLabel =
    t.products.availabilityMap[product.availability] ||
    t.products.availabilityMap['available-on-enquiry'];

  return (
    <article
      className={`group flex flex-col rounded-xl border overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 ${
        isGold
          ? 'bg-[#081529] border-[#C89D4A]/40 text-white'
          : 'bg-white border-slate-200 text-[#081529]'
      }`}
    >
      <div className="aspect-[4/3] w-full overflow-hidden">
        <BrandBottleArt
          styleType={product.visualStyle}
          imageUrl={product.imageUrl}
          packSize={product.packSize}
          series={product.series}
          alt={`${product.name} packaged drinking water`}
          className="w-full h-full"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div
          className={`flex flex-wrap items-center gap-2 text-xs mb-2 ${
            isGold ? 'text-[#DBB76C]' : 'text-[#0284C7]'
          }`}
        >
          <span className="font-medium">{product.category || product.series}</span>
          <span aria-hidden="true">·</span>
          <span className={isGold ? 'text-slate-300' : 'text-slate-500'}>
            {availabilityLabel}
          </span>
        </div>

        <h3
          className={`font-display text-lg font-bold tracking-tight ${
            isGold ? 'text-white' : 'text-[#081529]'
          }`}
        >
          {product.name}
        </h3>

        <p
          className={`mt-2 text-sm leading-relaxed flex-1 ${
            isGold ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {product.description}
        </p>

        <dl
          className={`mt-4 pt-3.5 border-t grid grid-cols-1 gap-2 text-xs ${
            isGold ? 'border-slate-700/80' : 'border-slate-100'
          }`}
        >
          <div className="flex items-baseline justify-between gap-4">
            <dt className={isGold ? 'text-slate-400' : 'text-slate-500'}>
              {t.products.packSizeLabel}
            </dt>
            <dd
              className={`font-medium text-end ${
                isGold ? 'text-slate-100' : 'text-[#081529]'
              }`}
            >
              {packSizeText}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className={isGold ? 'text-slate-400' : 'text-slate-500'}>
              {t.products.packagingLabel}
            </dt>
            <dd
              className={`font-medium text-end ${
                isGold ? 'text-slate-100' : 'text-[#081529]'
              }`}
            >
              {packagingText}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => onEnquire(product)}
          className={`mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
            isGold
              ? 'bg-[#C89D4A] text-[#081529] hover:bg-[#DBB76C]'
              : 'bg-[#081529] text-white hover:bg-[#0F2342]'
          }`}
        >
          <span>{t.common.enquirePack}</span>
          <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
