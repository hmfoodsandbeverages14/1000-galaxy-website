import React, { useState } from 'react';
import { isSafeMediaUrl } from '../config/siteConfig';

interface GalaxyLogoProps {
  variant?: 'header' | 'footer' | 'emblem' | 'seal';
  logoUrl?: string;
  brandName?: string;
  subtitle?: string;
  className?: string;
}

/**
 * Bespoke architectural brand emblem & wordmark for 1000 GALAXY Packaged Drinking Water.
 * Geometry combines an elliptical hydro-crest, counter-flowing filtration waves,
 * cardinal precision markers, and the 1000 numeral + GALAXY wordmark.
 */
export function GalaxyLogoMark({
  tone = 'light',
  size = 40,
  className = '',
}: {
  tone?: 'light' | 'dark';
  size?: number;
  className?: string;
}) {
  const isDarkSurface = tone === 'dark';
  const ringStroke = isDarkSurface ? '#DBB76C' : '#081529';
  const innerCircleFill = isDarkSurface ? '#050D1A' : '#081529';
  const numeralFill = '#DBB76C';
  const waveAzure = '#38BDF8';
  const waveGold = '#C89D4A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Outer precision crest */}
      <circle
        cx="32"
        cy="32"
        r="29"
        fill={innerCircleFill}
        stroke={ringStroke}
        strokeWidth="1.75"
      />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke="#C89D4A"
        strokeOpacity="0.48"
        strokeWidth="0.9"
      />
      {/* Architectural apex diamond */}
      <polygon points="32,10.5 34.8,14 32,17.5 29.2,14" fill="#DBB76C" />
      {/* Precision 1000 numeral */}
      <text
        x="32"
        y="31.5"
        textAnchor="middle"
        fill={numeralFill}
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="15.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        1000
      </text>
      {/* Dual architectural hydro-flow ribbons */}
      <path
        d="M15 39.5C21.5 35.5 27.5 43.5 34 39.5C39.5 36.2 44.2 38.2 49 39.5"
        stroke={waveAzure}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M19 45.2C24.5 42.3 29.5 48 35.5 45.2C39.8 43.2 42.8 44.2 45 45.2"
        stroke={waveGold}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GalaxyLogo({
  variant = 'header',
  logoUrl,
  brandName = '1000 GALAXY',
  subtitle = 'Packaged Drinking Water',
  className = '',
}: GalaxyLogoProps) {
  const [customFailed, setCustomFailed] = useState(false);
  const hasCustomLogo = Boolean(logoUrl && isSafeMediaUrl(logoUrl) && !customFailed);

  if (variant === 'emblem') {
    return hasCustomLogo ? (
      <img
        src={logoUrl}
        alt={brandName}
        referrerPolicy="no-referrer"
        onError={() => setCustomFailed(true)}
        className={`h-10 w-10 rounded-lg object-contain ${className}`}
      />
    ) : (
      <GalaxyLogoMark tone="light" size={40} className={className} />
    );
  }

  if (variant === 'seal') {
    return (
      <div className={`inline-flex flex-col items-center text-center gap-2 ${className}`}>
        {hasCustomLogo ? (
          <img
            src={logoUrl}
            alt={brandName}
            referrerPolicy="no-referrer"
            onError={() => setCustomFailed(true)}
            className="h-14 w-auto max-w-[180px] object-contain"
          />
        ) : (
          <GalaxyLogoMark tone="dark" size={56} />
        )}
        <div dir="ltr" className="leading-none">
          <p className="font-display text-lg font-extrabold tracking-[0.14em] text-white">
            <span className="font-editorial text-[#DBB76C] font-bold tracking-normal me-1.5">
              1000
            </span>
            GALAXY
          </p>
          <p className="mt-1 text-[10px] font-medium tracking-[0.22em] text-slate-300 uppercase">
            {subtitle}
          </p>
        </div>
      </div>
    );
  }

  const isFooter = variant === 'footer';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full ${className}`}>
      {hasCustomLogo ? (
        <img
          src={logoUrl}
          alt={brandName}
          referrerPolicy="no-referrer"
          onError={() => setCustomFailed(true)}
          className="h-8 sm:h-10 w-auto max-w-[96px] sm:max-w-[140px] object-contain rounded shrink-0"
        />
      ) : (
        <GalaxyLogoMark
          tone={isFooter ? 'dark' : 'light'}
          size={isFooter ? 44 : 38}
          className={isFooter ? 'w-11 h-11' : 'w-8 h-8 sm:w-[38px] sm:h-[38px]'}
        />
      )}

      <div dir="ltr" className="flex flex-col leading-none min-w-0">
        <span
          className={`font-display text-sm sm:text-lg font-extrabold tracking-[0.04em] sm:tracking-[0.09em] whitespace-nowrap truncate ${
            isFooter ? 'text-white' : 'text-[#081529]'
          }`}
        >
          <span
            className={`font-editorial font-bold tracking-normal me-1 sm:me-1.5 text-[15px] sm:text-xl ${
              isFooter ? 'text-[#DBB76C]' : 'text-[#0284C7]'
            }`}
          >
            1000
          </span>
          GALAXY
        </span>
        <span
          className={`mt-0.5 sm:mt-1 text-[8px] sm:text-[10px] font-semibold tracking-[0.05em] sm:tracking-[0.16em] uppercase whitespace-nowrap truncate ${
            isFooter ? 'text-[#DBB76C]/90' : 'text-slate-500'
          }`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
}
