import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  Coffee,
  Cpu,
  Glasses,
  Globe,
  MapPin,
  Phone,
  Plane,
  Search,
  Shirt,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Users,
  Utensils,
  Wrench,
} from 'lucide-react';
import {
  COMPANY_INFO,
  DIGITAL_SERVICES_CLIENTS,
  DigitalClientSector,
  DigitalServiceClient,
  Language,
} from '../data/agencyData';

interface DigitalServicesClientsPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackClients: () => void;
  onOpenClientDetail: (slug: string) => void;
  onGetConsultant: () => void;
}

type FilterSector = 'all' | DigitalClientSector;

const SECTOR_TABS: { id: FilterSector; labelEn: string; labelBn: string }[] = [
  { id: 'all', labelEn: 'All Clients (31)', labelBn: 'সকল ক্লায়েন্ট (৩১)' },
  {
    id: 'healthcare',
    labelEn: 'Healthcare & Doctors (7)',
    labelBn: 'চিকিৎসা ও হাসপাতাল (৭)',
  },
  {
    id: 'gadgets',
    labelEn: 'Gadgets & E-Commerce (8)',
    labelBn: 'গ্যাজেট ও ই-কমার্স (৮)',
  },
  {
    id: 'food',
    labelEn: 'Food & Restaurants (4)',
    labelBn: 'রেস্টুরেন্ট ও ফুড (৪)',
  },
  {
    id: 'travel',
    labelEn: 'Travel & Global (5)',
    labelBn: 'ট্রাভেল ও গ্লোবাল (৫)',
  },
  {
    id: 'corporate',
    labelEn: 'Corporate, Fashion & Auto (7)',
    labelBn: 'কর্পোরেট ও ফ্যাশন (৭)',
  },
];

function getClientIcon(client: DigitalServiceClient) {
  const nameLower = client.name.toLowerCase();
  const specLower = client.specialtyEn.toLowerCase();
  const cls = 'w-5 h-5 text-[#F58B1E]';

  if (nameLower.includes('hospital') || specLower.includes('diagnostic') || specLower.includes('clinic')) {
    return <Building2 className={cls} />;
  }
  if (specLower.includes('doctor') || nameLower.includes('dr ')) {
    return <Stethoscope className={cls} />;
  }
  if (specLower.includes('travel')) {
    return <Plane className={cls} />;
  }
  if (specLower.includes('publications')) {
    return <BookOpen className={cls} />;
  }
  if (nameLower.includes('auto studio')) {
    return <Car className={cls} />;
  }
  if (specLower.includes('smartphone')) {
    return <Smartphone className={cls} />;
  }
  if (specLower.includes('ecommerce') || specLower.includes('gadget')) {
    return <ShoppingBag className={cls} />;
  }
  if (specLower.includes('coffe')) {
    return <Coffee className={cls} />;
  }
  if (specLower.includes('restaurant') || specLower.includes('food')) {
    return <Utensils className={cls} />;
  }
  if (specLower.includes('plumbing')) {
    return <Wrench className={cls} />;
  }
  if (specLower.includes('man power')) {
    return <Users className={cls} />;
  }
  if (specLower.includes('clothes')) {
    return <Shirt className={cls} />;
  }
  if (specLower.includes('sunglasses')) {
    return <Glasses className={cls} />;
  }
  if (specLower.includes('realestate')) {
    return <Building2 className={cls} />;
  }
  if (specLower.includes('it services')) {
    return <Cpu className={cls} />;
  }
  return <Briefcase className={cls} />;
}

export const DigitalServicesClientsPage: React.FC<
  DigitalServicesClientsPageProps
