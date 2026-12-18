import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  BookOpen,
  Sparkles,
  Tag,
} from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/agencyData';
import { OFFER_12_12_DATA, OFFER_VICTORY_DATA } from '../data/offerData';

interface OffersPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackServices: () => void;
  onOpenOffer1212: () => void;
  onOpenVictoryOffer: () => void;
  onGetConsultant: () => void;
}

export const OffersPage: React.FC<OffersPageProps> = ({
  lang,
  onChangeLang,
  onBackHome,
  onBackServices,
  onOpenOffer1212,
  onOpenVictoryOffer,
  onGetConsultant,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Header Banner */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src={OFFER_12_12_DATA.image}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/88 to-[#070708]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
          {/* Breadcrumb + Language Switch */}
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
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onBackServices();
                }}
                className="text-neutral-300 hover:text-[#F58B1E] transition-colors"
              >
                {lang === 'bn' ? 'আমাদের সেবা' : 'Our Services'}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#F58B1E] font-semibold">Offers</span>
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

          <div className="max-w-3xl text-center sm:text-left mx-auto sm:mx-0">
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-3 inline-flex items-center gap-2">
              <Tag className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `আমাদের সেবা · অফার ব্লগ ও ক্যাম্পেইন · ${COMPANY_INFO.shortName}`
                  : `Our Services · Offers & Campaign Blog · ${COMPANY_INFO.shortName}`}
              </span>
            </p>

            <h1
              className="font-extrabold tracking-tight text-white leading-[1.08] mb-4"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)' }}
            >
              {lang === 'bn' ? (
                <>
                  এজেন্সি <span className="text-[#F58B1E]">Offers</span> ও ক্যাম্পেইন ব্লগ
                </>
              ) : (
                <>
                  Agency <span className="text-[#F58B1E]">Offers</span> &amp; Campaign Blog
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mx-auto sm:mx-0">
              {lang === 'bn'
                ? 'Digital Grower Ltd (DGL IT)-এর চলমান এবং আসন্ন সকল স্পেশাল অফার, ওয়েবসাইট প্যাকেজ ও ডিজিটাল মার্কেটিং ক্যাম্পেইনগুলো এখানে ব্লগ আকারে প্রকাশিত হয়। নিচের প্রতিটি অফার পোস্টে ক্লিক করে বিস্তারিত জানতে পারবেন।'
                : 'Explore active promotional campaigns and limited-time packages from Digital Grower Ltd (DGL IT). Each offer is published below as a dedicated article with full deliverables, pricing, and technical breakdown.'}
            </p>
          </div>
        </div>
      </section>

      {/* Offers Blog Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5 text-center sm:text-left">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-1">
              {lang === 'bn' ? 'প্রকাশিত অফার সমূহ' : 'Published Offers'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {lang === 'bn' ? 'সর্বশেষ অফার আর্টিকেল' : 'Latest Offer Articles'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 font-mono-tabular">
            {lang === 'bn' ? 'মোট প্রকাশিত অফার: ০২' : '2 Active Offer Articles'}
          </p>
        </div>

        {/* 2-Column Blog Article Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Article 01 (Latest): Victory Month Offer (7,500 BDT) */}
          <article className="rounded-xl overflow-hidden bg-[#111114] border border-[#F58B1E]/45 hover:border-[#F58B1E] transition-colors flex flex-col">
            <a
              href="/services/offers/victory-month-offer"
              onClick={(e) => {
                e.preventDefault();
                onOpenVictoryOffer();
              }}
              className="block relative h-[300px] sm:h-[340px] w-full overflow-hidden bg-[#0D0D10] border-b border-white/10 group"
            >
              {/* Soft Blurred Fill Behind Uncropped Square Poster */}
              <img
                src={OFFER_VICTORY_DATA.image}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-25 blur-md scale-110"
              />
              <img
                src={OFFER_VICTORY_DATA.image}
                alt="বিজয়ের মাসে বিজয় হোক সকলের - ৭৫০০ টাকায় ডায়নামিক কাস্টম কোডেড ওয়েবসাইট"
                referrerPolicy="no-referrer"
                className="relative z-10 w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="relative z-20 hidden" />
              <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                  OFFER POST 01 · VALID TILL 31 DEC 2026
                </span>
                <span className="font-mono-tabular text-xs sm:text-sm font-bold text-white">
                  <span className="line-through text-neutral-400 mr-2">
                    {OFFER_VICTORY_DATA.regularPriceBdt}
                  </span>
                  <span className="text-[#F58B1E]">
                    {OFFER_VICTORY_DATA.offerPriceBdt}
                  </span>
                </span>
              </div>
            </a>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-center sm:text-left">
              <div>
                {/* Editorial Metadata */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-neutral-400 font-medium mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[#F58B1E] font-semibold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'bn'
                        ? OFFER_VICTORY_DATA.badgeBn
                        : OFFER_VICTORY_DATA.badgeEn}
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'bn'
                      ? 'ডোমেইন ও হোস্টিং ফ্রি'
                      : 'Free Domain & Hosting'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">
                    {lang === 'bn' ? '৩১ ডিসেম্বর ২০২৬' : 'Till 31 Dec 2026'}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-3">
                  <a
                    href="/services/offers/victory-month-offer"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVictoryOffer();
                    }}
                    className="hover:text-[#F58B1E] transition-colors"
                  >
                    {lang === 'bn' ? (
                      <>
                        বিজয়ের মাসের অফার:{' '}
                        <span className="text-[#F58B1E]">
                          ডায়নামিক কাস্টম কোডেড ওয়েবসাইট (৭,৫০০/-)
                        </span>
                      </>
                    ) : (
                      <>
                        Victory Month Offer:{' '}
                        <span className="text-[#F58B1E]">
                          Dynamic Custom Coded Website (7,500 BDT)
                        </span>
                      </>
                    )}
                  </a>
                </h3>

                <p className="text-sm sm:text-base font-semibold text-neutral-100 mb-2">
                  {lang === 'bn'
                    ? OFFER_VICTORY_DATA.hookBn
                    : OFFER_VICTORY_DATA.hookEn}
                </p>

                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {lang === 'bn'
                    ? OFFER_VICTORY_DATA.subHookBn
                    : OFFER_VICTORY_DATA.subHookEn}
                </p>

                <div className="py-4 mb-6 border-y border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'অফার মূল্য' : 'Offer Price'}
                    </span>
                    <span className="font-mono-tabular text-base font-extrabold text-[#F58B1E]">
                      {OFFER_VICTORY_DATA.offerPriceBdt}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'ডোমেইন ও হোস্টিং' : 'Domain & Hosting'}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {lang === 'bn' ? 'একদম ফ্রি' : '100% Free'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'টেকনোলজি' : 'Stack'}
                    </span>
                    <span className="text-sm font-bold text-white">
                      React · Express OOP
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'সোর্স কোড' : 'Source Code'}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {lang === 'bn' ? 'ফুল ওনারশিপ' : 'Full Ownership'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4">
                <a
                  href="/services/offers/victory-month-offer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenVictoryOffer();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                >
                  <span>
                    {lang === 'bn'
                      ? 'বিজয়ের অফার বিস্তারিত পড়ুন'
                      : 'Read Victory Offer Article'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onGetConsultant}
                  className="text-sm font-semibold text-neutral-300 hover:text-[#F58B1E] transition-colors cursor-pointer"
                >
                  {lang === 'bn'
                    ? 'কনসালটেন্টের সাথে কথা বলুন →'
                    : 'Book Consultant →'}
                </button>
              </div>
            </div>
          </article>

          {/* Article 02: 12.12 Offer */}
          <article className="rounded-xl overflow-hidden bg-[#111114] border border-white/15 hover:border-[#F58B1E] transition-colors flex flex-col">
            <a
              href="/services/offers/12-12-offer"
              onClick={(e) => {
                e.preventDefault();
                onOpenOffer1212();
              }}
              className="block relative h-[300px] sm:h-[340px] w-full overflow-hidden bg-black border-b border-white/10 group"
            >
              <img
                src={OFFER_12_12_DATA.image}
                alt="12.12 Offer – Dynamic Custom Coded Website"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                  OFFER POST 02 · FEATURED CAMPAIGN
                </span>
                <span className="font-mono-tabular text-xs sm:text-sm font-bold text-white">
                  <span className="line-through text-neutral-400 mr-2">
                    {OFFER_12_12_DATA.regularPriceBdt}
                  </span>
                  <span className="text-[#F58B1E]">
                    {OFFER_12_12_DATA.offerPriceBdt}
                  </span>
                </span>
              </div>
            </a>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between text-center sm:text-left">
              <div>
                {/* Editorial Metadata */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs text-neutral-400 font-medium mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[#F58B1E] font-semibold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'bn' ? OFFER_12_12_DATA.badgeBn : OFFER_12_12_DATA.badgeEn}
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'bn'
                      ? 'কাস্টম ওয়েবসাইট প্যাকেজ'
                      : 'Custom Web Development'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">
                    {lang === 'bn' ? '১৪টি ইন্ডাস্ট্রি' : '14 Industries'}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight mb-3">
                  <a
                    href="/services/offers/12-12-offer"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenOffer1212();
                    }}
                    className="hover:text-[#F58B1E] transition-colors"
                  >
                    {OFFER_12_12_DATA.titleEn}:{' '}
                    <span className="text-[#F58B1E]">
                      {lang === 'bn'
                        ? 'ডায়নামিক কাস্টম কোডেড ওয়েবসাইট'
                        : 'Dynamic Custom Coded Website'}
                    </span>
                  </a>
                </h3>

                <p className="text-sm sm:text-base font-semibold text-neutral-100 mb-2">
                  {lang === 'bn'
                    ? OFFER_12_12_DATA.hookBn
                    : OFFER_12_12_DATA.hookEn}
                </p>

                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  {lang === 'bn'
                    ? OFFER_12_12_DATA.subHookBn
                    : OFFER_12_12_DATA.subHookEn}
                </p>

                <div className="py-4 mb-6 border-y border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'অফার মূল্য' : 'Offer Price'}
                    </span>
                    <span className="font-mono-tabular text-base font-extrabold text-[#F58B1E]">
                      {OFFER_12_12_DATA.offerPriceBdt}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'ডোমেইন ও হোস্টিং' : 'Domain & Hosting'}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {lang === 'bn' ? '১ বছর + ফ্রি' : '1-Yr + Free'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'টেক স্ট্যাক' : 'Tech Stack'}
                    </span>
                    <span className="text-sm font-bold text-white">
                      React · TS · Express
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-neutral-400">
                      {lang === 'bn' ? 'লাইভ প্রজেক্ট' : 'Live Samples'}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {lang === 'bn' ? '৪+ ডোমেইন' : '4+ Domains'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4">
                <a
                  href="/services/offers/12-12-offer"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenOffer1212();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] text-sm font-bold text-white bg-white/10 hover:bg-[#F58B1E] hover:text-[#080809] rounded-lg transition-colors"
                >
                  <span>
                    {lang === 'bn'
                      ? '১২.১২ অফার বিস্তারিত পড়ুন'
                      : 'Read 12.12 Offer Article'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onGetConsultant}
                  className="text-sm font-semibold text-neutral-300 hover:text-[#F58B1E] transition-colors cursor-pointer"
                >
                  {lang === 'bn'
                    ? 'কনসালটেন্টের সাথে কথা বলুন →'
                    : 'Book Consultant →'}
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Upcoming Offers Strip (Extensible Blog Slot) */}
        <aside className="rounded-xl bg-[#111114] border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-center lg:text-left">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs font-mono-tabular font-bold text-[#F58B1E]">
              <Calendar className="w-4 h-4" />
              <span>UPCOMING CAMPAIGNS &amp; CUSTOM BUNDLES</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {lang === 'bn'
                ? 'ভবিষ্যতে আরও নতুন অফার এখানে যুক্ত হবে'
                : 'More Seasonal Offers Coming Soon'}
            </h3>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {lang === 'bn'
                ? 'Digital Grower Ltd (DGL IT) নিয়মিতভাবে মিডিয়া বায়িং, 360° ডিজিটাল মার্কেটিং, OVC/TVC ভিডিও প্রোডাকশন এবং ই-কমার্স গ্রোথের ওপর নতুন সিজনাল অফার প্রকাশ করে। কাস্টম প্যাকেজ নিতে সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন।'
                : 'Digital Grower Ltd (DGL IT) regularly publishes seasonal bundles for Media Buying, 360° Digital Marketing, SEO, OVC/TVC Production, and E-Commerce Support. Need a custom business bundle right now?'}
            </p>
          </div>

          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {lang === 'bn'
                ? 'হোয়াটসঅ্যাপে কাস্টম অফার নিন'
                : 'Ask About Custom Offers'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </aside>
      </section>
    </div>
  );
};
