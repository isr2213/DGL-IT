import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { DglLogo } from './DglLogo';
import { COMPANY_INFO, Language, SERVICES } from '../data/agencyData';

interface FooterProps {
  lang: Language;
  onNavigate: (path: string) => void;
}

type PaymentMethodName = 'bKash' | 'Nagad' | 'Rocket' | 'Upay';

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const [selectedMethod, setSelectedMethod] =
    useState<PaymentMethodName | null>(null);
  const [copiedPayment, setCopiedPayment] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  const navLinks = [
    { path: '/', label: 'Homepage' },
    { path: '/services', label: 'Our Services' },
    { path: '/clients', label: 'Our Clients' },
    {
      path: '/clients/digital-services-clients',
      label: 'Our Digital Services Clients',
    },
    {
      path: '/clients/video-production-clients',
      label: 'Our Video Production Services Clients',
    },
    {
      path: '/clients/web-developing-project',
      label: 'Our Web Developing Project',
    },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Get Consultant' },
  ];

  const handleSelectMethod = (method: PaymentMethodName) => {
    setSelectedMethod((prev) => (prev === method ? null : method));
    setCopiedPayment(false);
  };

  const handleCopyPaymentNumber = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.paymentNumber);
      setCopiedPayment(true);
      window.setTimeout(() => setCopiedPayment(false), 2000);
    } catch {
      setCopiedPayment(false);
    }
  };

  return (
    <footer className="relative bg-[#050506] text-neutral-300 border-t border-white/10 overflow-hidden">
      {/* Full-Bleed Architectural Studio Background Photograph with Balanced Contrast Scrims */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {!bgFailed && (
          <img
            src="/src/assets/images/footer_agency_backdrop_1797044862609.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-center opacity-65"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/88 via-[#070708]/62 to-[#070708]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-transparent to-[#050506]/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10 text-center md:text-left">
          {/* Brand Column with Official Logo */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <DglLogo variant="footer" />
            </a>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mx-auto md:mx-0">
              {COMPANY_INFO.promiseTagline}.{' '}
              {lang === 'bn'
                ? '৮ বছরের অভিজ্ঞতায় আপনার ব্যবসাকে ডিজিটাল বিশ্বে নিয়ে যেতে আমরা আছি আপনার পাশে।'
                : 'Over 8 years powering measurable growth across digital marketing, web engineering, SEO, and commercial video production.'}
            </p>
          </div>

          {/* Page Navigation Mirror */}
          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-white mb-4">
              {lang === 'bn' ? 'পেইজ মেনু' : 'Pages'}
            </p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="text-neutral-400 hover:text-[#F58B1E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Individual SEO Service Pages Directory + Offers */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white mb-4">
              {lang === 'bn' ? 'সকল সার্ভিস ও অফার' : 'Services & Offers'}
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="/services/offers"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services/offers');
                  }}
                  className="font-semibold text-[#F58B1E] hover:text-white transition-colors"
                >
                  Offers
                </a>
              </li>
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="text-neutral-400 hover:text-[#F58B1E] transition-colors"
                  >
                    {lang === 'bn' ? service.titleBn : service.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="text-xs font-semibold text-white mb-4">
              {lang === 'bn' ? 'যোগাযোগ ও ঠিকানা' : 'Contact & Office'}
            </p>
            <p className="text-neutral-400 leading-relaxed">
              {COMPANY_INFO.address}
            </p>
            <p>
              <span className="text-neutral-500">
                {lang === 'bn' ? 'মোবাইল: ' : 'Phone: '}
              </span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-mono-tabular font-semibold text-white hover:text-[#F58B1E] transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="text-neutral-500">
                {lang === 'bn' ? 'ওয়েবসাইট: ' : 'Website: '}
              </span>
              <a
                href={COMPANY_INFO.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-200 hover:text-[#F58B1E] transition-colors"
              >
                {COMPANY_INFO.website}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Official Channels (Colorful Icons) + Payment Methods */}
        <div className="pt-8 flex flex-col xl:flex-row items-center justify-between gap-6 text-xs text-neutral-400">
          {/* Left: Copyright */}
          <p className="text-center xl:text-left sm:whitespace-nowrap">
            © {new Date().getFullYear()} {COMPANY_INFO.name} (
            {COMPANY_INFO.shortName}).{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>

          {/* Center: Official Channels with Colorful Brand Logos */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-semibold text-neutral-300 whitespace-nowrap">
              Official Channels:
            </span>
            <div className="flex items-center gap-2">
              {/* Facebook Official */}
              <a
                href={COMPANY_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Digital Grower Ltd Facebook Page"
                title="Facebook"
                className="w-8 h-8 rounded-lg bg-[#1877F2] hover:brightness-110 transition-transform duration-150 hover:-translate-y-0.5 flex items-center justify-center shadow-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-white"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7.5h2.5l.38-3H13.5V8.6c0-.86.24-1.45 1.48-1.45H16.5V4.47c-.27-.04-1.18-.12-2.25-.12-2.22 0-3.75 1.36-3.75 3.85v2.3H8v3h2.5V21h3z" />
                </svg>
              </a>

              {/* Instagram Official */}
              <a
                href={COMPANY_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Digital Grower Ltd Instagram"
                title="Instagram"
                className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:brightness-110 transition-transform duration-150 hover:-translate-y-0.5 flex items-center justify-center shadow-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-white fill-none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-white stroke-none" />
                </svg>
              </a>

              {/* WhatsApp Official */}
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Digital Grower Ltd WhatsApp"
                title="WhatsApp"
                className="w-8 h-8 rounded-lg bg-[#25D366] hover:brightness-110 transition-transform duration-150 hover:-translate-y-0.5 flex items-center justify-center shadow-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-white"
                  aria-hidden="true"
                >
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.1c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.48.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
                </svg>
              </a>

              {/* YouTube Official */}
              <a
                href={COMPANY_INFO.youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Digital Grower Ltd YouTube Channel"
                title="YouTube"
                className="w-8 h-8 rounded-lg bg-[#FF0000] hover:brightness-110 transition-transform duration-150 hover:-translate-y-0.5 flex items-center justify-center shadow-sm"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-white"
                  aria-hidden="true"
                >
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 0 0 1.94 1.94C6.07 19.2 12 19.2 12 19.2s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: Clickable Payment Methods (bKash, Nagad, Rocket, Upay) -> Reveals 01407706494 */}
          <div className="flex flex-col items-center xl:items-end gap-2.5">
            <div className="flex flex-wrap items-center justify-center xl:justify-end gap-2">
              <span className="text-xs font-semibold text-neutral-300 whitespace-nowrap mr-0.5">
                Payment Methods:
              </span>

              {/* bKash */}
              <button
                type="button"
                onClick={() => handleSelectMethod('bKash')}
                aria-pressed={selectedMethod === 'bKash'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-bold whitespace-nowrap cursor-pointer transition-all ${
                  selectedMethod === 'bKash'
                    ? 'border-[#FF5DA2] bg-[#E2136E]/25 text-white ring-1 ring-[#FF5DA2]/60'
                    : 'border-[#E2136E]/45 bg-[#E2136E]/10 text-[#FF5DA2] hover:bg-[#E2136E]/20'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <polygon points="3,5 12,11 8,16" fill="#E2136E" />
                  <polygon points="12,11 20,6 15,15" fill="#FF3B8E" />
                  <polygon points="8,16 15,15 11,21" fill="#C10E5D" />
                </svg>
                <span>bKash</span>
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => handleSelectMethod('Nagad')}
                aria-pressed={selectedMethod === 'Nagad'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-bold whitespace-nowrap cursor-pointer transition-all ${
                  selectedMethod === 'Nagad'
                    ? 'border-[#FFA940] bg-[#F6921E]/25 text-white ring-1 ring-[#FFA940]/60'
                    : 'border-[#F6921E]/45 bg-[#F6921E]/10 text-[#FFA940] hover:bg-[#F6921E]/20'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M12.5 2C9 6.2 7.5 10 8.5 14c.6 2.5 2.5 4.4 4.7 5.5-.6-2.4.1-4.8 1.6-6.9 1.3-1.8 1.9-4.1 1-6.9C14.8 3.8 13.7 2.8 12.5 2z"
                    fill="#F6921E"
                  />
                  <path
                    d="M10.5 9.5C8.5 11.7 8 14.5 9 17c.8 2 2.4 3.5 4.2 4.3-1.2-1.8-1.4-3.9-.3-5.9.8-1.5.9-3.6-.4-5.9h-2z"
                    fill="#ED1C24"
                  />
                </svg>
                <span>Nagad</span>
              </button>

              {/* Rocket */}
              <button
                type="button"
                onClick={() => handleSelectMethod('Rocket')}
                aria-pressed={selectedMethod === 'Rocket'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-bold whitespace-nowrap cursor-pointer transition-all ${
                  selectedMethod === 'Rocket'
                    ? 'border-[#D67EE6] bg-[#8C3494]/30 text-white ring-1 ring-[#D67EE6]/60'
                    : 'border-[#8C3494]/50 bg-[#8C3494]/15 text-[#D67EE6] hover:bg-[#8C3494]/25'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2c3.2 2.8 4.5 6.8 4 11l-4 3.5L8 13c-.5-4.2.8-8.2 4-11z"
                    fill="#A855F7"
                  />
                  <polygon points="8,12 4.5,15.5 8,16" fill="#EC4899" />
                  <polygon points="16,12 19.5,15.5 16,16" fill="#EC4899" />
                  <circle cx="12" cy="9" r="1.6" fill="#FFFFFF" />
                </svg>
                <span>Rocket</span>
              </button>

              {/* Upay */}
              <button
                type="button"
                onClick={() => handleSelectMethod('Upay')}
                aria-pressed={selectedMethod === 'Upay'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border font-bold whitespace-nowrap cursor-pointer transition-all ${
                  selectedMethod === 'Upay'
                    ? 'border-[#FFD200] bg-[#00529B]/45 text-white ring-1 ring-[#FFD200]/60'
                    : 'border-[#FFD200]/45 bg-[#00529B]/25 text-[#FFD200] hover:bg-[#00529B]/40'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 shrink-0"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    fill="#FFD200"
                  />
                  <path
                    d="M7.5 8v5.2a4.5 4.5 0 0 0 9 0V8h-2.6v5.1a1.9 1.9 0 0 1-3.8 0V8H7.5z"
                    fill="#00529B"
                  />
                </svg>
                <span>Upay</span>
              </button>
            </div>

            {/* Revealed Only When Any Payment Method Is Clicked */}
            {selectedMethod && (
              <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1.5 rounded-lg bg-[#111114] border border-[#F58B1E]/55 text-xs shadow-lg">
                <span className="text-neutral-300 font-medium">
                  {selectedMethod}:
                </span>
                <span className="font-mono-tabular font-bold text-[#F58B1E] text-sm">
                  {COMPANY_INFO.paymentNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopyPaymentNumber}
                  title={
                    lang === 'bn'
                      ? 'পেমেন্ট নাম্বার কপি করুন'
                      : 'Copy payment number'
                  }
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#F58B1E]/15 hover:bg-[#F58B1E] text-white hover:text-[#080809] font-semibold transition-colors cursor-pointer"
                >
                  {copiedPayment ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>{lang === 'bn' ? 'কপিড' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>{lang === 'bn' ? 'কপি' : 'Copy'}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMethod(null)}
                  aria-label="Close payment number"
                  className="p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
