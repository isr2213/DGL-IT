import React from 'react';
import { Language } from '../data/agencyData';

interface VideoShowcaseSectionProps {
  lang: Language;
}

const YOUTUBE_EMBED_SRC = 'https://www.youtube.com/embed/oW4dUJ6Lri0?rel=0';

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  lang,
}) => {
  return (
    <section
      id="featured-video"
      className="relative py-14 lg:py-20 bg-[#0A0A0C] text-white border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="max-w-2xl mx-auto sm:mx-0 mb-8 text-center sm:text-left">
          <p className="text-xs sm:text-sm font-semibold text-[#F58B1E] mb-2">
            {lang === 'bn' ? 'এজেন্সি শোরিল ও ভিডিও' : 'Agency Showreel'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {lang === 'bn'
              ? 'দেখুন কীভাবে আমরা ব্র্যান্ডের ডিজিটাল গ্রোথ ও OVC/TVC তৈরি করি'
              : 'Watch How We Build Brands & Commercial Campaigns'}
          </h2>
        </div>

        {/* Clean Responsive 16:9 Video Player */}
        <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/15 bg-black shadow-2xl">
          <iframe
            src={YOUTUBE_EMBED_SRC}
            title="Digital Grower Ltd Featured Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
};
