import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  COMPANY_INFO,
  DIGITAL_SERVICES_CLIENTS,
  DigitalServiceClient,
  Language,
} from '../data/agencyData';

interface DigitalClientDetailPageProps {
  client: DigitalServiceClient;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackDigitalClients: () => void;
  onSelectClient: (slug: string) => void;
  onGetConsultant: () => void;
}

export const DigitalClientDetailPage: React.FC<
  DigitalClientDetailPageProps
> = ({
  client,
  lang,
  onChangeLang,
  onBackHome,
  onBackDigitalClients,
  onSelectClient,
  onGetConsultant,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [client.slug]);

  const scopeItems =
    lang === 'bn'
      ? [
          'ডিজিটাল মার্কেটিং ৩৬০ স্ট্র্যাটেজি ও মাসিক ক্যাম্পেইন ম্যানেজমেন্ট',
          'ফেসবুক, ইনস্টাগ্রাম ও গুগল অ্যাডস অডিয়েন্স টার্গেটিং ও মিডিয়া বাইং',
          'ক্রিয়েটিভ কন্টেন্ট ডিজাইন, কপি রাইটিং ও ব্র্যান্ড পজিশনিং',
          'সাপ্তাহিক পারফরম্যান্স রিপোর্টিং ও লিড/সেলস অপ্টিমাইজেশন',
        ]
      : [
          '360° Digital Marketing Strategy & Monthly Campaign Management',
          'Targeted Meta (Facebook/Instagram) & Google Media Buying',
          'Brand-Aligned Creative Visuals, Ad Copywriting & Funnel Setup',
          'Weekly ROI Tracking, Lead Quality Audits & Conversion Scaling',
        ];

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Hero Banner */}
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
          {/* Breadcrumb + Language Toggle */}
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
                href="/clients/digital-services-clients"
                onClick={(e) => {
                  e.preventDefault();
                  onBackDigitalClients();
                }}
                className="text-neutral-300 hover:text-[#F58B1E] transition-colors"
              >
                Our Digital Services Clients
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#F58B1E] font-semibold">
                {client.name}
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

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#F58B1E] font-semibold mb-3">
              <span className="font-mono-tabular">Client #{client.number}</span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'bn' ? client.specialtyBn : client.specialtyEn}
              </span>
              {(client.locationEn || client.locationBn) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-neutral-200">
                    <MapPin className="w-3.5 h-3.5 text-[#F58B1E]" />
                    {lang === 'bn' ? client.locationBn : client.locationEn}
                  </span>
                </>
              )}
            </div>

            <h1
              className="font-extrabold tracking-tight text-white leading-[1.1] mb-4"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
            >
              {client.name}
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8">
              {lang === 'bn'
                ? `${client.name} (${client.specialtyBn}) আমাদের এজেন্সি Digital Grower Ltd (DGL IT)-এর সম্মানিত ডিজিটাল সার্ভিস ক্লায়েন্ট। ব্র্যান্ড পরিচিতি, ডিজিটাল ক্যাম্পেইন এবং কনভার্শন গ্রোথে আমরা একসাথে কাজ করেছি।`
                : `${client.name} (${client.specialtyEn}) is a valued digital services partner of Digital Grower Ltd (DGL IT), collaborating with our 8-year Dhaka strategy team for targeted customer acquisition and digital brand growth.`}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGetConsultant}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'bn'
                    ? 'আপনার ব্র্যান্ডের জন্য কনসালটেন্ট নিন'
                    : 'Get Consultant for Similar Growth'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-black/55 border border-white/20 hover:border-[#F58B1E] rounded-lg transition-colors font-mono-tabular"
              >
                <Phone className="w-4 h-4 text-[#F58B1E]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Directory Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-white/10 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F58B1E]">
                <Sparkles className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'প্রদত্ত ডিজিটাল সার্ভিস সমূহ'
                    : 'Digital Growth & Marketing Deliverables'}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white">
                {lang === 'bn'
                  ? `${client.name}-এর জন্য ডিজিটাল সার্ভিস কাঠামো`
                  : `Digital Services Scope for ${client.name}`}
              </h2>

              <ul className="space-y-3">
                {scopeItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#F58B1E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-[#111114] border border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href="/clients/digital-services-clients"
                onClick={(e) => {
                  e.preventDefault();
                  onBackDigitalClients();
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-200 hover:text-[#F58B1E] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'সকল ডিজিটাল সার্ভিস ক্লায়েন্ট পেইজে ফিরুন'
                    : 'Back to All Digital Services Clients'}
                </span>
              </a>
            </div>
          </div>

          {/* Right Sidebar: All Individual Client Pages */}
          <aside className="lg:col-span-4 p-6 rounded-xl bg-[#111114] border border-white/10">
            <p className="text-xs font-semibold text-neutral-400 mb-4">
              {lang === 'bn'
                ? 'সকল ক্লায়েন্ট পেইজ'
                : 'All Digital Services Client Pages'}
            </p>
            <ul className="space-y-1 max-h-[480px] overflow-y-auto pr-1">
              {DIGITAL_SERVICES_CLIENTS.map((item) => {
                const isCurrent = item.slug === client.slug;
                return (
                  <li key={item.slug}>
                    <a
                      href={`/clients/digital-services-clients/${item.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectClient(item.slug);
                      }}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#F58B1E]/15 text-[#F58B1E] font-bold'
                          : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span className="truncate">
                        {item.number}. {item.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
};
