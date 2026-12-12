import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/agencyData';

interface DglLogoProps {
  variant?: 'header' | 'footer';
}

export const DglLogo: React.FC<DglLogoProps> = ({ variant = 'header' }) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const isHeader = variant === 'header';

  return (
    <div
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${
        isHeader ? 'gap-1.5 sm:gap-3' : 'gap-3'
      }`}
    >
      {/* Official Transparent DGL IT PNG rendered directly without any rectangular box, with clean contour stroke following the letterforms */}
      {!logoFailed ? (
        <img
          src={COMPANY_INFO.officialLogoPath}
          alt="DGL IT Official Logo"
          referrerPolicy="no-referrer"
          onError={() => setLogoFailed(true)}
          className={`${
            isHeader
              ? 'h-7 sm:h-9 w-auto object-contain shrink-0'
              : 'h-10 sm:h-11 w-auto object-contain shrink-0'
          } [filter:drop-shadow(0.75px_0_0_rgba(255,255,255,0.85))_drop-shadow(-0.75px_0_0_rgba(255,255,255,0.85))_drop-shadow(0_0.75px_0_rgba(255,255,255,0.85))_drop-shadow(0_-0.75px_0_rgba(255,255,255,0.85))]`}
        />
      ) : (
        <span className="font-extrabold text-base tracking-tight text-[#F58B1E]">
          DGL IT
        </span>
      )}

      <span
        className={`font-extrabold tracking-tight text-white ${
          isHeader
            ? 'hidden min-[440px]:inline text-sm sm:text-lg'
            : 'text-lg sm:text-xl'
        }`}
      >
        Digital <span className="text-[#F58B1E]">Grower Ltd</span>
      </span>
    </div>
  );
};
