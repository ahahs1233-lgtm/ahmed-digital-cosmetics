import React from 'react';
import { Home, LayoutGrid, MessageCircle, User, Wallet } from 'lucide-react';
import type { NavTab } from '../types/shop';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenSupportChat: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenSupportChat,
}) => {
  return (
    <nav
      aria-label="شريط التنقل السفلي"
      className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
    >
      <div className="w-full max-w-[480px] bg-white rounded-t-[28px] border-t border-[#0F5257]/10 shadow-[0_-8px_28px_rgba(15,82,87,0.10)] pointer-events-auto">
        <div className="grid grid-cols-5 items-center h-[68px] px-1">
          {/* الرئيسية */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              activeTab === 'home' ? 'text-[#4FD1D9]' : 'text-[#6A8C90]'
            }`}
          >
            <Home className="w-[21px] h-[21px]" strokeWidth={activeTab === 'home' ? 2.5 : 1.9} />
            <span className={`text-[10.5px] mt-1 ${activeTab === 'home' ? 'font-extrabold' : 'font-semibold'}`}>
              الرئيسية
            </span>
          </button>

          {/* القائمة / الماركات */}
          <button
            type="button"
            onClick={() => onSelectTab('brands')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              activeTab === 'brands' ? 'text-[#4FD1D9]' : 'text-[#6A8C90]'
            }`}
          >
            <LayoutGrid className="w-[21px] h-[21px]" strokeWidth={activeTab === 'brands' ? 2.5 : 1.9} />
            <span className={`text-[10.5px] mt-1 ${activeTab === 'brands' ? 'font-extrabold' : 'font-semibold'}`}>
              القائمة
            </span>
          </button>

          {/* Floating Center Turquoise Chat Button */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onOpenSupportChat}
              aria-label="تواصل معنا عبر الدعم الفوري"
              className="-mt-6 w-14 h-14 rounded-full bg-[#4FD1D9] hover:bg-[#33B6BE] text-white shadow-[0_8px_20px_rgba(79,209,217,0.45)] border-4 border-white flex items-center justify-center active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257]"
            >
              <MessageCircle className="w-6 h-6 fill-white/15" />
            </button>
          </div>

          {/* المحفظة / نقاط */}
          <button
            type="button"
            onClick={() => onSelectTab('wallet')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              activeTab === 'wallet' ? 'text-[#4FD1D9]' : 'text-[#6A8C90]'
            }`}
          >
            <Wallet className="w-[21px] h-[21px]" strokeWidth={activeTab === 'wallet' ? 2.5 : 1.9} />
            <span className={`text-[10.5px] mt-1 ${activeTab === 'wallet' ? 'font-extrabold' : 'font-semibold'}`}>
              المحفظة
            </span>
          </button>

          {/* حسابي */}
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            className={`flex flex-col items-center justify-center min-h-[44px] transition-colors ${
              activeTab === 'profile' ? 'text-[#4FD1D9]' : 'text-[#6A8C90]'
            }`}
          >
            <User className="w-[21px] h-[21px]" strokeWidth={activeTab === 'profile' ? 2.5 : 1.9} />
            <span className={`text-[10.5px] mt-1 ${activeTab === 'profile' ? 'font-extrabold' : 'font-semibold'}`}>
              حسابي
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};
