import React from 'react';
import { COMPANY_INFO, Language } from '../data/agencyData';

interface FloatingWhatsAppButtonProps {
  lang?: Language;
}

export const FloatingWhatsAppButton: React.FC<
  FloatingWhatsAppButtonProps
> = () => {
  return (
    <a
      href={COMPANY_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Live Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080809] rounded-full"
    >
      {/* Live Chat Label beside WhatsApp Circle */}
      <span className="inline-flex items-center bg-[#0B0C0E]/95 backdrop-blur-md border border-white/20 group-hover:border-[#25D366] px-3.5 py-2 rounded-xl shadow-2xl transition-colors whitespace-nowrap">
        <span className="text-xs sm:text-sm font-bold text-white leading-none">
          Live Chat
        </span>
      </span>

      {/* Circular Green WhatsApp Icon with White Ring Border */}
      <span className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] group-hover:bg-[#1EBE5D] border-[3px] border-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 fill-white"
          aria-hidden="true"
        >
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.1c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.48.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
        </svg>
      </span>
    </a>
  );
};
