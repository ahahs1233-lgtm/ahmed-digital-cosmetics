import React from 'react';
import { Award, Gift, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types/shop';
import { ProductCard } from './ProductCard';

interface WalletViewProps {
  points: number;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (id: string) => void;
  onBrowseShop: () => void;
}

export const WalletView: React.FC<WalletViewProps> = ({
  points,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onBrowseShop,
}) => {
  const favProducts = PRODUCTS.filter((p) => favorites.includes(p.id));
  const nextGoal = 500;
  const progress = Math.min(100, Math.round((points / nextGoal) * 100));

  return (
    <section className="px-3.5 py-4 space-y-5">
      <div>
        <h1 className="text-lg font-extrabold text-[#0F5257]">المحفظة ونقاط الولاء</h1>
        <p className="text-xs text-[#4E7478]">
          اجمعي النقاط مع كل طلب واستبدليها بقسائم خصم
        </p>
      </div>

      {/* Gold Points Card */}
      <div className="rounded-3xl bg-gradient-to-l from-[#0F5257] to-[#1A737A] text-white p-5 shadow-[0_8px_24px_rgba(15,82,87,0.18)] space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-white/80">رصيد النقاط الحالي</span>
            <p className="text-2xl font-extrabold flex items-center gap-2 tabular-nums">
              <span className="text-[#F5B324]">★</span>
              <span>{points.toLocaleString('en-US')} نقطة</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#F5B324] text-[#0F5257] flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#F5B324] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-white/85 tabular-nums">
            <span>الهدف الأول: 500 نقطة (خصم 5,000 د.ع)</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Reward Tiers */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl bg-white border border-[#0F5257]/10 p-3.5 space-y-1">
          <Gift className="w-5 h-5 text-[#F5B324]" />
          <p className="text-xs font-extrabold text-[#0F5257]">500 نقطة</p>
          <p className="text-[11px] text-[#4E7478]">قسيمة خصم 5,000 د.ع</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#0F5257]/10 p-3.5 space-y-1">
          <Gift className="w-5 h-5 text-[#D63384]" />
          <p className="text-xs font-extrabold text-[#0F5257]">1,000 نقطة</p>
          <p className="text-[11px] text-[#4E7478]">قسيمة خصم 12,000 د.ع</p>
        </div>
      </div>

      {/* Saved Favorites */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-[#0F5257] flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-[#D63384] fill-[#D63384]" />
            <span>المفضلة المحفوظة ({favProducts.length})</span>
          </h2>
        </div>

        {favProducts.length === 0 ? (
          <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-6 text-center space-y-3">
            <p className="text-xs font-bold text-[#0F5257]">
              لا توجد منتجات في المفضلة بعد
            </p>
            <button
              type="button"
              onClick={onBrowseShop}
              className="px-5 py-2 rounded-full bg-[#4FD1D9] text-[#0F5257] text-xs font-extrabold"
            >
              تصفح المنتجات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {favProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isFavorite
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
