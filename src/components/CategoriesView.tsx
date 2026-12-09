import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { BRANDS, BRAND_FILTER_CHIPS, PRODUCTS } from '../data/catalog';
import type { CategoryId, Product } from '../types/shop';
import { BrandSquareTile } from './BrandMark';
import { ProductCard } from './ProductCard';

interface CategoriesViewProps {
  mode: 'brands' | 'catalog';
  initialCategory?: CategoryId;
  initialBrandId?: string;
  initialTag?: string;
  initialGender?: 'women' | 'unisex' | 'men';
  catalogTitle?: string;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (id: string) => void;
  onSelectBrand: (brandId: string, brandName: string) => void;
  onBackToBrands: () => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  mode,
  initialCategory,
  initialBrandId,
  initialTag,
  initialGender,
  catalogTitle,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onSelectBrand,
  onBackToBrands,
}) => {
  const [brandQuery, setBrandQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<CategoryId | 'all'>(
    initialCategory ?? 'all'
  );
  const [selectedBrandId, setSelectedBrandId] = useState<string | 'all'>(
    initialBrandId ?? 'all'
  );

  const filteredBrands = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    return BRANDS.filter((b) => {
      const catMatch =
        activeFilter === 'all' || b.categories.includes(activeFilter);
      const qMatch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.enName.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [activeFilter, brandQuery]);

  const filteredProducts = useMemo(() => {
    const q = brandQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (activeFilter !== 'all' && p.category !== activeFilter) return false;
      if (selectedBrandId !== 'all' && p.brandId !== selectedBrandId) return false;
      if (initialTag && !p.tags.includes(initialTag)) return false;
      if (initialGender && p.gender !== initialGender) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeFilter, selectedBrandId, initialTag, initialGender, brandQuery]);

  // Brands Screen ("الماركات" / "القائمة")
  if (mode === 'brands') {
    return (
      <section className="px-3.5 py-4 space-y-5">
        <div className="space-y-1">
          <h1 className="text-lg font-extrabold text-[#0F5257]">
            الماركات والأقسام
          </h1>
          <p className="text-xs text-[#4E7478]">
            ابحث عن ماركتك المفضلة أو تصفح حسب الفئة
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#4E7478] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={brandQuery}
            onChange={(e) => setBrandQuery(e.target.value)}
            placeholder="ابحث عن ماركة أو منتج..."
            aria-label="ابحث في الماركات"
            className="w-full h-11 pr-10 pl-10 rounded-full bg-white border border-[#0F5257]/12 shadow-xs text-xs sm:text-sm text-[#0F5257] placeholder:text-[#7D9B9E] focus:outline-none focus:border-[#4FD1D9]"
          />
          {brandQuery && (
            <button
              type="button"
              onClick={() => setBrandQuery('')}
              aria-label="مسح"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#F2FBFC] text-[#0F5257] flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Turquoise Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {BRAND_FILTER_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setActiveFilter(chip.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-extrabold transition-colors whitespace-nowrap ${
                activeFilter === chip.id
                  ? 'bg-[#4FD1D9] text-[#0F5257] shadow-xs'
                  : 'bg-white text-[#4E7478] border border-[#0F5257]/10 hover:border-[#4FD1D9]'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Grid of Brands */}
        <div className="grid grid-cols-3 gap-3 bg-white rounded-3xl p-4 border border-[#0F5257]/8 shadow-xs">
          {filteredBrands.map((brand) => (
            <div key={brand.id} className="flex justify-center">
              <BrandSquareTile
                brand={brand}
                onClick={() => onSelectBrand(brand.id, brand.name)}
              />
            </div>
          ))}
        </div>

        {/* Products matching filter */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#0F5257]">
              المنتجات المتوفرة ({filteredProducts.length})
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Catalog View
  return (
    <section className="px-3.5 py-4 space-y-4">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBackToBrands}
          aria-label="رجوع"
          className="w-10 h-10 rounded-full bg-white border border-[#0F5257]/10 text-[#0F5257] flex items-center justify-center shrink-0"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-extrabold text-[#0F5257]">
            {catalogTitle || 'المنتجات'}
          </h1>
          <p className="text-xs text-[#4E7478] tabular-nums">
            {filteredProducts.length} منتج
          </p>
        </div>
      </div>

      {/* Turquoise filter chips */}
      {!initialTag && !initialGender && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {BRAND_FILTER_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => {
                setActiveFilter(chip.id);
                setSelectedBrandId('all');
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-colors whitespace-nowrap ${
                activeFilter === chip.id
                  ? 'bg-[#4FD1D9] text-[#0F5257]'
                  : 'bg-white text-[#4E7478] border border-[#0F5257]/10'
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center space-y-3 border border-[#0F5257]/10">
          <p className="text-sm font-bold text-[#0F5257]">
            لا توجد منتجات في هذا التصنيف حالياً
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setSelectedBrandId('all');
            }}
            className="px-4 py-2 rounded-full bg-[#4FD1D9] text-[#0F5257] text-xs font-extrabold"
          >
            عرض كل المنتجات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={favorites.includes(product.id)}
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
