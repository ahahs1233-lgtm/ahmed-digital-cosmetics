import React, { useState } from 'react';
import { Check, Heart, ShoppingBag } from 'lucide-react';
import { formatIQD } from '../data/catalog';
import type { Product } from '../types/shop';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onSelect: (productId: string) => void;
  compactWidth?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelect,
  compactWidth = false,
}) => {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  const handleFavClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(product.id);
  };

  return (
    <article
      onClick={() => onSelect(product.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(product.id);
        }
      }}
      className={`group cursor-pointer rounded-2xl bg-white border border-[#0F5257]/10 shadow-[0_4px_14px_rgba(15,82,87,0.05)] hover:shadow-[0_10px_24px_rgba(15,82,87,0.11)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4FD1D9] ${
        compactWidth ? 'w-[162px] shrink-0' : 'w-full'
      }`}
    >
      {/* Square photo container on crisp white */}
      <div className="relative aspect-square w-full bg-white p-2 border-b border-[#0F5257]/6">
        <ProductVisual product={product} variant="card" className="rounded-xl" />

        {/* Discount badge */}
        {product.discountPercent ? (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-[#D63384] text-white text-[10.5px] font-extrabold tabular-nums shadow-xs">
            -{product.discountPercent}%
          </span>
        ) : null}

        {/* Favorite heart button */}
        <button
          type="button"
          onClick={handleFavClick}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          className={`absolute top-2 left-2 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4FD1D9] ${
            isFavorite
              ? 'bg-[#FCE8F1] text-[#D63384] shadow-xs'
              : 'bg-[#F2FBFC] text-[#4E7478] hover:text-[#D63384]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isFavorite ? '#D63384' : 'none'}
            strokeWidth={2.2}
          />
        </button>
      </div>

      {/* Product info */}
      <div className="p-2.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          <p className="text-[11px] font-extrabold text-[#33B6BE] truncate">
            {product.brand}
          </p>
          <h3 className="text-[12.5px] font-bold text-[#0F5257] leading-snug line-clamp-2 mt-0.5 min-h-[2.2rem]">
            {product.name}
          </h3>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-end justify-between gap-1 pt-0.5">
          <div className="min-w-0">
            <p className="text-[13px] font-extrabold text-[#0F5257] tabular-nums whitespace-nowrap">
              {formatIQD(product.price)}
            </p>
            {product.oldPrice ? (
              <p className="text-[10.5px] text-[#7D9B9E] line-through tabular-nums whitespace-nowrap">
                {formatIQD(product.oldPrice)}
              </p>
            ) : (
              <span className="block text-[10.5px] text-transparent select-none" aria-hidden="true">
                0
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`أضف ${product.name} للسلة`}
            className={`shrink-0 h-8 px-2.5 rounded-xl flex items-center justify-center gap-1 text-[11px] font-extrabold transition-all duration-200 active:scale-95 ${
              justAdded
                ? 'bg-[#0F5257] text-white'
                : 'bg-[#4FD1D9] hover:bg-[#33B6BE] text-[#0F5257]'
            }`}
          >
            {justAdded ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>أضف</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
