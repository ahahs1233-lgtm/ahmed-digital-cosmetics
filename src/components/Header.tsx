import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { TealLogoCircle } from './BrandMark';

interface HeaderProps {
  cartCount: number;
  points: number;
  onOpenCart: () => void;
  onOpenWallet: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  points,
  onOpenCart,
  onOpenWallet,
  onGoHome,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#0F5257]/10">
      <div className="h-[60px] px-3.5 flex items-center justify-between gap-2">
        {/* Right side in RTL: Round deep-teal logo + Shop Name & Subtitle */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4FD1D9] rounded-xl py-0.5 shrink-0"
          aria-label="الرئيسية - كوزمتك خالد"
        >
          <TealLogoCircle size="sm" />
          <div className="leading-tight">
            <span className="block text-[15px] font-extrabold text-[#0F5257] whitespace-nowrap">
              كوزمتك خالد
            </span>
            <span className="block text-[11px] font-semibold text-[#4E7478] whitespace-nowrap">
              للعطور والكوزماتك
            </span>
          </div>
        </button>

        {/* Left side in RTL: Gold Points Pill "★ 0" + Cart Icon */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenWallet}
            aria-label={`رصيد النقاط: ${points}`}
            className="h-9 px-3 rounded-full bg-[#F5B324] text-[#0F5257] text-xs font-extrabold flex items-center gap-1 shadow-[0_3px_10px_rgba(245,179,36,0.28)] active:scale-95 transition-transform tabular-nums whitespace-nowrap"
          >
            <span aria-hidden="true">★</span>
            <span>{points.toLocaleString('en-US')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`سلة التسوق (${cartCount})`}
            className="relative w-10 h-10 rounded-full bg-[#F2FBFC] hover:bg-[#4FD1D9]/20 text-[#0F5257] border border-[#0F5257]/10 flex items-center justify-center transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -left-1 min-w-[19px] h-[19px] px-1 rounded-full bg-[#D63384] text-white text-[10.5px] font-extrabold flex items-center justify-center tabular-nums shadow-xs">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
