import React from 'react';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppEnquiryUrl } from '../config/siteConfig';

export function FloatingWhatsAppButton() {
  const { config } = useSite();

  if (!config.contact.floatingWhatsappEnabled) {
    return null;
  }

  const prefill =
    config.contact.whatsappPrefillMessage ||
    'Hello 1000 GALAXY! I would like to enquire about your packaged drinking water products and business supply.';
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    config.contact.whatsappNumber,
    prefill
  );

  if (!whatsappUrl) {
    return null;
  }

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] end-4 sm:end-5 z-40 group flex items-center gap-2.5">
      <span
        role="tooltip"
        className="pointer-events-none hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg bg-[#081529] text-white text-xs font-semibold shadow-lg whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-200 border border-slate-700"
      >
        Chat with Us
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Us on WhatsApp"
        title="Chat with Us"
        className="relative inline-flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:bg-[#20BD5A] hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#081529] focus-visible:ring-offset-2"
      >
        {/* Subtle ambient ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full ring-2 ring-[#25D366]/50 group-hover:scale-110 transition-transform duration-300"
        />
        <svg
          viewBox="0 0 32 32"
          width="28"
          height="28"
          aria-hidden="true"
          className="relative z-10 fill-white"
        >
          <path d="M19.11 17.21c-.29-.14-1.71-.84-1.97-.94-.26-.1-.46-.14-.65.14-.19.29-.75.94-.92 1.13-.17.19-.34.22-.63.07-.29-.14-1.22-.45-2.32-1.43-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.59.13-.13.29-.34.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.65-1.57-.89-2.15-.23-.56-.47-.48-.65-.49l-.55-.01c-.19 0-.5.07-.77.36-.26.29-1.01.99-1.01 2.41s1.03 2.8 1.18 2.99c.14.19 2.04 3.11 4.94 4.36.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.12.56-.08 1.71-.7 1.95-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.34M16.05 5.38c-5.88 0-10.67 4.78-10.67 10.66 0 1.88.49 3.71 1.43 5.33L5.29 26.9l5.66-1.48a10.64 10.64 0 0 0 5.1 1.3h.01c5.88 0 10.66-4.78 10.66-10.67 0-2.85-1.11-5.53-3.12-7.55a10.6 10.6 0 0 0-7.55-3.12m0 19.53h-.01c-1.6 0-3.17-.43-4.54-1.24l-.33-.19-3.36.88.9-3.27-.21-.34a8.85 8.85 0 0 1-1.36-4.71c0-4.9 3.99-8.88 8.9-8.88 2.37 0 4.61.93 6.29 2.6a8.83 8.83 0 0 1 2.6 6.29c0 4.9-3.99 8.88-8.88 8.88" />
        </svg>
      </a>
    </div>
  );
}
