import React, { useState } from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { COMPANY_INFO, Language } from '../data/agencyData';

interface HeroSectionProps {
  lang: Language;
  onChangeLang?: (lang: Language) => void;
  onExploreServices: () => void;
  onOpenConsult?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onExploreServices,
}) => {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      id="homepage"
      className="relative bg-[#080809] text-white border-b border-white/10 overflow-hidden"
    >
      {/* Full-Bleed Dramatic Background Photograph with Text Layered Directly Over Image */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {!bgFailed && (
          <img
            src="/src/assets/images/hero_agency_studio_1797024428035.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/78 to-[#070708]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080809] via-transparent to-[#080809]/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Dominant Typography & Primary CTAs (Centered on Mobile) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1
              className="font-extrabold tracking-tight text-white leading-[1.1] mb-6 mx-auto lg:mx-0"
              style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.85rem)' }}
            >
              {lang === 'bn' ? (
                <>
                  স্মার্ট সমাধান, ডিজিটাল সফলতা —{' '}
                  <span className="text-[#F58B1E]">আপনার ব্র্যান্ড</span>, আমাদের
                  দায়িত্ব
                </>
              ) : (
                <>
                  Smart Solutions, Digital Success —{' '}
                  <span className="text-[#F58B1E]">Your Brand</span>, Our
                  Responsibility
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-9">
              {lang === 'bn'
                ? 'গত ৮ বছর ধরে Digital Grower Ltd (DGL IT) মিডিয়া বাইং, ৩৬০° ডিজিটাল মার্কেটিং, ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট, সোশ্যাল মিডিয়া মার্কেটিং, মিডিয়া বাইং ও গুগল অ্যাডভান্স মার্কেটিং, পারফরম্যান্স মার্কেটিং SEO, বিজনেস গ্রোথ হ্যাক, OVC/TVC ভিডিও প্রোডাকশন এবং ই-কমার্স সাপোর্টের মাধ্যমে উচ্চাকাঙ্ক্ষী ব্যবসাগুলোকে এগিয়ে নিয়ে যাচ্ছে।'
                : 'Trusted for over 8 years, Digital Grower Ltd (DGL IT) guides ambitious businesses through Media Buying, 360° Digital Marketing, Website Design & Development, Social Media Marketing, Media Buying & Google Advance Marketing, Performance Marketing SEO, Business Growth Hack, OVC/TVC Video Production, and E-Commerce Support.'}
            </p>

            {/* Primary Get Consultant CTA Connected to WhatsApp + Explore Services */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 min-h-[48px] sm:min-h-[50px] text-sm sm:text-base font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080809] group"
              >
                <span className="w-6 h-6 rounded-full bg-[#25D366] border border-white flex items-center justify-center shrink-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 fill-white"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.1c-.24.68-1.42 1.31-1.97 1.39-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.96-1.28-4.89-4.27-5.04-4.47-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.48.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
                  </svg>
                </span>
                <span>
                  {lang === 'bn' ? 'কনসালটেন্ট নিন' : 'Get Consultant'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center px-3 py-2.5 min-h-[44px] text-sm font-semibold text-neutral-300 hover:text-[#F58B1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'bn' ? 'সেবাসমূহ দেখুন →' : 'Explore Services →'}
              </button>
            </div>
          </div>

          {/* Right Floating Dark-Glass Summary Card Over Photo */}
          <div className="lg:col-span-5">
            <div className="bg-[#0C0C0E]/80 backdrop-blur-md border border-white/15 rounded-xl p-6 sm:p-8 shadow-2xl text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-between gap-3 mb-5">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F58B1E]">
                  <Globe className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'bn'
                      ? '৩৬০° ডিজিটাল ও আইটি সলিউশন'
                      : 'All 360° Digital & IT Solutions'}
                  </span>
                </div>
                <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#F58B1E]">
                  8+ Yrs
                </span>
              </div>

              <blockquote className="text-lg sm:text-xl font-bold text-white leading-snug mb-6">
                {lang === 'bn'
                  ? '“আপনার ব্যবসাকে ডিজিটাল বিশ্বে নিয়ে যেতে আমরা আছি আপনার পাশে।”'
                  : `“${COMPANY_INFO.promiseTagline} — ${COMPANY_INFO.subTagline}.”`}
              </blockquote>

              <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm text-center sm:text-left">
                <div>
                  <p className="font-semibold text-[#F58B1E] mb-1.5">
                    {lang === 'bn' ? 'গ্রোথ ও ওয়েব' : 'Growth & Web'}
                  </p>
                  <p className="text-neutral-300 leading-relaxed">
                    Media Buying · Digital Marketing 360 · Web Design · SEO ·
                    FB &amp; Google Ads
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#F58B1E] mb-1.5">
                    {lang === 'bn' ? 'স্টুডিও ও কমার্স' : 'Studio & Commerce'}
                  </p>
                  <p className="text-neutral-300 leading-relaxed">
                    OVC / TVC Production · Graphic &amp; Motion · Video Editing ·
                    E-Commerce Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Along Hero Bottom (Centered on Mobile) */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center lg:text-left">
          <div>
            <p className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-[#F58B1E]">
              8+ {lang === 'bn' ? 'বছর' : 'Years'}
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {lang === 'bn'
                ? 'ডিজিটাল মার্কেটিং ও আইটি অভিজ্ঞতা (২০১৮ থেকে)'
                : 'Proven digital marketing & IT experience since 2018'}
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-white">
              9 {lang === 'bn' ? 'টি সেবা' : 'Core Services'}
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {lang === 'bn'
                ? 'মিডিয়া বাইং থেকে ওয়েব, SEO ও ভিডিও প্রোডাকশন'
                : 'From media buying to web engineering, SEO & video'}
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-[#F58B1E]">
              420+
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              {lang === 'bn'
                ? 'সফল ব্র্যান্ড ক্যাম্পেইন ও প্রজেক্ট ডেলিভারি'
                : 'Brand campaigns & digital launches delivered'}
            </p>
          </div>
          <div className="min-w-0">
            <p className="font-mono-tabular text-sm sm:text-xl lg:text-2xl font-extrabold text-white break-words">
              {COMPANY_INFO.website}
            </p>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Jatrabari, Dhaka-1362 · Hotline {COMPANY_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
