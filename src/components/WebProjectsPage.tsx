import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Code2,
  Phone,
} from 'lucide-react';
import { SiteIcon } from './SiteIcon';
import { COMPANY_INFO, Language } from '../data/agencyData';
import {
  WEB_DEVELOPING_PROJECTS,
  WebDevelopingProjectItem,
} from '../data/offerData';

interface WebProjectsPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackClients: () => void;
  onOpenOfferPage: () => void;
  onGetConsultant: () => void;
}

type ProjectFilter = 'all' | WebDevelopingProjectItem['category'];

const PROJECT_FILTERS: {
  id: ProjectFilter;
  labelEn: string;
  labelBn: string;
}[] = [
  { id: 'all', labelEn: 'All Projects (8)', labelBn: 'সকল প্রজেক্ট (৮)' },
  {
    id: 'corporate',
    labelEn: 'Corporate & Services',
    labelBn: 'কর্পোরেট ও সার্ভিস',
  },
  { id: 'healthcare', labelEn: 'Healthcare', labelBn: 'হেলথকেয়ার ও হাসপাতাল' },
  { id: 'ecommerce', labelEn: 'E-Commerce', labelBn: 'ই-কমার্স' },
  { id: 'portal', labelEn: 'Travel & Portal', labelBn: 'ট্রাভেল ও পোর্টাল' },
];

export const WebProjectsPage: React.FC<WebProjectsPageProps> = ({
  lang,
  onChangeLang,
  onBackHome,
  onBackClients,
  onOpenOfferPage,
  onGetConsultant,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filteredProjects =
    activeFilter === 'all'
      ? WEB_DEVELOPING_PROJECTS
      : WEB_DEVELOPING_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Atmospheric Hero Header */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/src/assets/images/service_web_ecommerce_1797024430258.jpg"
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
                Our Web Developing Project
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
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F58B1E] mb-3">
              <Code2 className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? 'আমাদের ক্লায়েন্ট · ওয়েব ডেভেলপমেন্ট পোর্টফোলিও'
                  : 'Our Clients · Custom Coded Web Portfolio'}
              </span>
            </div>

            <h1
              className="font-extrabold tracking-tight text-white leading-[1.1] mb-4"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.3rem)' }}
            >
              Our Web Developing Project
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8">
              {lang === 'bn'
                ? 'Digital Grower Ltd (DGL IT) কর্তৃক তৈরি ও ডেলিভারি করা লাইভ ওয়েবসাইটগুলো দেখুন। কর্পোরেট, হাসপাতাল, ই-কমার্স, ট্রাভেল ও সার্ভিস সেক্টরের প্রতিটি প্রজেক্ট আধুনিক টেকনোলজি, রেসপন্সিভ ডিজাইন এবং SEO স্ট্যান্ডার্ড মেনে তৈরি করা হয়েছে।'
                : 'Explore live websites engineered and launched by Digital Grower Ltd (DGL IT) across healthcare, corporate services, e-commerce, automotive, training, and global consultancy sectors.'}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onGetConsultant}
                className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'bn'
                    ? 'নতুন ওয়েবসাইটের জন্য পরামর্শ নিন'
                    : 'Build a Website Like These'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="/services/offers/12-12-offer"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenOfferPage();
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[48px] text-sm sm:text-base font-semibold text-white bg-black/55 border border-white/20 hover:border-[#F58B1E] rounded-lg transition-colors"
              >
                <span>
                  {lang === 'bn'
                    ? '12.12 Offer দেখুন (৬,৫০০/-)'
                    : 'View 12.12 Offer (6,500 BDT)'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* See Our Old Project Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
              {lang === 'bn'
                ? 'লাইভ ক্লায়েন্ট ওয়েবসাইট তালিকা (৮টি)'
                : 'Live Client Showcase (8 Websites)'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              See Our Old Project:
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter web projects by industry"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <a
              key={project.domain}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-xl bg-[#111114] border border-white/10 hover:border-[#F58B1E] transition-colors flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <SiteIcon domain={project.domain} size="md" />
                    <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                      {project.number}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-[#F58B1E] transition-colors shrink-0" />
                </div>

                <h3 className="font-mono-tabular text-sm sm:text-base font-bold text-white group-hover:text-[#F58B1E] transition-colors break-all mb-2.5">
                  {project.domain}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-4">
                  {lang === 'bn' ? project.sectorBn : project.sectorEn}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-[11px] text-neutral-400">
                  {lang === 'bn' ? project.stackBn : project.stackEn}
                </span>
                <span className="text-xs font-semibold text-[#F58B1E] shrink-0">
                  {lang === 'bn' ? 'ভিজিট' : 'Visit'} →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-xl bg-[#111114] border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
              {lang === 'bn'
                ? 'আপনার ব্যবসার জন্যও এমন প্রফেশনাল ওয়েবসাইট তৈরি করতে চান?'
                : 'Ready to Launch a Custom Coded Website for Your Brand?'}
            </h3>
            <p className="text-sm text-neutral-300">
              {lang === 'bn'
                ? 'আমাদের সাথে কথা বলুন অথবা ১২.১২ অফারের আওতায় ডোমেইন ও হোস্টিংসহ ওয়েবসাইট বুক করুন।'
                : 'Speak directly with our Dhaka engineering team or book under our 12.12 Offer.'}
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
