import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { formatIQD, PRODUCTS } from '../data/catalog';
import type { Product } from '../types/shop';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface ProductDetailViewProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product, sizeLabel: string, quantity: number) => void;
  onBack: () => void;
  onSelectProduct: (id: string) => void;
  favorites: string[];
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onBack,
  onSelectProduct,
  favorites,
}) => {
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [galleryTab, setGalleryTab] = useState<0 | 1 | 2>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedSize = product.sizes[selectedSizeIdx] ?? product.sizes[0];
  const unitPrice = product.price + (selectedSize?.priceDelta ?? 0);
  const unitOldPrice = product.oldPrice
    ? product.oldPrice + (selectedSize?.priceDelta ?? 0)
    : undefined;

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAdd = () => {
    onAddToCart(product, selectedSize.label, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1100);
  };

  return (
    <section className="px-3.5 py-4 space-y-5">
      {/* Top actions */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-[#0F5257]/10 text-xs font-extrabold text-[#0F5257]"
        >
          <ArrowRight className="w-4 h-4" />
          <span>رجوع</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
          className="w-10 h-10 rounded-full bg-white border border-[#0F5257]/10 flex items-center justify-center"
        >
          <Heart
            className="w-5 h-5 text-[#D63384]"
            fill={isFavorite ? '#D63384' : 'none'}
          />
        </button>
      </div>

      {/* Gallery */}
      <div className="space-y-2.5">
        <div className="relative aspect-square w-full rounded-3xl bg-white border border-[#0F5257]/10 shadow-[0_6px_22px_rgba(15,82,87,0.06)] overflow-hidden p-3">
          {galleryTab === 0 && (
            <ProductVisual product={product} variant="detail" className="rounded-2xl" />
          )}
          {galleryTab === 1 && (
            <ProductVisual product={product} variant="closeup" className="rounded-2xl" />
          )}
          {galleryTab === 2 && (
            <div
              className="w-full h-full rounded-2xl flex flex-col items-center justify-center p-5 text-center space-y-3"
              style={{ backgroundColor: product.secondaryHex }}
            >
              <span className="text-xs font-extrabold text-[#0F5257]">
                المكونات والنوتات
              </span>
              <h3 className="text-lg font-extrabold text-[#0F5257]">
                {product.brand}
              </h3>
              <div className="w-full max-w-[240px] space-y-2">
                {product.notes.map((note, idx) => (
                  <div
                    key={note}
                    className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#0F5257] shadow-xs flex items-center justify-between"
                  >
                    <span>{note}</span>
                    <span className="text-[#33B6BE] tabular-nums">0{idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {product.discountPercent ? (
            <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#D63384] text-white text-xs font-extrabold tabular-nums">
              خصم {product.discountPercent}%
            </span>
          ) : null}
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 0 as const, label: 'المنتج' },
            { id: 1 as const, label: 'تفاصيل' },
            { id: 2 as const, label: 'المكونات' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGalleryTab(tab.id)}
              className={`h-14 rounded-2xl border px-2 flex items-center justify-center gap-2 transition-all ${
                galleryTab === tab.id
                  ? 'bg-white border-[#4FD1D9] ring-2 ring-[#4FD1D9]/30'
                  : 'bg-white/70 border-[#0F5257]/10 opacity-80'
              }`}
            >
              {tab.id < 2 ? (
                <>
                  <div className="w-9 h-9 rounded-lg overflow-hidden bg-white shrink-0">
                    <ProductVisual
                      product={product}
                      variant={tab.id === 1 ? 'closeup' : 'thumb'}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-[#0F5257]">
                    {tab.label}
                  </span>
                </>
              ) : (
                <span className="text-[11px] font-bold text-[#0F5257]">
                  {tab.label}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Product Info Card */}
      <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-4 space-y-4 shadow-xs">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#33B6BE]">
              {product.brand}
            </span>
            <div className="flex items-center gap-1 text-xs font-bold text-[#0F5257] tabular-nums">
              <Star className="w-4 h-4 text-[#F5B324] fill-[#F5B324]" />
              <span>{product.rating}</span>
              <span className="text-[#4E7478] font-normal">({product.reviewCount})</span>
            </div>
          </div>
          <h1 className="text-lg font-extrabold text-[#0F5257] leading-snug">
            {product.name}
          </h1>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2.5 pb-3 border-b border-[#0F5257]/10">
          <span className="text-xl font-extrabold text-[#0F5257] tabular-nums">
            {formatIQD(unitPrice)}
          </span>
          {unitOldPrice ? (
            <span className="text-xs text-[#7D9B9E] line-through tabular-nums">
              {formatIQD(unitOldPrice)}
            </span>
          ) : null}
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <h2 className="text-xs font-extrabold text-[#0F5257]">الوصف</h2>
          <p className="text-xs text-[#4E7478] leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Size options */}
        <div className="space-y-2">
          <span className="block text-xs font-extrabold text-[#0F5257]">
            الحجم / الخيار
          </span>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((sz, idx) => (
              <button
                key={sz.label}
                type="button"
                onClick={() => setSelectedSizeIdx(idx)}
                className={`px-3.5 py-2 rounded-full text-xs font-extrabold border transition-colors ${
                  selectedSizeIdx === idx
                    ? 'bg-[#0F5257] text-white border-[#0F5257]'
                    : 'bg-[#F2FBFC] text-[#0F5257] border-[#0F5257]/12'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity + Add to cart */}
        <div className="flex items-center gap-2.5 pt-1">
          <div className="flex items-center rounded-full bg-[#F2FBFC] border border-[#0F5257]/12 h-12 px-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="إنقاص"
              className="w-9 h-9 flex items-center justify-center text-[#0F5257]"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-7 text-center text-sm font-extrabold text-[#0F5257] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="زيادة"
              className="w-9 h-9 flex items-center justify-center text-[#0F5257]"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 h-12 rounded-full text-xs sm:text-sm font-extrabold shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2 ${
              addedFeedback
                ? 'bg-[#0F5257] text-white'
                : 'bg-[#4FD1D9] hover:bg-[#33B6BE] text-[#0F5257]'
            }`}
          >
            {addedFeedback ? (
              <>
                <Check className="w-4 h-4" />
                <span>تمت الإضافة للسلة</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>إضافة للسلة · {formatIQD(unitPrice * quantity)}</span>
              </>
            )}
          </button>
        </div>

        {/* Assurances */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#0F5257]/10 text-[11px] text-[#4E7478]">
          <div className="flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#33B6BE] shrink-0" />
            <span>توصيل مجاني لمنتجين أو أكثر</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#33B6BE] shrink-0" />
            <span>أصلي ومضمون 100%</span>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="space-y-2.5">
          <h2 className="text-sm font-extrabold text-[#0F5257]">منتجات مشابهة</h2>
          <div className="grid grid-cols-2 gap-3">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isFavorite={favorites.includes(p.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={(prod) => onAddToCart(prod, prod.sizes[0].label, 1)}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
