import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clapperboard,
  ExternalLink,
  Phone,
} from 'lucide-react';
import {
  COMPANY_INFO,
  Language,
  MOVEON_DIGITAL_OVC_PARTNER,
  OVC_TVC_VIDEOS,
  OvcTvcVideoItem,
  VIDEO_PRODUCTION_CLIENTS,
  VideoProductionClientItem,
} from '../data/agencyData';

export type VideoDetailTarget =
  | { kind: 'client'; item: VideoProductionClientItem }
  | { kind: 'ovc'; item: OvcTvcVideoItem }
  | { kind: 'moveon' };

interface VideoClientDetailPageProps {
  target: VideoDetailTarget;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onBackHome: () => void;
  onBackVideoClients: () => void;
  onSelectVideoSlug: (slug: string) => void;
  onGetConsultant: () => void;
}

export const VideoClientDetailPage: React.FC<VideoClientDetailPageProps> = ({
  target,
  lang,
  onChangeLang,
  onBackHome,
  onBackVideoClients,
  onSelectVideoSlug,
  onGetConsultant,
}) => {
  const currentSlug =
    target.kind === 'moveon'
      ? MOVEON_DIGITAL_OVC_PARTNER.slug
      : target.item.slug;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSlug]);

  const title =
    target.kind === 'client'
      ? target.item.clientName
      : target.kind === 'ovc'
      ? lang === 'bn'
        ? target.item.titleBn
        : target.item.titleEn
      : MOVEON_DIGITAL_OVC_PARTNER.name;

  const badge =
    target.kind === 'client'
      ? lang === 'bn'
        ? target.item.sectorBn
        : target.item.sectorEn
      : target.kind === 'ovc'
      ? 'OVC / TVC Department'
      : lang === 'bn'
      ? MOVEON_DIGITAL_OVC_PARTNER.roleBn
      : MOVEON_DIGITAL_OVC_PARTNER.roleEn;

  return (
    <div className="bg-[#080809] text-white min-h-screen">
      <section className="relative border-b border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/src/assets/images/service_video_studio_1797024430615.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/85 to-[#070708]/70" />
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
              <a
                href="/clients/video-production-clients"
                onClick={(e) => {
                  e.preventDefault();
                  onBackVideoClients();
                }}
                className="text-neutral-300 hover:text-[#F58B1E] transition-colors"
              >
                Our Video Production Services Clients
              </a>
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

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F58B1E] mb-3">
              <Clapperboard className="w-4 h-4" />
              <span>{badge}</span>
            </div>
            <h1
              className="font-extrabold tracking-tight text-white leading-[1.1] mb-4"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
            >
              {title}
            </h1>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Cols: Video Embed + Production Credit */}
          <div className="lg:col-span-8">
            {target.kind === 'moveon' ? (
              <div className="p-8 rounded-xl bg-[#111114] border border-[#F58B1E]/40 space-y-6">
                <span className="inline-block font-mono-tabular text-xs font-bold text-[#F58B1E]">
                  OVC/TVC Section · Digital Services Partner
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {MOVEON_DIGITAL_OVC_PARTNER.name}
                </h2>
                <div className="p-5 rounded-lg bg-[#080809] border border-[#F58B1E]/30">
                  <p className="text-base text-neutral-100 leading-relaxed">
                    {lang === 'bn'
                      ? MOVEON_DIGITAL_OVC_PARTNER.statementBn
                      : MOVEON_DIGITAL_OVC_PARTNER.statementEn}
                  </p>
                </div>
                <p className="text-sm text-neutral-300">
                  {lang === 'bn'
                    ? 'প্রদত্ত সেবাসমূহ: '
                    : 'Services Delivered: '}
                  <span className="text-white font-semibold">
                    {MOVEON_DIGITAL_OVC_PARTNER.servicesUsed.join(' · ')}
                  </span>
                </p>
                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onGetConsultant}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Get Consultant</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-black border border-white/20 hover:border-[#F58B1E] rounded-lg transition-colors font-mono-tabular"
                  >
                    <Phone className="w-4 h-4 text-[#F58B1E]" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-[#111114] border border-white/15 overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 bg-black p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10">
                  <div className="w-full max-w-[320px] aspect-[9/16] rounded-lg overflow-hidden bg-[#050506] border border-white/10">
                    <iframe
                      src={target.item.embedUrl}
                      title={title}
                      className="w-full h-full border-0"
                      scrolling="no"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>

                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold text-white">{title}</h2>
                    <div className="p-4 rounded-lg bg-[#080809] border border-[#F58B1E]/30">
                      <p className="text-sm font-medium text-neutral-100 leading-relaxed">
                        {target.kind === 'client'
                          ? target.item.agencyStatementEn
                          : lang === 'bn'
                          ? target.item.descriptionBn
                          : target.item.descriptionEn}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <a
                      href={target.item.reelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#080809] bg-[#F58B1E] hover:bg-[#EA580C] hover:text-white rounded-lg transition-colors"
                    >
                      <span>Watch Reel on Facebook</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={onGetConsultant}
                      className="w-full px-4 py-3 text-sm font-semibold text-white bg-white/10 border border-white/15 hover:border-[#F58B1E] rounded-lg transition-colors cursor-pointer"
                    >
                      Get Consultant for Video Production
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Cols: All Video Production & OVC/TVC Pages */}
          <aside className="lg:col-span-4 p-6 rounded-xl bg-[#111114] border border-white/10 space-y-5">
            <div>
              <p className="text-xs font-semibold text-neutral-400 mb-3">
                Client Video Productions
              </p>
              <ul className="space-y-1">
                {VIDEO_PRODUCTION_CLIENTS.map((item) => {
                  const isCurrent = item.slug === currentSlug;
                  return (
                    <li key={item.slug}>
                      <a
                        href={`/clients/video-production-clients/${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectVideoSlug(item.slug);
                        }}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          isCurrent
                            ? 'bg-[#F58B1E]/15 text-[#F58B1E] font-bold'
                            : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="truncate">
                          {item.number}. {item.clientName}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs font-semibold text-[#F58B1E] mb-3">
                OVC/TVC Department
              </p>
              <ul className="space-y-1">
                {OVC_TVC_VIDEOS.map((ovc) => {
                  const isCurrent = ovc.slug === currentSlug;
                  return (
                    <li key={ovc.slug}>
                      <a
                        href={`/clients/video-production-clients/${ovc.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectVideoSlug(ovc.slug);
                        }}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          isCurrent
                            ? 'bg-[#F58B1E]/15 text-[#F58B1E] font-bold'
                            : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="truncate">{ovc.titleEn}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href={`/clients/video-production-clients/${MOVEON_DIGITAL_OVC_PARTNER.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectVideoSlug(MOVEON_DIGITAL_OVC_PARTNER.slug);
                    }}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      currentSlug === MOVEON_DIGITAL_OVC_PARTNER.slug
                        ? 'bg-[#F58B1E]/15 text-[#F58B1E] font-bold'
                        : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="truncate">
                      {MOVEON_DIGITAL_OVC_PARTNER.name} (Digital Services)
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
