import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clapperboard,
  ExternalLink,
  Film,
  Phone,
  Video,
} from 'lucide-react';
import {
  COMPANY_INFO,
  Language,
  MOVEON_DIGITAL_OVC_PARTNER,
  OVC_TVC_VIDEOS,
  VIDEO_PRODUCTION_CLIENTS,
} from '../data/agencyData';

interface VideoProductionClientsPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackClients: () => void;
  onOpenVideoDetail: (slug: string) => void;
  onGetConsultant: () => void;
}

type VideoTab = 'all' | 'clients' | 'ovc-tvc';

export const VideoProductionClientsPage: React.FC<
  VideoProductionClientsPageProps
> = ({
  lang,
  onChangeLang,
  onBackHome,
  onBackClients,
  onOpenVideoDetail,
  onGetConsultant,
}) => {
  const [activeTab, setActiveTab] = useState<VideoTab>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showClients = activeTab === 'all' || activeTab === 'clients';
  const showOvcTvc = activeTab === 'all' || activeTab === 'ovc-tvc';

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      {/* Hero Banner */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/src/assets/images/service_video_studio_1797024430615.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/85 to-[#070708]/65" />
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
                Our Video Production Services Clients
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
                <Clapperboard className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'ভিডিও প্রোডাকশন এবং OVC/TVC ডিপার্টমেন্ট'
                    : 'Client Reels & Dedicated OVC/TVC Production Department'}
                </span>
              </div>

              <h1
                className="font-extrabold tracking-tight text-white leading-[1.1] mb-4"
                style={{ fontSize: 'clamp(2.05rem, 3.8vw, 3.2rem)' }}
              >
                Our Video Production Services Clients
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-8">
                {lang === 'bn'
                  ? 'হাসপাতাল, ডায়াগনস্টিক সেন্টার, বিশেষজ্ঞ চিকিৎসক, ট্রাভেল এজেন্সি ও অটোমোবাইল ব্র্যান্ডগুলোর জন্য আমাদের নির্মিত ভিডিও কন্টেন্ট এবং স্বতন্ত্র OVC/TVC প্রোডাকশনগুলো সরাসরি দেখুন।'
                  : 'Watch real commercial reels, healthcare brand videos, and dedicated OVC/TVC productions shot, edited, and produced by Digital Grower Ltd (DGL IT).'}
              </p>

              {/* Department / View Switcher */}
              <div
                role="tablist"
                aria-label="Filter video production sections"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-black/60 border border-white/15 rounded-lg"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'all'}
                  onClick={() => setActiveTab('all')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    activeTab === 'all'
                      ? 'bg-[#F58B1E] text-[#080809]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {lang === 'bn'
                    ? 'সকল ভিডিও (১০)'
                    : 'All Productions (10)'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'clients'}
                  onClick={() => setActiveTab('clients')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    activeTab === 'clients'
                      ? 'bg-[#F58B1E] text-[#080809]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {lang === 'bn'
                    ? 'ক্লায়েন্ট ভিডিও কন্টেন্ট (৮)'
                    : 'Client Video Content (8)'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'ovc-tvc'}
                  onClick={() => setActiveTab('ovc-tvc')}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    activeTab === 'ovc-tvc'
                      ? 'bg-[#F58B1E] text-[#080809]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {lang === 'bn'
                    ? 'OVC/TVC ডিপার্টমেন্ট (২)'
                    : 'OVC/TVC Department (2)'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#111114]/90 border border-white/15 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-semibold text-neutral-400">
                  {lang === 'bn' ? 'প্রোডাকশন টিম' : 'In-House Studio'}
                </span>
                <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                  4K · OVC · TVC
                </span>
              </div>
              <p className="text-sm text-neutral-200 leading-relaxed">
                All video reels and commercial productions featured on this page
                were scripted, filmed, and edited by{' '}
                <strong className="text-white">
                  Digital Grower Ltd (DGL IT)
                </strong>
                .
              </p>
              <button
                type="button"
                onClick={onGetConsultant}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                Get Consultant
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20">
        {/* Section 1: Client Video Reels (Side-by-Side Video + English Agency Production Statement) */}
        {showClients && (
          <section id="client-video-content" className="space-y-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
                <Video className="w-4 h-4" />
                <span>
                  {lang === 'bn'
                    ? 'ক্লায়েন্ট ব্র্যান্ড ভিডিও রিলস (৮টি)'
                    : 'Client Video Productions (8 Organizations)'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {lang === 'bn'
                  ? 'ক্লায়েন্ট প্রতিষ্ঠানগুলোর ভিডিও কন্টেন্ট সমূহ'
                  : 'Featured Client Video Reels'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {VIDEO_PRODUCTION_CLIENTS.map((item) => (
                <article
                  key={item.number + item.clientName}
                  className="rounded-xl bg-[#111114] border border-white/10 hover:border-[#F58B1E]/50 transition-colors overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  {/* Left: Embedded Facebook Reel Video */}
                  <div className="sm:col-span-6 bg-black border-b sm:border-b-0 sm:border-r border-white/10 flex items-center justify-center p-3">
                    <div className="w-full max-w-[300px] aspect-[9/16] rounded-lg overflow-hidden bg-[#050506] border border-white/10">
                      <iframe
                        src={item.embedUrl}
                        title={`${item.clientName} Video Reel`}
                        className="w-full h-full border-0"
                        scrolling="no"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Right: Organization Name & Clear English Statement Beside the Video */}
                  <div className="sm:col-span-6 p-6 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tabular text-xs font-bold text-[#F58B1E]">
                          #{item.number}
                        </span>
                        <span className="text-xs text-neutral-400">
                          {lang === 'bn' ? item.sectorBn : item.sectorEn}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white leading-snug">
                        <a
                          href={`/clients/video-production-clients/${item.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenVideoDetail(item.slug);
                          }}
                          className="hover:text-[#F58B1E] transition-colors"
                        >
                          {item.clientName}
                        </a>
                      </h3>

                      {/* Mandatory English Statement beside the video */}
                      <div className="p-4 rounded-lg bg-[#080809] border border-[#F58B1E]/30">
                        <p className="text-sm font-medium text-neutral-100 leading-relaxed">
                          {item.agencyStatementEn}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-2.5">
                      <a
                        href={`/clients/video-production-clients/${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenVideoDetail(item.slug);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/5 border border-white/15 hover:border-[#F58B1E] hover:text-[#F58B1E] rounded-lg transition-colors"
                      >
                        <span>
                          {lang === 'bn'
                            ? 'আলাদা পেইজে দেখুন'
                            : 'Open Dedicated Page'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={item.reelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                      >
                        <span>Watch Reel on Facebook</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Section 2: Separate Department — OVC / TVC */}
        {showOvcTvc && (
          <section
            id="ovc-tvc-department"
            className="pt-12 border-t border-white/10 space-y-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
                  <Film className="w-4 h-4" />
                  <span>
                    {lang === 'bn'
                      ? 'আলাদা ডিপার্টমেন্ট · OVC / TVC প্রোডাকশন'
                      : 'Dedicated Department · Broadcast & Digital Commercials'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                  OVC/TVC Department
                </h2>
              </div>

              <p className="text-sm text-neutral-300 max-w-md">
                {lang === 'bn'
                  ? 'স্ক্রিপ্টিং, স্টুডিও ও আউটডোর শুটিং, সিনেমাটিক এডিটিং এবং সাউন্ড ডিজাইনের জন্য আমাদের ডেডিকেটেড OVC/TVC ডিপার্টমেন্ট।'
                  : 'Full-cycle Online Video Commercial (OVC) and Television Commercial (TVC) production engineered in-house by Digital Grower Ltd.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {OVC_TVC_VIDEOS.map((ovc) => (
                <article
                  key={ovc.number}
                  className="rounded-xl bg-[#111114] border border-[#F58B1E]/35 hover:border-[#F58B1E] transition-colors overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  {/* Embedded OVC/TVC Facebook Reel */}
                  <div className="sm:col-span-6 bg-black border-b sm:border-b-0 sm:border-r border-white/10 flex items-center justify-center p-3">
                    <div className="w-full max-w-[300px] aspect-[9/16] rounded-lg overflow-hidden bg-[#050506] border border-white/10">
                      <iframe
                        src={ovc.embedUrl}
                        title={ovc.titleEn}
                        className="w-full h-full border-0"
                        scrolling="no"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* OVC/TVC Production Details */}
                  <div className="sm:col-span-6 p-6 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <span className="inline-block font-mono-tabular text-xs font-bold text-[#F58B1E]">
                        OVC / TVC · {ovc.number}
                      </span>

                      <h3 className="text-xl font-bold text-white leading-snug">
                        <a
                          href={`/clients/video-production-clients/${ovc.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenVideoDetail(ovc.slug);
                          }}
                          className="hover:text-[#F58B1E] transition-colors"
                        >
                          {lang === 'bn' ? ovc.titleBn : ovc.titleEn}
                        </a>
                      </h3>

                      <p className="text-sm text-neutral-300 leading-relaxed">
                        {lang === 'bn' ? ovc.descriptionBn : ovc.descriptionEn}
                      </p>

                      <div className="p-3.5 rounded-lg bg-[#080809] border border-white/10">
                        <p className="text-xs font-medium text-neutral-200 leading-relaxed">
                          All video content and commercial post-production is
                          created by Digital Grower Ltd (DGL IT) — OVC/TVC
                          Department.
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-2.5">
                      <a
                        href={`/clients/video-production-clients/${ovc.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenVideoDetail(ovc.slug);
                        }}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/5 border border-white/15 hover:border-[#F58B1E] hover:text-[#F58B1E] rounded-lg transition-colors"
                      >
                        <span>
                          {lang === 'bn'
                            ? 'আলাদা পেইজে দেখুন'
                            : 'Open Dedicated Page'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={ovc.reelUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                      >
                        <span>Watch OVC/TVC on Facebook</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Featured Client inside OVC/TVC Section: MoveOn Digital */}
            <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-[#F58B1E]/45 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#F58B1E]">
                  <span>OVC/TVC Department · Featured Client</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-neutral-300">
                    {lang === 'bn'
                      ? MOVEON_DIGITAL_OVC_PARTNER.roleBn
                      : MOVEON_DIGITAL_OVC_PARTNER.roleEn}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">
                  {MOVEON_DIGITAL_OVC_PARTNER.name}
                </h3>

                <p className="text-sm sm:text-base text-neutral-100 leading-relaxed">
                  {lang === 'bn'
                    ? MOVEON_DIGITAL_OVC_PARTNER.statementBn
                    : MOVEON_DIGITAL_OVC_PARTNER.statementEn}
                </p>

                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-300 pt-1">
                  {MOVEON_DIGITAL_OVC_PARTNER.servicesUsed.map((srv) => (
                    <li key={srv} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#F58B1E]" />
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0">
                <a
                  href={`/clients/video-production-clients/${MOVEON_DIGITAL_OVC_PARTNER.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenVideoDetail(MOVEON_DIGITAL_OVC_PARTNER.slug);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                >
                  <span>
                    {lang === 'bn'
                      ? 'MoveOn Digital পেইজ দেখুন'
                      : 'View MoveOn Digital Page'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA Strip */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#111114] border border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
              {lang === 'bn'
                ? 'আপনার ব্র্যান্ডের জন্য প্রফেশনাল ভিডিও বা OVC/TVC তৈরি করতে চান?'
                : 'Ready to Produce High-Converting Video Content or OVC/TVC?'}
            </h3>
            <p className="text-sm text-neutral-300">
              {lang === 'bn'
                ? 'স্ক্রিপ্টিং, শুটিং ও ভিডিও এডিটিং সার্ভিসের জন্য আজই আমাদের টিমের সাথে কথা বলুন।'
                : 'Book a production consultation with Digital Grower Ltd (DGL IT) today.'}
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
      </div>
    </div>
  );
};
