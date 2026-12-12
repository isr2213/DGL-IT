import React, { useState } from 'react';
import { ArrowLeft, MapPin, Phone, Globe, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/agencyData';

interface AboutSectionProps {
  lang: Language;
  onBackHome: () => void;
  onChangeLang: (lang: Language) => void;
}

const CEO_PORTRAIT_URL =
  '/assets/aistudio/605640807_924427296681266_5533662181459966657_n_48b538c1.jpg';

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  onBackHome,
  onChangeLang,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const pillars =
    lang === 'bn'
      ? [
          'ব্যবসার ব্র্যান্ডিং থেকে শুরু করে সেলস বৃদ্ধি—সব দায়িত্ব আমাদের',
          'সকল ইন্ডাস্ট্রিতে প্রায় ৮ বছরের কার্যকর ডিজিটাল ও আইটি সেবা অভিজ্ঞতা',
          'ওয়েব, মার্কেটিং ও থার্ড-পার্টির মাধ্যমে সরকারি প্রজেক্ট ডাটা এন্ট্রিসহ সম্পূর্ণ আইটি সলিউশন',
        ]
      : [
          'End-to-end ownership from business branding to measurable sales growth',
          'Nearly 8 years of proven execution across virtually every industry vertical',
          'Full-spectrum IT work including third-party government project data entry operations',
        ];

  return (
    <section
      id="about-us"
      className="relative pt-8 pb-20 lg:pt-12 lg:pb-24 min-h-screen bg-[#0A0A0C] text-white border-b border-white/10 overflow-hidden"
    >
      {/* Background Studio Photo with Black Scrim */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/about_agency_team_1797024430829.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#080809]/92 via-[#0A0A0C]/88 to-[#080809]/95" />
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
              {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Us'}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* CEO & Founder Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[420px] sm:min-h-[500px] lg:min-h-0 rounded-2xl overflow-hidden border border-white/15 bg-[#111114] shadow-2xl">
              {!imgFailed ? (
                <img
                  src={CEO_PORTRAIT_URL}
                  alt="Md Imran Sikder — CEO & Founder of DGL IT (Digital Grower Ltd)"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#080809] to-[#7C3205] flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-2xl font-bold text-white">
                    Md Imran Sikder
                  </span>
                  <span className="text-sm text-[#F58B1E] mt-1">
                    CEO &amp; Founder · DGL IT (Digital Grower Ltd)
                  </span>
                </div>
              )}

              {/* Bottom Caption Scrim with WCAG Contrast */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080809] via-[#080809]/85 to-transparent pt-20 pb-6 px-6 sm:px-7 text-center sm:text-left">
                <p className="text-xs font-semibold text-[#F58B1E] tracking-wide mb-1">
                  {lang === 'bn'
                    ? 'সিইও এবং ফাউন্ডার · DGL IT (Digital Grower Ltd)'
                    : 'CEO & Founder · DGL IT (Digital Grower Ltd)'}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Md Imran Sikder
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300 mt-1.5">
                  {COMPANY_INFO.shortName} · Est. {COMPANY_INFO.foundedYear} ·{' '}
                  {COMPANY_INFO.promiseTagline}
                </p>
              </div>
            </div>
          </div>

          {/* Company Mission, Multi-Industry IT Experience & Dhaka Headquarters */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div className="text-center lg:text-left">
              <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
                {lang === 'bn'
                  ? 'আমাদের সম্পর্কে · DGL IT (Digital Grower Ltd)'
                  : 'About Us · DGL IT (Digital Grower Ltd)'}
              </p>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-5 text-balance">
                {lang === 'bn'
                  ? 'আপনার ব্যাবসায় প্রতিষ্ঠানের ব্র্যান্ডিং থেকে সেল বাড়ানোর সম্পূর্ণ দায়িত্ব আমাদের'
                  : 'From Business Branding to Sales Growth—Leave Your Business With Us Worry-Free'}
              </h1>

              <div className="space-y-4 text-base text-neutral-200 leading-relaxed mb-7">
                {lang === 'bn' ? (
                  <>
                    <p>
                      আপনার ব্যাবসায় প্রতিষ্ঠানের ব্রান্ডিং থেকে শুরু করে সেল
                      বাড়ানোর দায়িত্ব সম্পূর্ণ আমাদের। আমরা চ্যালেঞ্জ নিয়ে আপনার
                      ব্যাবসায়কে ডেভেলপ করে থাকি।
                    </p>
                    <p>
                      আমাদের সকল ইন্ডাষ্ট্রিজ নিয়ে কাজ করার অভিজ্ঞতা রয়েছে।
                      প্রায় ৮ বছর যাবৎ আমরা ডিজিটাল সেবা দিয়ে যাচ্ছি। আইটি
                      ইন্ডাষ্ট্রিতে সকল ধরনের কাজ আমরা করে থাকি—এমনকি থার্ড
                      পার্টির মাধ্যমে সরকারী প্রজেক্ট এর ডাটা এন্ট্রি এর কাজও
                      আমরা করেছি। অর্থাৎ আপনার ব্যাবসায় আমাদের উপর ছেড়ে দিয়ে আপনি
                      নিশ্চিন্ত থাকতে পারেন।
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      From building your business brand identity to increasing
                      your sales, the complete responsibility is ours. We embrace
                      every challenge to develop, position, and scale your
                      business for sustainable growth.
                    </p>
                    <p>
                      We bring proven experience working across virtually all
                      industries and have been delivering reliable digital
                      services for nearly 8 years. We handle all kinds of work in
                      the IT industry—including executing government project data
                      entry operations through third-party partnerships. In short,
                      you can hand your business operations over to us and stay
                      completely worry-free.
                    </p>
                  </>
                )}
              </div>

              <ul className="space-y-3 mb-8 text-left">
                {pillars.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-100"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#F58B1E] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Leadership & Dhaka Headquarters Ledger */}
            <div className="bg-[#111114]/90 backdrop-blur-md border border-white/15 rounded-xl p-6 space-y-4 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div>
                  <p className="text-xs font-semibold text-[#F58B1E]">
                    {lang === 'bn'
                      ? 'প্রতিষ্ঠানের নেতৃত্ব'
                      : 'Agency Leadership'}
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white mt-0.5">
                    Md Imran Sikder
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-medium text-neutral-300">
                  CEO &amp; Founder · DGL IT (Digital Grower Ltd)
                </p>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#F58B1E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-neutral-400">
                    {lang === 'bn' ? 'অফিসের ঠিকানা' : 'Dhaka Headquarters'}
                  </p>
                  <p className="text-sm font-medium text-neutral-100 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3 group"
                >
                  <Phone className="w-5 h-5 text-[#F58B1E] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-neutral-400">
                      {lang === 'bn' ? 'আজই যোগাযোগ করুন' : 'Phone / Hotline'}
                    </p>
                    <p className="font-mono-tabular text-base font-bold text-white group-hover:text-[#F58B1E] transition-colors">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <Globe className="w-5 h-5 text-[#F58B1E] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-neutral-400">
                      {lang === 'bn' ? 'ওয়েবসাইট' : 'Website'}
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:text-[#F58B1E] transition-colors">
                      {COMPANY_INFO.website}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
