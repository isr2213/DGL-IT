import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Phone,
  Search,
  Globe,
  Code2,
  Layers,
  MessageSquare,
} from 'lucide-react';
import { SiteIcon } from './SiteIcon';
import { COMPANY_INFO, Language } from '../data/agencyData';
import { OFFER_12_12_DATA } from '../data/offerData';

interface Offer1212PageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackServices?: () => void;
  onBackOffers?: () => void;
  onGetConsultant: () => void;
}

export const Offer1212Page: React.FC<Offer1212PageProps> = ({
  lang,
  onChangeLang,
  onBackHome,
  onBackServices,
  onBackOffers,
  onGetConsultant,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>('all');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const inclusions =
    lang === 'bn'
      ? OFFER_12_12_DATA.inclusionsBn
      : OFFER_12_12_DATA.inclusionsEn;
  const techStack =
    lang === 'bn'
      ? OFFER_12_12_DATA.techStackBn
      : OFFER_12_12_DATA.techStackEn;
  const codeFeatures =
    lang === 'bn'
      ? OFFER_12_12_DATA.codeFeaturesBn
      : OFFER_12_12_DATA.codeFeaturesEn;

  const queryLower = searchQuery.trim().toLowerCase();

  const filteredIndustries = OFFER_12_12_DATA.industries
    .filter((cat) =>
      selectedIndustryId === 'all' ? true : cat.id === selectedIndustryId
    )
    .map((cat) => {
      if (!queryLower) return cat;
      const matchesTitle =
        cat.titleEn.toLowerCase().includes(queryLower) ||
        cat.titleBn.toLowerCase().includes(queryLower);
      const matchingItems = cat.items.filter((item) =>
        item.toLowerCase().includes(queryLower)
      );
      if (matchesTitle) return cat;
      return { ...cat, items: matchingItems };
    })
    .filter((cat) => cat.items.length > 0);

  const whatsappOfferHref = `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(
    'Hello Digital Grower Ltd (DGL IT), I would like to claim the 12.12 Offer (6,500 BDT Dynamic Custom Coded Website with Domain & Free Hosting).'
  )}`;

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Offer Hero Banner */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          {!imgFailed && (
            <img
              src={OFFER_12_12_DATA.image}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover opacity-40"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/82 to-[#070708]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 lg:pt-12 lg:pb-20">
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
                {OFFER_12_12_DATA.titleEn}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#F58B1E] mb-3">
                {lang === 'bn'
                  ? OFFER_12_12_DATA.badgeBn
                  : OFFER_12_12_DATA.badgeEn}{' '}
                · {COMPANY_INFO.name} ({COMPANY_INFO.shortName})
              </p>

              <h1
                className="font-extrabold tracking-tight text-white leading-[1.08] mb-4"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
              >
                {OFFER_12_12_DATA.titleEn}:{' '}
                <span className="text-[#F58B1E]">
                  {lang === 'bn'
                    ? 'ডায়নামিক কাস্টম কোডেড ওয়েবসাইট'
                    : 'Dynamic Custom Coded Website'}
                </span>
              </h1>

              <p className="text-lg sm:text-xl font-semibold text-neutral-100 mb-3">
                {lang === 'bn'
                  ? OFFER_12_12_DATA.hookBn
                  : OFFER_12_12_DATA.hookEn}
              </p>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl mb-8">
                {lang === 'bn'
                  ? OFFER_12_12_DATA.subHookBn
                  : OFFER_12_12_DATA.subHookEn}
              </p>

              {/* Pricing Highlight Bar */}
              <div className="inline-flex flex-wrap items-baseline gap-5 p-5 rounded-xl bg-[#111114]/90 border border-[#F58B1E]/40 mb-8">
                <div>
                  <span className="block text-xs text-neutral-400">
                    {lang === 'bn' ? 'রেগুলার মূল্য' : 'Regular Value'}
                  </span>
                  <span className="font-mono-tabular text-lg sm:text-xl text-neutral-400 line-through">
                    {OFFER_12_12_DATA.regularPriceBdt}
                  </span>
                </div>
                <div className="h-8 w-px bg-white/15" aria-hidden="true" />
                <div>
                  <span className="block text-xs font-semibold text-[#F58B1E]">
                    {lang === 'bn' ? '১২.১২ অফার মূল্য' : '12.12 Offer Price'}
                  </span>
                  <span className="font-mono-tabular text-3xl sm:text-4xl font-extrabold text-white">
                    {OFFER_12_12_DATA.offerPriceBdt}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onGetConsultant}
                  className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'bn'
                      ? 'অফারটি নিতে কনসালটেন্টের সাথে কথা বলুন'
                      : 'Claim 12.12 Offer · Get Consultant'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappOfferHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-black/60 border border-white/20 hover:border-[#F58B1E] rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#F58B1E]" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-3.5 min-h-[48px] text-sm font-semibold text-neutral-200 hover:text-[#F58B1E] transition-colors font-mono-tabular"
                >
                  <Phone className="w-4 h-4 text-[#F58B1E]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-black shadow-2xl">
                <img
                  src={OFFER_12_12_DATA.image}
                  alt="12.12 Offer Dynamic Custom Coded React.js & Express.js Website"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover"
                />
                <div className="p-5 bg-[#111114] border-t border-white/10 flex items-center justify-between gap-4 text-xs sm:text-sm">
                  <span className="font-semibold text-white">
                    React.js · TypeScript · CSS 4 · Express.js
                  </span>
                  <span className="font-mono-tabular font-bold text-[#F58B1E]">
                    1-Yr Domain + Free Hosting
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        {/* Section 1: What You Get + Programming Languages & Architecture (Items 1–8) */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
              {lang === 'bn'
                ? 'প্যাকেজে যা যা থাকছে'
                : 'Package Inclusions & Technical Architecture'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {lang === 'bn'
                ? 'কাস্টম কোডেড ওয়েবসাইটের সাথে যা পাচ্ছেন এবং ব্যবহৃত টেকনোলজি'
                : 'What Is Included & Programming Stack Used in Your Custom Coded Website'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Domain, Hosting & Tech Stack (1–7) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {inclusions.map((inc) => (
                  <div
                    key={inc.number}
                    className="p-5 rounded-xl bg-[#111114] border border-[#F58B1E]/35"
                  >
                    <p className="font-mono-tabular text-xs font-bold text-[#F58B1E] mb-1">
                      {inc.number}.
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">
                      {inc.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {inc.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-xl bg-[#111114] border border-white/10 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Code2 className="w-4 h-4 text-[#F58B1E]" />
                  <span>
                    {lang === 'bn'
                      ? 'ব্যবহৃত Programming Language ও Framework'
                      : 'Programming Languages, Frameworks & Dependencies'}
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {techStack.map((item) => (
                    <div
                      key={item.number}
                      className="py-3.5 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                          {item.number}.
                        </span>
                        <span className="font-bold text-white text-sm sm:text-base">
                          {item.tech}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-neutral-300 sm:text-right max-w-md">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Codebase Built-In Features (8) */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#111114] border border-white/15 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono-tabular font-bold text-[#F58B1E] mb-2">
                  <Layers className="w-4 h-4" />
                  <span>08. INCLUDED CODE ARCHITECTURE</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-5">
                  {lang === 'bn'
                    ? 'কোডে বিল্ট-ইন যা যা রয়েছে'
                    : 'Everything Engineered Inside the Codebase'}
                </h3>

                <ul className="space-y-3.5 mb-8">
                  {codeFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm sm:text-base text-neutral-200"
                    >
                      <Check className="w-5 h-5 text-[#F58B1E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onGetConsultant}
                className="w-full min-h-[46px] px-5 py-3 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'bn'
                  ? '৬,৫০০ টাকায় অর্ডার করতে ক্লিক করুন'
                  : 'Order Custom Website for 6,500 BDT'}
              </button>
            </div>
          </div>
        </section>

        {/* Section 2: See Our Old Projects (4 Live URLs) */}
        <section className="pt-12 border-t border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
                {lang === 'bn' ? 'আমাদের বিগত ওয়েবসাইটগুলো দেখুন' : 'Live Portfolio'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                See Our Old Projects
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400">
              {lang === 'bn'
                ? 'ক্লিক করে সরাসরি লাইভ ওয়েবসাইটগুলো ভিজিট করুন'
                : 'Click any live domain below to inspect our delivered work'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFER_12_12_DATA.oldProjects.map((project, idx) => (
              <a
                key={project.domain}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-xl bg-[#111114] border border-white/10 hover:border-[#F58B1E] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                      0{idx + 1}.
                    </span>
                    <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-[#F58B1E] transition-colors" />
                  </div>
                  <div className="flex items-center gap-2.5 mb-2">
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
                  Visit Live Website →
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Section 3: All 14 Industry-wise Website Categories */}
        <section className="pt-12 border-t border-white/10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
                {lang === 'bn'
                  ? '১৪টি ইন্ডাস্ট্রি অনুযায়ী ওয়েবসাইট ক্যাটাগরি'
                  : '14 Supported Sectors'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Industry-Wise Website Categories
              </h2>
            </div>

            {/* Interactive Search & Category Filter */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'bn'
                      ? 'ইন্ডাস্ট্রি বা ওয়েবসাইট খুঁজুন...'
                      : 'Search industry or website type...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm bg-[#111114] text-white placeholder:text-neutral-500 border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E]"
                />
              </div>

              <select
                aria-label="Filter by industry"
                value={selectedIndustryId}
                onChange={(e) => setSelectedIndustryId(e.target.value)}
                className="px-3.5 py-2.5 min-h-[44px] text-sm bg-[#111114] text-white border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F58B1E]"
              >
                <option value="all">All 14 Industries</option>
                {OFFER_12_12_DATA.industries.map((ind) => (
                  <option key={ind.id} value={ind.id}>
                    {ind.number}. {ind.titleEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredIndustries.length === 0 ? (
            <div className="p-10 rounded-xl bg-[#111114] border border-white/10 text-center">
              <p className="text-base text-neutral-300 mb-3">
                No matching website category found for “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedIndustryId('all');
                }}
                className="px-4 py-2 text-xs font-bold text-[#080809] bg-[#F58B1E] rounded-lg cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIndustries.map((category) => (
                <article
                  key={category.id}
                  className="p-6 rounded-xl bg-[#111114] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-white/10">
                      <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                        {category.number}.
                      </span>
                      <span className="font-mono-tabular text-xs text-neutral-400">
                        {category.items.length} Types
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-4">
                      {lang === 'bn' ? category.titleBn : category.titleEn}
                    </h3>

                    <ul className="space-y-2 text-sm text-neutral-300">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#F58B1E] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 mt-5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={onGetConsultant}
                      className="text-xs font-semibold text-[#F58B1E] hover:text-white transition-colors cursor-pointer"
                    >
                      Inquire for {category.titleEn} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
