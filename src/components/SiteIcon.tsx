import React, { useState } from 'react';
import {
  BookOpen,
  Building2,
  Car,
  Globe,
  GraduationCap,
  Plane,
  Smartphone,
  Stethoscope,
  Wrench,
} from 'lucide-react';

interface SiteIconProps {
  domain: string;
  size?: 'sm' | 'md';
}

function getFallbackIcon(domain: string, className: string) {
  const lower = domain.toLowerCase();
  if (lower.includes('fixhub')) return <Wrench className={className} />;
  if (lower.includes('drfaisalamin')) return <Stethoscope className={className} />;
  if (lower.includes('futureway')) return <Plane className={className} />;
  if (lower.includes('golpokar')) return <BookOpen className={className} />;
  if (lower.includes('autostudio')) return <Car className={className} />;
  if (lower.includes('rmti')) return <GraduationCap className={className} />;
  if (lower.includes('alphagadget')) return <Smartphone className={className} />;
  if (lower.includes('maxaidhospital')) return <Building2 className={className} />;
  return <Globe className={className} />;
}

export const SiteIcon: React.FC<SiteIconProps> = ({ domain, size = 'md' }) => {
  const [failed, setFailed] = useState(false);

  const boxClass = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-lg';
  const imgClass = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';
  const iconClass = size === 'sm' ? 'w-4 h-4 text-[#F58B1E]' : 'w-5 h-5 text-[#F58B1E]';

  return (
    <span
      className={`${boxClass} inline-flex items-center justify-center bg-white/10 border border-white/15 shrink-0 overflow-hidden`}
    >
      {!failed ? (
        <img
          src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`}
          alt={`${domain} site icon`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth <= 1) {
              setFailed(true);
            }
          }}
          className={`${imgClass} object-contain rounded-sm`}
        />
      ) : (
        getFallbackIcon(domain, iconClass)
      )}
    </span>
  );
};
