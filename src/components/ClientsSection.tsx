import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CLIENT_CASES, ClientCaseStudy, Language } from '../data/agencyData';

interface ClientsSectionProps {
  lang: Language;
  onBackHome: () => void;
  onChangeLang: (lang: Language) => void;
  onStartProject: () => void;
}

type IndustryFilter = 'all' | ClientCaseStudy['industry'];

const INDUSTRIES: { id: IndustryFilter; labelEn: string; labelBn: string }[] = [
  { id: 'all', labelEn: 'All Industries', labelBn: 'সব ইন্ডাস্ট্রি' },
  { id: 'ecommerce', labelEn: 'E-Commerce', labelBn: 'ই-কমার্স ও ফ্যাশন' },
  { id: 'corporate', labelEn: 'Corporate', labelBn: 'কর্পোরেট ও রিয়েল এস্টেট' },
  { id: 'lifestyle', labelEn: 'Food & FMCG', labelBn: 'ফুড ও লাইফস্টাইল' },
  { id: 'retail', labelEn: 'Retail & Tech', labelBn: 'রিটেইল ও টেক' },
];

export const ClientsSection: React.FC<ClientsSectionProps> = ({
  lang,
  onBackHome,
  onChangeLang,
  onStartProject,
}) => {
  const [industry, setIndustry] = useState<IndustryFilter>('all');

  const filteredClients =
    industry === 'all'
      ? CLIENT_CASES
      : CLIENT_CASES.filter((c) => c.industry === industry);

  return (
    <section
      id="our-client"
      className="relative pt-8 pb-20 lg:pt-12 lg:pb-24 min-h-screen bg-[#080809] text-white border-b border-white/10 overflow-hidden"
    >
      {/* Background Photography with Deep Black Scrim */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/service_web_ecommerce_1797024430258.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080809]/92 via-[#0A0A0C]/88 to-[#080809]/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-[#F58B1E] font-semibold">
              {lang === 'bn' ? 'আমাদের ক্লায়েন্ট' : 'Our Client'}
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

        {/* Header & Industry Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
              {lang === 'bn'
                ? 'আমাদের ক্লায়েন্ট ও সাফল্যের গল্প'
                : 'Our Clients & Proven Outcomes'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {lang === 'bn'
                ? 'যেসব ব্র্যান্ড আমাদের ওপর আস্থা রেখে ডিজিটাল প্রবৃদ্ধি অর্জন করেছে'
                : 'Brands Scaling Revenue & Reach with Digital Grower Ltd'}
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Filter client case studies by industry"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {INDUSTRIES.map((tab) => {
              const active = industry === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndustry(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
        </div>

        {/* Client Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredClients.map((item) => (
            <article
              key={item.id}
              className="bg-[#111114]/90 backdrop-blur-md border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:border-white/25 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400 mb-3">
                  <span className="font-semibold text-neutral-200">
                    {lang === 'bn'
                      ? item.industryLabelBn
                      : item.industryLabelEn}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{item.timeframe}</span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {item.clientName}
                  </h3>
                  <div className="text-left sm:text-right">
                    <span className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-[#F58B1E] block leading-none">
                      {item.metricValue}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {lang === 'bn'
                        ? item.metricLabelBn
                        : item.metricLabelEn}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-neutral-300 leading-relaxed mb-6">
                  <p>
                    <span className="font-semibold text-white">
                      {lang === 'bn' ? 'চ্যালেঞ্জ: ' : 'Challenge: '}
                    </span>
                    {lang === 'bn' ? item.challengeBn : item.challengeEn}
                  </p>
                  <p>
                    <span className="font-semibold text-white">
                      {lang === 'bn' ? 'ফলাফল: ' : 'Outcome: '}
                    </span>
                    {lang === 'bn' ? item.outcomeBn : item.outcomeEn}
                  </p>
                </div>

                <p className="text-xs text-neutral-400 mb-6">
                  <span className="font-semibold text-neutral-200">
                    {lang === 'bn' ? 'ব্যবহৃত সেবা: ' : 'Services: '}
                  </span>
                  {item.servicesUsed.join(' · ')}
                </p>
              </div>

              <blockquote className="pt-5 border-t border-white/10">
                <p className="text-sm font-medium text-neutral-100 italic leading-relaxed mb-2">
                  {lang === 'bn'
                    ? item.testimonialQuoteBn
                    : item.testimonialQuoteEn}
                </p>
                <footer className="text-xs text-neutral-400">
                  <strong className="font-semibold text-white">
                    {item.contactPerson}
                  </strong>{' '}
                  · {item.contactRole}
                </footer>
              </blockquote>
            </article>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base text-neutral-200 font-medium">
            {lang === 'bn'
              ? 'আপনার ব্র্যান্ডকেও কি পরবর্তী সাফল্যের গল্প বানাতে চান?'
              : 'Ready to make your brand our next measurable growth story?'}
          </p>
          <button
            type="button"
            onClick={onStartProject}
            className="px-5 py-2.5 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            {lang === 'bn' ? 'কনসালটেন্টের সাথে কথা বলুন' : 'Get Consultant'}
          </button>
        </div>
      </div>
    </section>
  );
};