> = ({
  lang,
  onChangeLang,
  onBackHome,
  onBackClients,
  onOpenClientDetail,
  onGetConsultant,
}) => {
  const [activeSector, setActiveSector] = useState<FilterSector>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const queryLower = searchQuery.trim().toLowerCase();

  const filteredClients = DIGITAL_SERVICES_CLIENTS.filter((c) =>
    activeSector === 'all' ? true : c.sector === activeSector
  ).filter((c) => {
    if (!queryLower) return true;
    return (
      c.name.toLowerCase().includes(queryLower) ||
      c.specialtyEn.toLowerCase().includes(queryLower) ||
      c.specialtyBn.toLowerCase().includes(queryLower) ||
      (c.locationEn && c.locationEn.toLowerCase().includes(queryLower))
    );
  });

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Atmospheric Hero Header */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/src/assets/images/service_fb_google_ads_1797025013646.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/85 to-[#070708]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
          {/* Top Breadcrumb + Language Switcher */}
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
              <a
                href="/clients"
                onClick={(e) => {
                  e.preventDefault();
                  onBackClients();
                }}
                className="text-neutral-300 hover:text-[#F58B1E] transition-colors"
              >
                {lang === 'bn' ? 'আমাদের ক্লায়েন্ট' : 'Our Clients'}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#F58B1E] font-semibold">
                Our Digital Services Clients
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F58B1E] mb-3">
                <Globe className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'বাংলাদেশ, লন্ডন ও কাতার জুড়ে ডিজিটাল মার্কেটিং ক্লায়েন্ট'
                    : 'Bangladesh · London · Qatar · Verified Digital Marketing Clients'}
                </span>
              </div>

              <h1
                className="font-extrabold tracking-tight text-white leading-[1.1] mb-4"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.3rem)' }}
              >
                Our Digital Services Clients
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-8">
                {lang === 'bn'
                  ? 'গত ৮ বছরে ডিজিটাল মার্কেটিং ৩৬০, মিডিয়া বাইং, ফেসবুক ও গুগল অ্যাডস, SEO এবং ক্রিয়েটিভ ভিডিও প্রোডাকশনের মাধ্যমে আমরা দেশ ও বিদেশের ৩০টিরও বেশি প্রতিষ্ঠানের সাথে সফলভাবে কাজ করেছি।'
                  : 'Across 8+ years, Digital Grower Ltd (DGL IT) has partnered with hospitals, specialist doctors, travel agencies, smartphone & e-commerce retailers, and hospitality brands in Bangladesh, London, and Qatar.'}
              </p>

              <button
                type="button"
                onClick={onGetConsultant}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'bn'
                    ? 'আপনার ব্র্যান্ডের জন্য কনসালটেন্ট নিন'
                    : 'Partner With DGL IT · Get Consultant'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-4 bg-[#111114]/90 border border-white/15 rounded-xl p-6 grid grid-cols-2 gap-5">
              <div>
                <p className="font-mono-tabular text-3xl font-extrabold text-[#F58B1E]">
                  30+
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn'
                    ? 'ডিজিটাল সার্ভিস ক্লায়েন্ট'
                    : 'Featured Clients'}
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-3xl font-extrabold text-white">
                  3
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn'
                    ? 'দেশ (BD, UK, Qatar)'
                    : 'Countries Served'}
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-extrabold text-white">
                  8+ Yrs
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn' ? 'অভিজ্ঞতা' : 'Market Experience'}
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-2xl font-extrabold text-[#F58B1E]">
                  360°
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn' ? 'ডিজিটাল সলিউশন' : 'Full-Funnel Growth'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Search + 30 Clients Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter digital services clients by industry"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg"
          >
            {SECTOR_TABS.map((tab) => {
              const active = activeSector === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSector(tab.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#F58B1E] text-[#080809]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {lang === 'bn' ? tab.labelBn : tab.labelEn}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'ক্লায়েন্ট বা সেক্টর খুঁজুন...'
                  : 'Search client or industry...'
              }
              aria-label="Search digital services clients"
              className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm bg-[#111114] text-white placeholder:text-neutral-500 border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E] focus:border-[#F58B1E]"
            />
          </div>
        </div>

        {filteredClients.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClients.map((client) => (
              <a
                key={client.slug}
                href={`/clients/digital-services-clients/${client.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenClientDetail(client.slug);
                }}
                className="group p-6 rounded-xl bg-[#111114] border border-white/10 hover:border-[#F58B1E] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-lg bg-[#F58B1E]/10 border border-[#F58B1E]/25 flex items-center justify-center shrink-0">
                      {getClientIcon(client)}
                    </span>

                    <div className="flex items-center gap-2">
                      {(client.locationEn || client.locationBn) && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-neutral-200">
                          <MapPin className="w-3 h-3 text-[#F58B1E]" />
                          <span>
                            {lang === 'bn'
                              ? client.locationBn
                              : client.locationEn}
                          </span>
                        </span>
                      )}
                      <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                        #{client.number}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-lg font-bold text-white group-hover:text-[#F58B1E] transition-colors leading-snug mb-1.5">
                    {client.name}
                  </h2>

                  <p className="text-sm font-medium text-neutral-300">
                    {lang === 'bn' ? client.specialtyBn : client.specialtyEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-neutral-400">
                    {lang === 'bn' ? client.specialtyEn : 'Digital Service Client'}
                  </span>
                  <span className="font-semibold text-[#F58B1E] inline-flex items-center gap-1 shrink-0">
                    <span>{lang === 'bn' ? 'পেইজ দেখুন' : 'View Page'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-xl bg-[#111114] border border-white/10 text-center space-y-3">
            <p className="text-base font-semibold text-white">
              {lang === 'bn'
                ? 'এই ফিল্টার বা সার্চে কোনো ক্লায়েন্ট পাওয়া যায়নি।'
                : 'No client matched your filter or search term.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveSector('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-bold text-[#080809] bg-[#F58B1E] rounded-lg cursor-pointer"
            >
              {lang === 'bn' ? 'সকল ক্লায়েন্ট দেখুন' : 'Reset Filters'}
            </button>
          </div>
        )}

        {/* Bottom CTA Strip */}
        <div className="mt-10 p-6 sm:p-8 rounded-xl bg-[#111114] border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
              {lang === 'bn'
                ? 'আপনার প্রতিষ্ঠানের জন্যও কি ডিজিটাল মার্কেটিং ও গ্রোথ প্ল্যান প্রয়োজন?'
                : 'Want Measurable Digital Growth for Your Business Too?'}
            </h3>
            <p className="text-sm text-neutral-300">
              {lang === 'bn'
                ? 'আজই Digital Grower Ltd (DGL IT)-এর সাথে সরাসরি কথা বলুন এবং আপনার ইন্ডাস্ট্রি অনুযায়ী কাস্টম ক্যাম্পেইন শুরু করুন।'
                : 'Consult our 8-year Dhaka strategy team for a tailored Media Buying, Ads, SEO & Video Production plan.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-black border border-white/20 hover:border-[#F58B1E] rounded-lg transition-colors font-mono-tabular"
            >
              <Phone className="w-4 h-4 text-[#F58B1E]" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onGetConsultant}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
            >
              <span>Get Consultant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
