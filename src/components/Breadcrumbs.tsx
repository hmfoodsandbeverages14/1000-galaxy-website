import React from 'react';
import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';

interface BreadcrumbsProps {
  currentLabel: string;
  onNavigate: (route: PageRoute) => void;
}

export function Breadcrumbs({ currentLabel, onNavigate }: BreadcrumbsProps) {
  const { t, dir } = useSite();

  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#081529] transition-colors font-medium"
          >
            {t.nav.home}
          </a>
        </li>
        <li aria-hidden="true">
          <ChevronRight
            className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`}
          />
        </li>
        <li className="font-semibold text-[#081529]" aria-current="page">
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
