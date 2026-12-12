import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { EXPERIENCE_MILESTONES, Language } from '../data/agencyData';

interface ExperienceSectionProps {
  lang: Language;
  onBackHome: () => void;
  onChangeLang: (lang: Language) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  lang,
  onBackHome,
  onChangeLang,
}) => {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>(
    EXPERIENCE_MILESTONES[3].id
  );

  const activeMilestone =
    EXPERIENCE_MILESTONES.find((m) => m.id === selectedPhaseId) ||
    EXPERIENCE_MILESTONES[3];

  return (
    <section
      id="our-experience"
      className="relative pt-8 pb-20 lg:pt-12 lg:pb-24 min-h-screen bg-[#0A0A0C] text-white border-b border-white/10 overflow-hidden"
    >
      {/* Atmospheric Studio Background Photography with Black Scrim */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img
          src="/src/assets/images/service_video_studio_1797024430615.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080809]/92 via-[#0A0A0C]/85 to-[#080809]/95" />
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
              {lang === 'bn' ? 'আমাদের অভিজ্ঞতা' : 'Our Experience'}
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

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
              {lang === 'bn'
                ? 'আমাদের অভিজ্ঞতা · ২০১৮–২০২৬'
                : 'Our Experience · 2018–2026'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {lang === 'bn'
                ? 'ডিজিটাল মার্কেটিং ও আইটি সেক্টরে ৮ বছরের বাস্তব অভিজ্ঞতা'
                : '8 Years of Proven Digital Growth & Technical Execution'}
            </h1>
          </div>

          <p className="text-sm sm:text-base text-neutral-300 max-w-md leading-relaxed">
            {lang === 'bn'
              ? '২০১৮ সালে যাত্রা শুরুর পর থেকে প্রতিটি অ্যালগরিদম পরিবর্তন, ই-কমার্স ট্রেন্ড ও কনভার্শন কৌশলে আমরা কাজ করেছি।'
              : 'Since 2018, our Dhaka studio has evolved alongside shifting ad algorithms, e-commerce rails, and commercial storytelling formats.'}
          </p>
        </div>

        {/* Interactive 8-Year Journey Selector + Active Detail View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Phase Selector Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {EXPERIENCE_MILESTONES.map((milestone) => {
              const isSelected = milestone.id === activeMilestone.id;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setSelectedPhaseId(milestone.id)}
                  className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58B1E] ${
                    isSelected
                      ? 'bg-[#141417]/95 border-[#F58B1E] text-white'
                      : 'bg-[#0F0F12]/80 border-white/10 text-neutral-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1.5">
                    <span className="font-mono-tabular text-xs font-semibold text-[#F58B1E]">
                      {milestone.period}
                    </span>
                    <span className="text-xs text-neutral-400 font-mono-tabular">
                      {milestone.yearsLabel}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-bold tracking-tight text-white">
                    {lang === 'bn' ? milestone.titleBn : milestone.titleEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Story + Metrics Panel */}
          <div className="lg:col-span-7 bg-[#111114]/90 backdrop-blur-md border border-white/15 rounded-xl p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
                <div>
                  <p className="font-mono-tabular text-sm font-semibold text-[#F58B1E] mb-1">
                    {activeMilestone.period} · {activeMilestone.yearsLabel}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {lang === 'bn'
                      ? activeMilestone.titleBn
                      : activeMilestone.titleEn}
                  </h3>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-mono-tabular text-3xl sm:text-4xl font-extrabold text-[#F58B1E]">
                    {activeMilestone.keyFigure}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {lang === 'bn'
                      ? activeMilestone.keyFigureLabelBn
                      : activeMilestone.keyFigureLabelEn}
                  </p>
                </div>
              </div>

              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed mb-8">
                {lang === 'bn'
                  ? activeMilestone.descriptionBn
                  : activeMilestone.descriptionEn}
              </p>

              <div className="mb-8">
                <p className="text-xs font-semibold text-neutral-400 mb-3">
                  {lang === 'bn'
                    ? 'এই পর্যায়ে যুক্ত মূল সক্ষমতাসমূহ'
                    : 'Core Capabilities Unlocked'}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white font-medium">
                  {activeMilestone.capabilities.map((cap, idx) => (
                    <React.Fragment key={cap}>
                      <span>{cap}</span>
                      {idx < activeMilestone.capabilities.length - 1 && (
                        <span className="text-neutral-600" aria-hidden="true">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            {/* 8-Year Cumulative Performance Ledger */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="font-mono-tabular text-xl sm:text-2xl font-bold text-white">
                  8 Years
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn' ? 'মার্কেট অভিজ্ঞতা' : 'Active Tenure'}
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xl sm:text-2xl font-bold text-white">
                  420+
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn' ? 'সফল প্রজেক্ট' : 'Campaigns Shipped'}
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xl sm:text-2xl font-bold text-[#F58B1E]">
                  4.2x
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn' ? 'গড় ই-কমার্স ROAS' : 'Avg. Client ROAS'}
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-xl sm:text-2xl font-bold text-white">
                  94%
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  {lang === 'bn' ? 'ক্লায়েন্ট রিটেনশন' : 'Client Retention'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
