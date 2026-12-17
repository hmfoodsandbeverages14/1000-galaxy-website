import React, { useState } from 'react';
import { Droplets } from 'lucide-react';
import { isSafeMediaUrl } from '../config/siteConfig';

interface ResilientImageProps {
  src: string;
  webpSrcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  webpSrcSet,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  alt,
  className = '',
  fallbackTitle = '1000 GALAXY',
  priority = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  const safeSrc = isSafeMediaUrl(src) ? src : '';

  if (failed || !safeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#081529] via-[#0F2342] to-[#0284C7]/40 text-white p-6 text-center ${className}`}
      >
        <Droplets className="w-8 h-8 text-[#0EA5E9] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-wide">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={safeSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
