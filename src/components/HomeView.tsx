import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Sparkles, X } from 'lucide-react';
import { ASSETS, BRANDS, HERO_POSTERS, PRODUCTS } from '../data/catalog';
import type { CategoryId, Product } from '../types/shop';
import { BrandSquareTile } from './BrandMark';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (id: string) => void;
  onOpenCatalog: (opts: {
    title: string;
    category?: CategoryId;
    brandId?: string;
    tag?: string;
    gender?: 'women' | 'unisex' | 'men';
  }) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onOpenCatalog,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-sliding 5-banner carousel
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_POSTERS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const trimmed = searchQuery.trim().toLowerCase();
  const searchResults = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed) ||
          p.tags.some((t) => t.toLowerCase().includes(trimmed))
      )
    : [];

  const pinkChips = [
    { label: 'ايشادو ومسكارا', tag: 'ايشادو ومسكارا' },
    { label: 'مزيل مكياج وتونر', tag: 'مزيل مكياج وتونر' },
    { label: 'حمرة وتحديد', tag: 'حمرة وتحديد' },
  ];

  const perfumeCards: {
    label: 'WOMEN' | 'UNISEX' | 'MEN';
    arLabel: string;
    gender: 'women' | 'unisex' | 'men';
    imageUrl: string;
    scrim: string;
  }[] = [
    {
      label: 'WOMEN',
      arLabel: 'نسائي',
      gender: 'women',
      imageUrl: ASSETS.perfumeWomen,
      scrim: 'from-[#8E1953]/85 via-[#8E1953]/25 to-transparent',
    },
    {
      label: 'UNISEX',
      arLabel: 'للجنسين',
      gender: 'unisex',
      imageUrl: ASSETS.perfumeUnisex,
      scrim: 'from-[#0F5257]/85 via-[#0F5257]/25 to-transparent',
    },
    {
      label: 'MEN',
      arLabel: 'رجالي',
      gender: 'men',
      imageUrl: ASSETS.mensCologne,
      scrim: 'from-[#0A2E33]/88 via-[#0A2E33]/25 to-transparent',
    },
  ];

  const pastelCategories = [
    {
      title: 'أدوات الرموش',
      subtitle: 'ماسكارا وسيروم تطويل',
      bg: '#FCE8F1',
      accent: '#D63384',
      tag: 'أدوات الرموش',
    },
    {
      title: 'أدوات المكياج',
      subtitle: 'باليت وكريم أساس',
      bg: '#E3F8F9',
      accent: '#0F5257',
      tag: 'أدوات المكياج',
    },
    {
      title: 'أدوات العناية بالبشرة',
      subtitle: 'سيرومات وكريمات',
      bg: '#FFF1E2',
      accent: '#C46A1B',
      tag: 'أدوات العناية بالبشرة',
    },
  ];

  const koreanBrands = [
    { name: 'كوزركس', en: 'COSRX', brandId: 'cosrx_k', bg: '#E6F9F3', text: '#0E6B5E' },
    { name: 'أورورا', en: 'AURORA', brandId: 'aurora', bg: '#E3F7FA', text: '#0F5257' },
    { name: 'جوسون', en: 'JOSEON', brandId: 'boj_k', bg: '#FFF2E3', text: '#8B5A2B' },
  ];

  const makeupTiles = [
    {
      title: 'قلم حمرة',
      sub: 'ثبات مخملي ناعم',
      imageUrl: ASSETS.makeupLipstick,
      tag: 'قلم حمرة',
    },
    {
      title: 'كلوسات',
      sub: 'لمعان زجاجي مرطب',
      imageUrl: ASSETS.makeupLips,
      tag: 'كلوسات',
    },
    {
      title: 'حمرة سائلة',
      sub: 'ألوان مركزة ثابتة',
      imageUrl: ASSETS.bannerLuxury,
      tag: 'حمرة سائلة',
    },
  ];

  const dailyCareTiles = [
    {
      title: 'شامبو ومكيف',
      gradient: 'from-[#4FD1D9] to-[#0F5257]',
      tag: 'شامبو ومكيف',
    },
    {
      title: 'سيرومات واقنعة شعر',
      gradient: 'from-[#F5B324] to-[#C87D0A]',
      tag: 'سيرومات واقنعة شعر',
    },
    {
      title: 'مرطبات ولوشنات',
      gradient: 'from-[#E85D9A] to-[#B81D6B]',
      tag: 'مرطبات ولوشنات',
    },
    {
      title: 'مناطق حساسة',
      gradient: 'from-[#56C2C9] to-[#1D7F86]',
      tag: 'مناطق حساسة',
    },
    {
      title: 'سبلاش',
      gradient: 'from-[#D63384] to-[#7D1A4D]',
      tag: 'سبلاش',
    },
    {
      title: 'واقي شمس',
      gradient: 'from-[#FF856D] to-[#D94336]',
      tag: 'واقي شمس',
    },
  ];

  const bottomPills = [
    { label: 'روج مطفي', tag: 'روج مطفي' },
    { label: 'كلوس ومخمر شفاه', tag: 'كلوس ومخمر شفاه' },
    { label: 'اثنين في واحد', tag: 'اثنين في واحد' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="px-3.5 pt-3.5 pb-8 space-y-5"
    >
      {/* 1. Rounded Search Bar with Magnifier Icon */}
      <div className="relative">
        <Search
          className="w-4 h-4 text-[#4E7478] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن عطر، مكياج، أو ماركة..."
          aria-label="ابحث في متجر كوزمتك خالد"
          className="w-full h-11 pr-10 pl-10 rounded-full bg-white border border-[#0F5257]/12 shadow-[0_3px_12px_rgba(15,82,87,0.05)] text-xs sm:text-sm text-[#0F5257] placeholder:text-[#7D9B9E] focus:outline-none focus:border-[#4FD1D9]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="مسح البحث"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#F2FBFC] text-[#0F5257] flex items-center justify-center"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Live Search Results Mode */}
      {trimmed.length > 0 ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#0F5257]">
              نتائج البحث ({searchResults.length})
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold text-[#D63384]"
            >
              عرض الرئيسية
            </button>
          </div>
          {searchResults.length === 0 ? (
            <div className="rounded-3xl bg-white p-6 text-center space-y-2 border border-[#0F5257]/10">
              <p className="text-sm font-bold text-[#0F5257]">
                لا توجد منتجات مطابقة لـ &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-xs text-[#4E7478]">
                جرّب البحث بـ: جيفار، كوزركس، عطر، حمرة، واقي شمس.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {searchResults.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isFavorite={favorites.includes(p.id)}
                  onToggleFavorite={onToggleFavorite}
                  onAddToCart={onAddToCart}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* 2. Horizontal Pink Gradient Pill Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            {pinkChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() =>
                  onOpenCatalog({ title: chip.label, tag: chip.tag })
                }
                className="shrink-0 px-4 py-2 rounded-full bg-gradient-to-l from-[#E83E8C] to-[#B81D6B] text-white text-xs font-bold shadow-[0_4px_12px_rgba(214,51,132,0.28)] active:scale-95 transition-transform whitespace-nowrap"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* 3. Big Auto-Sliding Banner Carousel (5 Luxury Split-Color Posters, Dots Below) */}
          <section
            aria-label="العروض الرئيسية"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="space-y-2.5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_10px_28px_rgba(15,82,87,0.12)] border border-white">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(${activeSlide * 100}%)` }}
              >
                {HERO_POSTERS.map((slide) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() =>
                      onOpenCatalog({
                        title: slide.arTitle,
                        category: slide.targetCategory,
                        brandId: slide.targetBrandId,
                      })
                    }
                    className="relative w-full shrink-0 h-[195px] text-right focus:outline-none"
                  >
                    {/* Split color geometric backdrop + studio photo */}
                    <div className="absolute inset-0 flex">
                      <div className="w-1/2 h-full" style={{ backgroundColor: slide.leftBg }} />
                      <div className="w-1/2 h-full" style={{ backgroundColor: slide.rightBg }} />
                    </div>
                    <img
                      src={slide.imageUrl}
                      alt={slide.arTitle}
                      referrerPolicy="no-referrer"
                      className="relative w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-[#0F5257]/85 via-[#0F5257]/40 to-transparent" />
                    <div className="absolute inset-0 p-5 flex flex-col justify-between items-start text-white">
                      <span
                        dir="ltr"
                        className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[10px] font-extrabold tracking-[0.18em] uppercase"
                      >
                        {slide.tagline}
                      </span>
                      <div className="space-y-1 max-w-[75%]">
                        <h2 className="text-xl font-extrabold leading-tight">
                          {slide.arTitle}
                        </h2>
                        <p className="text-[11.5px] text-white/90">
                          {slide.arSubtitle}
                        </p>
                      </div>
                      <span className="px-4 py-1.5 rounded-full bg-[#4FD1D9] text-[#0F5257] text-[11px] font-extrabold shadow-xs">
                        SHOP NOW
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Dots below */}
            <div className="flex items-center justify-center gap-1.5">
              {HERO_POSTERS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`الشريحة ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? 'w-6 bg-[#4FD1D9]' : 'w-2 bg-[#0F5257]/20'
                  }`}
                />
              ))}
            </div>
          </section>

          {/* 4. Section "مستحيل ماعندك شيء من": 8 Square Rounded Brand Tiles */}
          <section aria-labelledby="must-have-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="must-have-heading" className="text-base font-extrabold text-[#0F5257]">
                مستحيل ماعندك شيء من
              </h2>
              <button
                type="button"
                onClick={() => onOpenCatalog({ title: 'كل الماركات' })}
                className="text-xs font-bold text-[#33B6BE]"
              >
                عرض الكل
              </button>
            </div>
            <div className="flex items-start gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {BRANDS.map((brand) => (
                <BrandSquareTile
                  key={brand.id}
                  brand={brand}
                  onClick={() =>
                    onOpenCatalog({ title: brand.name, brandId: brand.id })
                  }
                />
              ))}
            </div>
          </section>

          {/* 5. Section "عطور": Three Tall Photo Cards (WOMEN, UNISEX, MEN) */}
          <section aria-labelledby="perfumes-sec-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="perfumes-sec-heading" className="text-base font-extrabold text-[#0F5257]">
                عطور
              </h2>
              <button
                type="button"
                onClick={() =>
                  onOpenCatalog({ title: 'قسم العطور', category: 'perfumes' })
                }
                className="text-xs font-bold text-[#33B6BE]"
              >
                تصفح الكل
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {perfumeCards.map((card) => (
                <button
                  key={card.label}
                  type="button"
                  onClick={() =>
                    onOpenCatalog({
                      title: `عطور ${card.arLabel}`,
                      category: 'perfumes',
                      gender: card.gender,
                    })
                  }
                  className="group relative h-[188px] rounded-2xl overflow-hidden shadow-[0_6px_18px_rgba(15,82,87,0.10)] text-center focus:outline-none"
                >
                  <img
                    src={card.imageUrl}
                    alt={`عطور ${card.arLabel}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${card.scrim}`} />
                  <div className="absolute inset-x-2 bottom-2.5 flex flex-col items-center gap-1.5 text-white">
                    <span
                      dir="ltr"
                      className="text-[12px] font-extrabold tracking-widest leading-none"
                    >
                      {card.label}
                    </span>
                    <span className="text-[10px] text-white/85">{card.arLabel}</span>
                    <span
                      dir="ltr"
                      className="px-2.5 py-1 rounded-full bg-white text-[#0F5257] text-[9px] font-extrabold tracking-wide shadow-xs"
                    >
                      SHOP NOW
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 6. Wide Designed Banner: "بدائل العطور من جيفار" */}
          <button
            type="button"
            onClick={() =>
              onOpenCatalog({ title: 'بدائل العطور من جيفار', brandId: 'jevar' })
            }
            className="w-full relative rounded-3xl overflow-hidden bg-gradient-to-l from-[#0F5257] via-[#156A70] to-[#4FD1D9] text-white p-5 shadow-[0_8px_24px_rgba(15,82,87,0.16)] flex items-center justify-between gap-3 text-right active:scale-[0.99] transition-transform"
          >
            <div className="space-y-1.5 z-10">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F5B324] text-[#0F5257] text-[10px] font-extrabold">
                الأكثر طلباً
              </span>
              <h2 className="text-lg font-extrabold leading-snug">
                بدائل العطور من جيفار
              </h2>
              <p className="text-[11px] text-white/85">
                ثبات عالٍ وروائح عالمية بأسعار اقتصادية
              </p>
              <span
                dir="ltr"
                className="inline-block mt-1 px-4 py-1.5 rounded-full bg-white text-[#0F5257] text-[11px] font-extrabold"
              >
                SHOP NOW
              </span>
            </div>
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-white/30 shrink-0 shadow-md">
              <img
                src={ASSETS.perfumeUnisex}
                alt="بدائل العطور من جيفار"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </button>

          {/* 7. Horizontal Row of Category Cards with Pastel Backgrounds */}
          <section aria-label="أدوات الجمال والعناية" className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2.5">
              {pastelCategories.map((cat) => (
                <button
                  key={cat.title}
                  type="button"
                  onClick={() =>
                    onOpenCatalog({ title: cat.title, tag: cat.tag })
                  }
                  style={{ backgroundColor: cat.bg }}
                  className="rounded-2xl p-3 text-right border border-white shadow-[0_4px_12px_rgba(15,82,87,0.05)] hover:-translate-y-0.5 transition-transform flex flex-col justify-between min-h-[104px]"
                >
                  <div
                    className="w-8 h-8 rounded-xl bg-white/80 flex items-center justify-center mb-2"
                    style={{ color: cat.accent }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-[#0F5257] leading-snug">
                      {cat.title}
                    </h3>
                    <p className="text-[10px] text-[#4E7478] mt-0.5 truncate">
                      {cat.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 8. Designed Promo Banners (Deodorant, الترند الكوري, الأكثر طلباً, مستلزمات شخصية) */}
          <section className="space-y-3" aria-label="الحملات والترند">
            {/* Deodorant Promo Banner */}
            <button
              type="button"
              onClick={() =>
                onOpenCatalog({ title: 'عناية ومزيلات التعرق', tag: 'ديودرنت' })
              }
              className="w-full rounded-2xl bg-gradient-to-l from-[#33B6BE] to-[#8CE7EC] text-[#0F5257] px-4 py-3.5 flex items-center justify-between shadow-xs active:scale-[0.99] transition-transform"
            >
              <div className="text-right">
                <span
                  dir="ltr"
                  className="text-[10px] font-extrabold tracking-widest uppercase bg-white/70 px-2 py-0.5 rounded-full"
                >
                  DEODORANT
                </span>
                <h3 className="text-sm font-extrabold mt-1">
                  حماية لطيفة وانتعاش 48 ساعة
                </h3>
              </div>
              <span className="w-9 h-9 rounded-full bg-white text-[#0F5257] flex items-center justify-center shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </span>
            </button>

            {/* "الترند الكوري" (3 Brand Cards in Pastel Colors) */}
            <div className="space-y-2">
              <h2 className="text-base font-extrabold text-[#0F5257]">
                الترند الكوري
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {koreanBrands.map((kb) => (
                  <button
                    key={kb.brandId}
                    type="button"
                    onClick={() =>
                      onOpenCatalog({ title: kb.name, brandId: kb.brandId })
                    }
                    style={{ backgroundColor: kb.bg, color: kb.text }}
                    className="rounded-2xl py-4 px-2 text-center border border-white shadow-xs hover:-translate-y-0.5 transition-transform"
                  >
                    <span className="block text-xs font-extrabold tracking-wider">
                      {kb.en}
                    </span>
                    <span className="block text-[11px] font-bold mt-1 opacity-90">
                      {kb.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* "المنتجات الكورية الترند الأكثر طلبا والأعلى تقييما" */}
            <button
              type="button"
              onClick={() =>
                onOpenCatalog({
                  title: 'المنتجات الكورية الترند',
                  tag: 'الترند الكوري',
                })
              }
              className="w-full relative rounded-3xl overflow-hidden h-[132px] text-right shadow-[0_6px_20px_rgba(15,82,87,0.10)]"
            >
              <img
                src={ASSETS.koreanBanner}
                alt="المنتجات الكورية الترند الأكثر طلبا والأعلى تقييما"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#0F5257]/85 via-[#0F5257]/45 to-transparent" />
              <div className="absolute inset-0 p-4 flex flex-col justify-between items-start text-white">
                <span className="px-2.5 py-0.5 rounded-full bg-[#4FD1D9] text-[#0F5257] text-[10px] font-extrabold">
                  K-BEAUTY
                </span>
                <p className="text-sm font-extrabold leading-snug max-w-[78%]">
                  المنتجات الكورية الترند الأكثر طلبا والأعلى تقييما
                </p>
              </div>
            </button>

            {/* "مستلزمات شخصية" */}
            <button
              type="button"
              onClick={() =>
                onOpenCatalog({
                  title: 'مستلزمات شخصية',
                  tag: 'مستلزمات شخصية',
                })
              }
              className="w-full rounded-2xl bg-gradient-to-l from-[#FCE8F1] to-[#E6F8F9] border border-[#0F5257]/10 px-4 py-3.5 flex items-center justify-between text-right"
            >
              <div>
                <h3 className="text-sm font-extrabold text-[#0F5257]">
                  مستلزمات شخصية
                </h3>
                <p className="text-[11px] text-[#4E7478]">
                  عناية يومية متكاملة بلمسة لطيفة
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-[#0F5257] text-white text-[11px] font-bold">
                تسوقي الآن
              </span>
            </button>
          </section>

          {/* 9. Section "مكياج": Big Glossy Photo Tiles */}
          <section aria-labelledby="makeup-sec-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="makeup-sec-heading" className="text-base font-extrabold text-[#0F5257]">
                مكياج
              </h2>
              <button
                type="button"
                onClick={() =>
                  onOpenCatalog({ title: 'قسم المكياج', category: 'makeup' })
                }
                className="text-xs font-bold text-[#D63384]"
              >
                عرض الكل
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {makeupTiles.map((tile) => (
                <button
                  key={tile.title}
                  type="button"
                  onClick={() =>
                    onOpenCatalog({ title: tile.title, tag: tile.tag })
                  }
                  className="group relative h-[142px] rounded-2xl overflow-hidden bg-white shadow-[0_6px_16px_rgba(214,51,132,0.12)] text-right"
                >
                  <img
                    src={tile.imageUrl}
                    alt={tile.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5C0E36]/85 via-[#5C0E36]/20 to-transparent" />
                  <div className="absolute inset-x-2.5 bottom-2.5 text-white">
                    <h3 className="text-xs font-extrabold">{tile.title}</h3>
                    <p className="text-[9.5px] text-white/85 truncate">{tile.sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 10. Section "عناية يومية": 2x3 Grid of Colorful Gradient Poster Tiles */}
          <section aria-labelledby="daily-care-heading" className="space-y-3">
            <h2 id="daily-care-heading" className="text-base font-extrabold text-[#0F5257]">
              عناية يومية
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {dailyCareTiles.map((tile) => (
                <button
                  key={tile.title}
                  type="button"
                  onClick={() =>
                    onOpenCatalog({ title: tile.title, tag: tile.tag })
                  }
                  className={`rounded-2xl bg-gradient-to-br ${tile.gradient} text-white p-3.5 h-[88px] flex items-end justify-between gap-2 shadow-[0_6px_16px_rgba(15,82,87,0.12)] active:scale-[0.98] transition-transform text-right`}
                >
                  <span className="text-xs font-extrabold leading-snug">
                    {tile.title}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white/25 backdrop-blur-xs flex items-center justify-center shrink-0">
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Featured Products Shelf (all < 50,000 IQD) */}
          <section aria-labelledby="featured-shelf-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="featured-shelf-heading" className="text-base font-extrabold text-[#0F5257]">
                مختارات كوزمتك خالد
              </h2>
              <button
                type="button"
                onClick={() => onOpenCatalog({ title: 'جميع المنتجات' })}
                className="text-xs font-bold text-[#33B6BE]"
              >
                عرض الـ 24 منتج
              </button>
            </div>
            <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1">
              {PRODUCTS.slice(0, 8).map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  isFavorite={favorites.includes(prod.id)}
                  onToggleFavorite={onToggleFavorite}
                  onAddToCart={onAddToCart}
                  onSelect={onSelectProduct}
                  compactWidth
                />
              ))}
            </div>
          </section>

          {/* 11. Bottom Pill Buttons Row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {bottomPills.map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() =>
                  onOpenCatalog({ title: pill.label, tag: pill.tag })
                }
                className="shrink-0 px-4 py-2 rounded-full bg-white border border-[#4FD1D9] text-[#0F5257] hover:bg-[#4FD1D9] text-xs font-extrabold shadow-xs transition-colors whitespace-nowrap"
              >
                {pill.label}
              </button>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
};
