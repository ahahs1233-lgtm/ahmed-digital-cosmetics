import React from 'react';
import type { BrandInfo } from '../types/shop';

export const TealLogoCircle: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const boxClass = size === 'lg' ? 'w-24 h-24' : 'w-10 h-10';
  const svgClass = size === 'lg' ? 'w-12 h-12' : 'w-5 h-5';
  return (
    <div
      className={`${boxClass} rounded-full bg-[#0F5257] flex items-center justify-center shadow-[0_6px_18px_rgba(15,82,87,0.22)] shrink-0`}
    >
      <svg viewBox="0 0 40 40" className={svgClass} aria-hidden="true">
        {/* Original geometric botanical diamond + crescent mark */}
        <path
          d="M20 5C23 12 28 17 35 20C28 23 23 28 20 35C17 28 12 23 5 20C12 17 17 12 20 5Z"
          fill="none"
          stroke="#4FD1D9"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="20" r="3.6" fill="#FFFFFF" />
      </svg>
    </div>
  );
};

export const BrandSquareTile: React.FC<{
  brand: BrandInfo;
  isActive?: boolean;
  onClick: () => void;
}> = ({ brand, isActive = false, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group flex flex-col items-center gap-1.5 shrink-0 w-[78px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4FD1D9] rounded-2xl p-0.5"
  >
    <div
      className={`w-[72px] h-[72px] rounded-2xl flex flex-col items-center justify-center transition-all duration-200 shadow-[0_4px_14px_rgba(15,82,87,0.06)] border ${
        isActive
          ? 'ring-2 ring-[#4FD1D9] border-[#0F5257] scale-105'
          : 'border-[#0F5257]/10 group-hover:border-[#4FD1D9] group-hover:-translate-y-0.5'
      }`}
      style={{ backgroundColor: brand.bgHex, color: brand.textHex }}
    >
      <span className="text-base font-extrabold tracking-wider leading-none">
        {brand.initials}
      </span>
      <span className="text-[7.5px] font-bold tracking-[0.14em] opacity-80 mt-1">
        {brand.enName}
      </span>
    </div>
    <span
      className={`text-[11.5px] font-bold text-center whitespace-nowrap truncate max-w-[74px] transition-colors ${
        isActive ? 'text-[#0F5257]' : 'text-[#0F5257]/85 group-hover:text-[#D63384]'
      }`}
    >
      {brand.name}
    </span>
  </button>
);
