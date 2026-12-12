import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Phone,
  BookOpen,
} from 'lucide-react';
import {
  AgencyService,
  COMPANY_INFO,
  Language,
  SERVICES,
} from '../data/agencyData';

interface ServiceDetailPageProps {
  service: AgencyService;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onNavigateService: (slug: string) => void;
  onGetConsultant: (serviceId: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  lang,
  onChangeLang,
  onBackHome,
  onNavigateService,
  onGetConsultant,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [service.slug]);

  const title = lang === 'bn' ? service.titleBn : service.titleEn;
  const summary = lang === 'bn' ? service.summaryBn : service.summaryEn;
  const deliverables =
    lang === 'bn' ? service.deliverablesBn : service.deliverablesEn;
  const turnaround = lang === 'bn' ? service.turnaroundBn : service.turnaroundEn;

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Service Hero Banner */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src={service.image}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/85 to-[#070708]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
          {/* Breadcrumb + Language Switcher */}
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
              <span>{lang === 'bn' ? 'আমাদের সেবা' : 'Our Services'}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#F58B1E] font-semibold">{title}</span>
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
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-300 mb-4">
                <span className="font-mono-tabular font-bold text-[#F58B1E]">
                  Service {service.number}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#F58B1E]" />
                  <span>
                    {service.readTimeMinutes}{' '}
                    {lang === 'bn' ? 'মিনিটের আর্টিকেল' : 'min read'}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular text-white font-semibold">
                  {service.impactMetric}
                </span>
              </div>

              <h1
                className="font-extrabold tracking-tight text-white leading-[1.1] mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
              >
                {title}
              </h1>

              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mb-8">
                {summary}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onGetConsultant(service.id)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'bn'
                      ? 'এই সেবার জন্য কনসালটেন্ট নিন'
                      : 'Get Consultant for This Service'}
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

            <div className="lg:col-span-4">
              <div className="rounded-xl overflow-hidden border border-white/15 bg-black">
                <img
                  src={service.image}
                  alt={service.titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body + Sidebar Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8 Cols: In-Depth SEO Article */}
          <article className="lg:col-span-8 space-y-10">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-[#F58B1E] pb-4 border-b border-white/10">
              <BookOpen className="w-4 h-4" />
              <span>
                {lang === 'bn'
                  ? `বিস্তারিত আর্টিকেল · ${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`
                  : `Editorial Guide · ${COMPANY_INFO.name} (${COMPANY_INFO.shortName})`}
              </span>
            </div>

            {service.articleSections.map((section) => (
              <section key={section.headingEn} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {lang === 'bn' ? section.headingBn : section.headingEn}
                </h2>
                <div className="space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                  {(lang === 'bn'
                    ? section.paragraphsBn
                    : section.paragraphsEn
                  ).map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            ))}

            {/* Deliverables Breakdown */}
            <section className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-white/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {lang === 'bn'
                    ? 'এই সার্ভিসে আপনি যা যা পাচ্ছেন'
                    : 'Core Deliverables & Standards'}
                </h2>
                <span className="font-mono-tabular text-xs font-semibold text-[#F58B1E]">
                  {turnaround}
                </span>
              </div>
              <ul className="space-y-3 pt-2">
                {deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-200"
                  >
                    <Check className="w-5 h-5 text-[#F58B1E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Service FAQs */}
            <section className="space-y-5 pt-4 border-t border-white/10">
              <h2 className="text-2xl font-bold text-white">
                {lang === 'bn'
                  ? 'সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)'
                  : 'Frequently Asked Questions'}
              </h2>
              <div className="space-y-4">
                {service.faqs.map((faq) => (
                  <div
                    key={faq.questionEn}
                    className="p-5 sm:p-6 rounded-xl bg-[#111114] border border-white/10"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                      {lang === 'bn' ? faq.questionBn : faq.questionEn}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                      {lang === 'bn' ? faq.answerBn : faq.answerEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Right 4 Cols: All 9 Individual Service Pages Directory + CTA */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-xl bg-[#111114] border border-white/15 space-y-4">
              <p className="text-xs font-semibold text-[#F58B1E]">
                {lang === 'bn'
                  ? 'সরাসরি পরামর্শ নিন'
                  : 'Speak with an Expert'}
              </p>
              <h3 className="text-xl font-bold text-white">
                {lang === 'bn'
                  ? 'আপনার ব্যবসার জন্য কাস্টম প্ল্যান চান?'
                  : 'Need a Tailored Plan for Your Brand?'}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {lang === 'bn'
                  ? '৮ বছরের অভিজ্ঞতাসম্পন্ন আমাদের টিমের সাথে কথা বলুন এবং আপনার প্রজেক্টের জন্য ফ্রি কনসালটেশন বুক করুন।'
                  : 'Consult our 8-year Dhaka strategy team for a customized campaign roadmap and budget breakdown.'}
              </p>
              <button
                type="button"
                onClick={() => onGetConsultant(service.id)}
                className="w-full min-h-[46px] px-4 py-2.5 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'Get Consultant' : 'Get Consultant'}
              </button>
            </div>

            {/* Directory of All 9 SEO Service Pages */}
            <nav
              aria-label="All Services Directory"
              className="p-6 rounded-xl bg-[#111114] border border-white/10"
            >
              <p className="text-xs font-semibold text-neutral-400 mb-4">
                {lang === 'bn'
                  ? 'আমাদের সকল সার্ভিস পেইজ (৯টি)'
                  : 'All 9 Service Pages'}
              </p>
              <ul className="space-y-1.5">
                {SERVICES.map((item) => {
                  const isCurrent = item.slug === service.slug;
                  return (
                    <li key={item.id}>
                      <a
                        href={`/services/${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateService(item.slug);
                        }}
                        className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                          isCurrent
                            ? 'bg-[#F58B1E]/15 text-[#F58B1E] font-semibold'
                            : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="truncate">
                          {item.number}.{' '}
                          {lang === 'bn' ? item.titleBn : item.titleEn}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </div>
  );
};
