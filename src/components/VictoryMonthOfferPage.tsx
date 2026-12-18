import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { SiteIcon } from './SiteIcon';
import { COMPANY_INFO, Language } from '../data/agencyData';
import {
  OFFER_VICTORY_DATA,
  WEB_DEVELOPING_PROJECTS,
} from '../data/offerData';

interface VictoryMonthOfferPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackServices?: () => void;
  onBackOffers?: () => void;
  onGetConsultant: () => void;
}

export const VictoryMonthOfferPage: React.FC<VictoryMonthOfferPageProps> = ({
  lang,
  onChangeLang,
  onBackHome,
  onBackServices,
  onBackOffers,
  onGetConsultant,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const whatsappOfferHref = `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(
    'Hello Digital Grower Ltd (DGL IT), I would like to claim the Victory Month Offer (7,500 BDT Dynamic Custom Coded Website with Free Domain & Hosting, valid till 31 Dec 2026).'
  )}`;

  const introParagraphs =
    lang === 'bn'
      ? OFFER_VICTORY_DATA.introParagraphsBn
      : OFFER_VICTORY_DATA.introParagraphsEn;

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Editorial Article Header */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {!imgFailed && (
            <img
              src={OFFER_VICTORY_DATA.image}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover opacity-20 blur-[2px]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/88 to-[#070708]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/75" />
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
              {onBackServices ? (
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
              ) : (
                <span>{lang === 'bn' ? 'আমাদের সেবা' : 'Our Services'}</span>
              )}
              <span aria-hidden="true">/</span>
              {onBackOffers ? (
                <a
                  href="/services/offers"
                  onClick={(e) => {
                    e.preventDefault();
                    onBackOffers();
                  }}
                  className="text-neutral-300 hover:text-[#F58B1E] transition-colors"
                >
                  Offers
                </a>
              ) : (
                <span>Offers</span>
              )}
              <span aria-hidden="true">/</span>
              <span className="text-[#F58B1E] font-semibold">
                {lang === 'bn' ? 'বিজয়ের মাসের অফার' : 'Victory Month Offer'}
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

          {/* Editorial Title Block */}
          <div className="max-w-4xl text-center sm:text-left mx-auto sm:mx-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs sm:text-sm text-neutral-300 mb-4">
              <span className="font-semibold text-[#F58B1E]">
                {lang === 'bn'
                  ? OFFER_VICTORY_DATA.badgeBn
                  : OFFER_VICTORY_DATA.badgeEn}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F58B1E]" />
                <span>
                  {OFFER_VICTORY_DATA.readTimeMinutes}{' '}
                  {lang === 'bn' ? 'মিনিটের আর্টিকেল' : 'min read'}
                </span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-neutral-200 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#F58B1E]" />
                <span>
                  {lang === 'bn'
                    ? OFFER_VICTORY_DATA.validUntilBn
                    : OFFER_VICTORY_DATA.validUntilEn}
                </span>
              </span>
            </div>

            <h1
              className="font-extrabold tracking-tight text-white leading-[1.1] mb-5"
              style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.45rem)' }}
            >
              {lang === 'bn' ? (
                <>
                  ৪০,০০০/- মূল্যের{' '}
                  <span className="text-[#F58B1E]">
                    Dynamic Custom Coded Website
                  </span>{' '}
                  মাত্র ৭,৫০০/- টাকায় (সাথে ফ্রি ডোমেইন ও হোস্টিং)
                </>
              ) : (
                <>
                  40,000 BDT{' '}
                  <span className="text-[#F58B1E]">
                    Dynamic Custom Coded Website
                  </span>{' '}
                  for Only 7,500 BDT — With Free Domain &amp; Hosting
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-3xl mb-8">
              {lang === 'bn'
                ? OFFER_VICTORY_DATA.subHookBn
                : OFFER_VICTORY_DATA.subHookEn}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
              <a
                href={whatsappOfferHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'হোয়াটসঅ্যাপে ৭,৫০০/- টাকার অফারটি নিন'
                    : 'Claim 7,500 BDT Offer on WhatsApp'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onGetConsultant}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-black/55 border border-white/20 hover:border-[#F58B1E] rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'bn' ? 'কনসালটেন্ট নিন' : 'Get Consultant'}
                </span>
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-3 py-3 min-h-[48px] text-sm font-semibold text-neutral-200 hover:text-[#F58B1E] transition-colors font-mono-tabular"
              >
                <Phone className="w-4 h-4 text-[#F58B1E]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Blog Article Body + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8 Cols: Flowing Blog Article Content */}
          <article className="lg:col-span-8 space-y-10">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#F58B1E] pb-4 border-b border-white/10">
              <BookOpen className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `বিস্তারিত অফার ব্লগ · ${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`
                  : `Offer Article · ${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`}
              </span>
            </div>

            {/* Opening Lead Paragraphs */}
            <section className="space-y-4 text-base sm:text-lg text-neutral-200 leading-relaxed">
              {introParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </section>

            {/* Quick In-Article Poster Visual on Mobile/Tablet */}
            <div className="lg:hidden rounded-xl overflow-hidden border border-[#F58B1E]/35 bg-[#0D0D10] max-w-md mx-auto">
              <img
                src={OFFER_VICTORY_DATA.image}
                alt="বিজয়ের মাসে বিজয় হোক সকলের - ৪০০০০ টাকার ডায়নামিক ওয়েবসাইট মাত্র ৭৫০০ টাকায়"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain block"
              />
            </div>

            {/* All 7 Article Sections Written as Flowing Editorial Prose + Structured Checklist */}
            {OFFER_VICTORY_DATA.sections.map((section) => {
              const paragraphs =
                lang === 'bn'
                  ? section.articleParagraphsBn
                  : section.articleParagraphsEn;

              return (
                <section
                  key={section.number}
                  id={section.anchorId}
                  className="space-y-4 pt-2 scroll-mt-24"
                >
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {lang === 'bn' ? section.titleBn : section.titleEn}
                  </h2>

                  <div className="space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                    {paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  <div className="p-5 sm:p-6 rounded-xl bg-[#111114] border border-white/10">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-neutral-100 font-medium"
                        >
                          <Check className="w-4 h-4 text-[#F58B1E] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );
            })}

            {/* Article Closing Note */}
            <section className="p-6 sm:p-8 rounded-xl bg-gradient-to-br from-[#141418] to-[#0D0C0B] border border-[#F58B1E]/40 space-y-4">
              <p className="text-xs font-mono-tabular font-bold text-[#F58B1E]">
                {lang === 'bn'
                  ? 'অফারটি থাকছে আগামী ৩১ ডিসেম্বর ২০২৬ পর্যন্ত'
                  : 'OFFER VALID UNTIL 31 DECEMBER 2026'}
              </p>
              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">
                {lang === 'bn'
                  ? OFFER_VICTORY_DATA.closingParagraphBn
                  : OFFER_VICTORY_DATA.closingParagraphEn}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={whatsappOfferHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                >
                  <span>
                    {lang === 'bn'
                      ? 'এখনই হোয়াটসঅ্যাপে অর্ডার করুন'
                      : 'Claim Offer via WhatsApp'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#F58B1E] transition-colors font-mono-tabular"
                >
                  <Phone className="w-4 h-4 text-[#F58B1E]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </section>

            {/* See Our Old Project (All 8 Live URLs inside the Blog Article) */}
            <section
              id="old-projects"
              className="pt-8 border-t border-white/10 space-y-6 scroll-mt-24"
            >
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
                  {lang === 'bn'
                    ? 'আমাদের বিগত লাইভ ওয়েবসাইটগুলো দেখুন (৮টি প্রজেক্ট)'
                    : 'Live Client Portfolio (8 Websites)'}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  See Our Old Project:
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WEB_DEVELOPING_PROJECTS.map((project) => (
                  <a
                    key={project.domain}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 rounded-xl bg-[#111114] border border-white/10 hover:border-[#F58B1E] transition-colors flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                          {project.number}.
                        </span>
                        <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-[#F58B1E] transition-colors" />
                      </div>
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <SiteIcon domain={project.domain} size="sm" />
                        <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#F58B1E] transition-colors truncate">
                          {project.domain}
                        </h3>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        {lang === 'bn' ? project.sectorBn : project.sectorEn}
                      </p>
                    </div>

                    <span className="text-xs font-semibold text-neutral-300 group-hover:text-white">
                      {project.url} →
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </article>

          {/* Right 4 Cols: Sticky Campaign Poster, Price Card, Table of Contents & Branches */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            {/* Official Campaign Poster (Uncropped) */}
            <div className="hidden lg:block rounded-xl overflow-hidden border border-[#F58B1E]/35 bg-[#0D0D10] shadow-2xl">
              <img
                src={OFFER_VICTORY_DATA.image}
                alt="বিজয়ের মাসে বিজয় হোক সকলের - ৪০০০০ টাকার ডায়নামিক ওয়েবসাইট মাত্র ৭৫০০ টাকায়"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain block"
              />
            </div>

            {/* Offer Summary Box */}
            <div className="p-6 rounded-xl bg-[#111114] border border-[#F58B1E]/40 space-y-4">
              <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <span className="block text-xs text-neutral-400">
                    {lang === 'bn' ? 'রেগুলার মূল্য' : 'Regular Value'}
                  </span>
                  <span className="font-mono-tabular text-base text-neutral-400 line-through">
                    {lang === 'bn'
                      ? OFFER_VICTORY_DATA.regularPriceBn
                      : OFFER_VICTORY_DATA.regularPriceBdt}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-xs font-semibold text-[#F58B1E]">
                    {lang === 'bn' ? 'বিশেষ অফার' : 'Offer Price'}
                  </span>
                  <span className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-white">
                    {lang === 'bn'
                      ? OFFER_VICTORY_DATA.offerPriceBn
                      : OFFER_VICTORY_DATA.offerPriceBdt}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-neutral-200">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F58B1E] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'ডোমেইন ও হোস্টিং একদম ফ্রি'
                      : 'Domain & Hosting 100% Free'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F58B1E] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'মেয়াদ: আগামী ৩১ ডিসেম্বর ২০২৬ পর্যন্ত'
                      : 'Valid Until: 31 December 2026'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#F58B1E] shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? 'সম্পূর্ণ সোর্স কোডের মালিকানা'
                      : 'Full Ownership of Source Code'}
                  </span>
                </li>
              </ul>

              <button
                type="button"
                onClick={onGetConsultant}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'bn'
                  ? 'অফারটি নিতে যোগাযোগ করুন'
                  : 'Claim Victory Month Offer'}
              </button>
            </div>

            {/* Article Table of Contents */}
            <div className="p-6 rounded-xl bg-[#111114] border border-white/10 space-y-3">
              <h3 className="text-sm font-bold text-white pb-2 border-b border-white/10">
                {lang === 'bn' ? 'এই আর্টিকেলের অংশসমূহ' : 'In This Article'}
              </h3>
              <nav className="space-y-1.5 text-xs sm:text-sm">
                {OFFER_VICTORY_DATA.sections.map((section) => (
                  <a
                    key={section.number}
                    href={`#${section.anchorId}`}
                    className="block py-1 text-neutral-300 hover:text-[#F58B1E] transition-colors"
                  >
                    {lang === 'bn' ? section.titleBn : `${section.number}. ${section.titleEn}`}
                  </a>
                ))}
                <a
                  href="#old-projects"
                  className="block py-1 font-semibold text-[#F58B1E] hover:text-white transition-colors"
                >
                  See Our Old Project (8 Live Sites)
                </a>
              </nav>
            </div>

            {/* Office Branches */}
            <div className="p-6 rounded-xl bg-[#111114] border border-white/10 space-y-3 text-xs text-neutral-300">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <MapPin className="w-4 h-4 text-[#F58B1E]" />
                <span>{lang === 'bn' ? 'আমাদের অফিস শাখা' : 'Our Branches'}</span>
              </div>
              <p className="leading-relaxed">
                <strong className="text-white">Branch 1:</strong> Holding: 32/173,
                House: #03, Al Hidaya Mosjid Road, Sonirakhra, Dhaka - 1362
              </p>
              <p className="leading-relaxed">
                <strong className="text-white">Branch 2:</strong> 11/6 Free School
                Street, Katalbagan, Dhaka - 1205
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
