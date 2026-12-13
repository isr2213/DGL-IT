import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  Language,
  SERVICES,
  ServiceCategory,
} from '../data/agencyData';
import { OFFER_12_12_DATA } from '../data/offerData';

interface ServicesSectionProps {
  lang: Language;
  isStandalonePage?: boolean;
  onBackHome?: () => void;
  onChangeLang?: (lang: Language) => void;
  onOpenOfferPage: () => void;
  onOpenOffer1212?: () => void;
  onOpenServicePage: (slug: string) => void;
  onSelectServiceForQuote: (serviceId: string) => void;
}

const CATEGORIES: { id: ServiceCategory; labelEn: string; labelBn: string }[] = [
  { id: 'all', labelEn: 'All Services (9)', labelBn: 'সকল সেবা (৯)' },
  { id: 'growth', labelEn: 'Media & Growth', labelBn: 'মিডিয়া ও গ্রোথ' },
  { id: 'web', labelEn: 'Web & SEO', labelBn: 'ওয়েব ও SEO' },
  { id: 'creative', labelEn: 'Video & Design', labelBn: 'ভিডিও ও ডিজাইন' },
  { id: 'ecommerce', labelEn: 'E-Commerce', labelBn: 'ই-কমার্স' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  isStandalonePage = true,
  onBackHome,
  onChangeLang,
  onOpenOfferPage,
  onOpenOffer1212,
  onOpenServicePage,
  onSelectServiceForQuote,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const HeadingTag = isStandalonePage ? 'h1' : 'h2';

  return (
    <section
      id="our-services"
      className={`relative bg-[#080809] text-white border-b border-white/10 overflow-hidden ${
        isStandalonePage
          ? 'pt-8 pb-20 lg:pt-12 lg:pb-24 min-h-screen'
          : 'py-16 lg:py-24'
      }`}
    >
      {/* Full-Bleed Atmospheric Background Photograph with Black Scrim */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/service_media_buying_1797025011801.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080809]/92 via-[#0A0A0C]/85 to-[#080809]/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb + Language Switcher (Standalone /services page only) */}
        {isStandalonePage && onBackHome && onChangeLang && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-400"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#F58B1E] transition-colors font-medium"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'bn' ? 'হোমপেজ' : 'Homepage'}</span>
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#F58B1E] font-semibold">
                {lang === 'bn' ? 'আমাদের সেবা' : 'Our Services'}
              </span>
            </nav>

            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center gap-1 p-1 bg-black/60 border border-white/15 rounded-lg"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#F58B1E] text-[#080809]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('bn')}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-[#F58B1E] text-[#080809]'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>
        )}

        {/* Featured Submenu Banner: Offers -> 12.12 Offer (Standalone /services page only) */}
        {isStandalonePage && (
        <div className="mb-12 rounded-xl overflow-hidden border border-[#F58B1E]/40 bg-[#111114]/95 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between text-center lg:text-left">
            <div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-[#F58B1E] mb-2">
                <span>
                  {lang === 'bn'
                    ? 'আমাদের সেবা · Offers'
                    : 'Our Services · Offers'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {OFFER_12_12_DATA.regularPriceBdt} →{' '}
                  {OFFER_12_12_DATA.offerPriceBdt}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2.5">
                {OFFER_12_12_DATA.titleEn}: Dynamic Custom Coded Website
              </h2>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-5">
                {lang === 'bn'
                  ? OFFER_12_12_DATA.subHookBn
                  : OFFER_12_12_DATA.subHookEn}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="/services/offers/12-12-offer"
                onClick={(e) => {
                  e.preventDefault();
                  if (onOpenOffer1212) {
                    onOpenOffer1212();
                  } else {
                    onOpenOfferPage();
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {lang === 'bn'
                    ? '12.12 Offer বিস্তারিত দেখুন'
                    : 'Explore 12.12 Offer'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-xs text-neutral-400 font-mono-tabular">
                React.js · TypeScript · CSS 4 · Express.js · 14 Industries
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[200px] bg-black border-t lg:border-t-0 lg:border-l border-white/10">
            <img
              src={OFFER_12_12_DATA.image}
              alt="12.12 Offer Dynamic Custom Coded Website"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        )}

        {/* Section Header + Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 text-center lg:text-left">
          <div className="max-w-2xl mx-auto lg:mx-0">
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
              {lang === 'bn'
                ? 'আমাদের সেবা সমূহঃ · ৯টি স্বতন্ত্র সার্ভিস পেইজ ও আর্টিকেল'
                : 'Our Services · 9 Dedicated Service Pages & Guides'}
            </p>
            <HeadingTag className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {lang === 'bn'
                ? 'ব্যবসায়িক প্রবৃদ্ধির জন্য ৯টি সমন্বিত ডিজিটাল সমাধান'
                : 'Nine Integrated Digital Solutions Built for Measurable Growth'}
            </HeadingTag>
          </div>

          {/* Interactive Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg self-center lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#F58B1E] text-[#080809]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {lang === 'bn' ? cat.labelBn : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Individual SEO Service Pages Directory Strip (Standalone /services page only; Navbar already lists all submenus) */}
        {isStandalonePage && (
          <nav
            aria-label="Individual service pages"
            className="mb-10 pb-6 border-b border-white/10 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2.5 text-xs sm:text-sm text-center sm:text-left"
          >
            <span className="font-semibold text-neutral-400">
              {lang === 'bn' ? 'সার্ভিস পেইজ সমূহ:' : 'Service Pages:'}
            </span>
            <a
              href="/services/offers"
              onClick={(e) => {
                e.preventDefault();
                onOpenOfferPage();
              }}
              className="text-[#F58B1E] hover:text-white transition-colors font-bold"
            >
              Offers
            </a>
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`/services/${service.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenServicePage(service.slug);
                }}
                className="text-neutral-200 hover:text-[#F58B1E] transition-colors font-medium inline-flex items-center gap-1"
              >
                <span className="font-mono-tabular text-[#F58B1E]">
                  {service.number}.
                </span>
                <span>{lang === 'bn' ? service.titleBn : service.titleEn}</span>
              </a>
            ))}
          </nav>
        )}

        {/* All 9 Services Grid — Every Service Card Features Dedicated Photo & Opens Its SEO Page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredServices.map((service) => {
            const title = lang === 'bn' ? service.titleBn : service.titleEn;
            const summary =
              lang === 'bn' ? service.summaryBn : service.summaryEn;
            const deliverables =
              lang === 'bn' ? service.deliverablesBn : service.deliverablesEn;
            const turnaround =
              lang === 'bn' ? service.turnaroundBn : service.turnaroundEn;

            return (
              <article
                key={service.id}
                className="group bg-[#111114]/90 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden transition-colors duration-150 hover:border-[#F58B1E]/60 flex flex-col justify-between"
              >
                <div>
                  {/* Dedicated 4:3 Photograph for Every Single Service */}
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenServicePage(service.slug);
                    }}
                    className="block relative aspect-[4/3] w-full overflow-hidden bg-black border-b border-white/10"
                  >
                    {!failedImages[service.id] ? (
                      <img
                        src={service.image}
                        alt={service.titleEn}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [service.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#080809] to-[#7C3205] flex items-center justify-center p-6 text-center">
                        <span className="text-sm font-semibold text-white">
                          {title}
                        </span>
                      </div>
                    )}

                    {/* Measured Contrast Scrim for Service Index & Outcome */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-5 py-3 flex items-center justify-between gap-3">
                      <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                        {service.number}.
                      </span>
                      <span className="font-mono-tabular text-xs font-semibold text-white">
                        {service.impactMetric}
                      </span>
                    </div>
                  </a>

                  {/* Service Content */}
                  <div className="p-6 text-center sm:text-left">
                    <div className="flex items-center justify-center sm:justify-between gap-3 text-xs text-neutral-400 font-medium mb-2">
                      <span>{turnaround}</span>
                      <span aria-hidden="true" className="sm:hidden">
                        ·
                      </span>
                      <span className="font-mono-tabular">
                        {service.readTimeMinutes}{' '}
                        {lang === 'bn' ? 'মিনিট আর্টিকেল' : 'min article'}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                      <a
                        href={`/services/${service.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenServicePage(service.slug);
                        }}
                        className="hover:text-[#F58B1E] transition-colors"
                      >
                        {title}
                      </a>
                    </h3>

                    <p className="text-sm text-neutral-300 leading-relaxed mb-5">
                      {summary}
                    </p>

                    <ul className="space-y-2 text-left">
                      {deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200"
                        >
                          <Check className="w-4 h-4 text-[#F58B1E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenServicePage(service.slug);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#F58B1E] transition-colors"
                  >
                    <span>
                      {lang === 'bn'
                        ? 'আর্টিকেল ও পেইজ পড়ুন'
                        : 'Read Service Article'}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.id)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {lang === 'bn' ? 'কনসালটেন্ট' : 'Get Consultant'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
