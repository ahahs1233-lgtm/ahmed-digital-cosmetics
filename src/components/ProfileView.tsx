import React, { useState } from 'react';
import { Heart, MapPin, Package, User } from 'lucide-react';
import { formatIQD, PRODUCTS } from '../data/catalog';
import type { Order, Product } from '../types/shop';
import { ProductCard } from './ProductCard';

interface ProfileViewProps {
  loyaltyPoints: number;
  orders: Order[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (id: string) => void;
  onBrowseShop: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  loyaltyPoints,
  orders,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onBrowseShop,
}) => {
  const [subTab, setSubTab] = useState<'orders' | 'favorites'>('orders');
  const favProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <section className="px-3.5 py-4 space-y-5">
      {/* User header */}
      <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-4 shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#0F5257] text-[#4FD1D9] flex items-center justify-center shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-[#0F5257]">حسابي</h1>
            <p className="text-[11px] text-[#4E7478] flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#33B6BE]" />
              <span>بغداد، العراق</span>
            </p>
          </div>
        </div>

        <div className="px-3.5 py-1.5 rounded-full bg-[#F5B324] text-[#0F5257] text-xs font-extrabold tabular-nums">
          ★ {loyaltyPoints.toLocaleString('en-US')}
        </div>
      </div>

      {/* Sub-tabs: Order History / Favorites */}
      <div className="grid grid-cols-2 gap-2 bg-white p-1.5 rounded-full border border-[#0F5257]/10">
        <button
          type="button"
          onClick={() => setSubTab('orders')}
          className={`h-9 rounded-full text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5 ${
            subTab === 'orders'
              ? 'bg-[#4FD1D9] text-[#0F5257]'
              : 'text-[#4E7478]'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>سجل الطلبات ({orders.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('favorites')}
          className={`h-9 rounded-full text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5 ${
            subTab === 'favorites'
              ? 'bg-[#4FD1D9] text-[#0F5257]'
              : 'text-[#4E7478]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>المفضلة ({favProducts.length})</span>
        </button>
      </div>

      {subTab === 'orders' ? (
        <div className="space-y-3">
          {orders.length === 0 ? (
            <div className="rounded-3xl bg-white p-6 text-center space-y-3 border border-[#0F5257]/10">
              <p className="text-xs font-bold text-[#0F5257]">لا توجد طلبات سابقة</p>
              <button
                type="button"
                onClick={onBrowseShop}
                className="px-5 py-2 rounded-full bg-[#4FD1D9] text-[#0F5257] text-xs font-extrabold"
              >
                ابدأ التسوق
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl bg-white border border-[#0F5257]/10 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-[#0F5257]/8 pb-2">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Package className="w-4 h-4 text-[#33B6BE]" />
                    <span className="font-extrabold text-[#0F5257] tabular-nums">
                      #{order.id}
                    </span>
                    <span className="text-[11px] text-[#7D9B9E] tabular-nums">
                      · {order.date}
                    </span>
                  </div>
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#E6F8F9] text-[#0F5257]">
                    {order.status}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-[#4E7478]">
                  {order.items.map((item, idx) => (
                    <div
                      key={`${order.id}-${item.productId}-${idx}`}
                      className="flex justify-between gap-2"
                    >
                      <span className="truncate">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-bold text-[#0F5257] tabular-nums shrink-0">
                        {formatIQD(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#0F5257]/8 text-xs">
                  <span className="text-[#4E7478]">
                    {order.city} · +★{order.pointsEarned}
                  </span>
                  <span className="font-extrabold text-[#0F5257] tabular-nums">
                    {formatIQD(order.total)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      ) : favProducts.length === 0 ? (
        <div className="rounded-3xl bg-white p-6 text-center space-y-3 border border-[#0F5257]/10">
          <p className="text-xs font-bold text-[#0F5257]">لا توجد منتجات محفوظة في المفضلة</p>
          <button
            type="button"
            onClick={onBrowseShop}
            className="px-5 py-2 rounded-full bg-[#4FD1D9] text-[#0F5257] text-xs font-extrabold"
          >
            استكشف المتجر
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
    </section>
  );
};
