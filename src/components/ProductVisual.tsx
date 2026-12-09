import React, { useState } from 'react';
import type { Product, SvgArtKind } from '../types/shop';

interface ProductVisualProps {
  product: Pick<
    Product,
    'id' | 'name' | 'brand' | 'imageUrl' | 'artKind' | 'accentHex' | 'secondaryHex'
  >;
  variant?: 'card' | 'detail' | 'thumb' | 'closeup';
  className?: string;
}

function SvgProductArt({
  id,
  artKind,
  accentHex,
  secondaryHex,
  brand,
  variant = 'card',
}: {
  id: string;
  artKind: SvgArtKind;
  accentHex: string;
  secondaryHex: string;
  brand: string;
  variant?: 'card' | 'detail' | 'thumb' | 'closeup';
}) {
  const uid = `${id}-${variant}`.replace(/[^a-zA-Z0-9_-]/g, '');
  const scaleClass = variant === 'closeup' ? 'scale-110' : '';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center bg-white overflow-hidden select-none ${scaleClass}`}
    >
      <div
        className="absolute inset-4 rounded-full opacity-55 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 58%, ${secondaryHex} 0%, rgba(255,255,255,0) 74%)`,
        }}
      />

      <svg
        viewBox="0 0 200 200"
        className="w-[82%] h-[82%] drop-shadow-[0_10px_14px_rgba(15,82,87,0.09)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`tealGold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#82E3E8" />
            <stop offset="50%" stopColor="#4FD1D9" />
            <stop offset="100%" stopColor="#0F5257" />
          </linearGradient>
          <linearGradient id={`bodyGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={secondaryHex} />
            <stop offset="55%" stopColor={accentHex} stopOpacity="0.88" />
            <stop offset="100%" stopColor={accentHex} />
          </linearGradient>
          <linearGradient id={`glassShine-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <ellipse cx="100" cy="174" rx="46" ry="7" fill="rgba(15,82,87,0.09)" />

        {artKind === 'amber_oud' && (
          <g>
            <rect x="60" y="72" width="80" height="96" rx="14" fill={`url(#bodyGrad-${uid})`} />
            <rect x="74" y="96" width="52" height="44" rx="4" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="116" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="131" textAnchor="middle" fontSize="6.5" fill="#4E7478">
              EAU DE PARFUM
            </text>
            <rect x="86" y="54" width="28" height="18" rx="3" fill="#0F5257" />
            <rect x="76" y="24" width="48" height="32" rx="8" fill="#0F5257" />
          </g>
        )}

        {artKind === 'crystal_flacon' && (
          <g>
            <polygon points="62,74 138,74 150,92 146,164 54,164 50,92" fill={`url(#bodyGrad-${uid})`} />
            <polygon points="62,74 100,74 100,164 54,164 50,92" fill={`url(#glassShine-${uid})`} />
            <rect x="76" y="102" width="48" height="34" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
            <text x="100" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <rect x="88" y="58" width="24" height="16" fill="#0F5257" />
            <rect x="76" y="26" width="48" height="32" rx="8" fill={`url(#tealGold-${uid})`} />
          </g>
        )}

        {artKind === 'rose_mist' && (
          <g>
            <rect x="68" y="64" width="64" height="106" rx="20" fill={`url(#bodyGrad-${uid})`} />
            <rect x="75" y="72" width="14" height="90" rx="7" fill={`url(#glassShine-${uid})`} />
            <rect x="76" y="96" width="48" height="46" rx="6" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="116" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="129" textAnchor="middle" fontSize="6.5" fill={accentHex}>
              BODY SPLASH
            </text>
            <rect x="86" y="48" width="28" height="16" rx="3" fill="#4FD1D9" />
            <rect x="80" y="24" width="40" height="24" rx="6" fill="#0F5257" />
          </g>
        )}

        {artKind === 'velvet_lipstick' && (
          <g>
            <rect x="74" y="102" width="52" height="68" rx="6" fill="#0F5257" />
            <rect x="79" y="72" width="42" height="32" rx="3" fill="#F5B324" />
            <path d="M84,72 L84,42 C84,30 116,24 116,44 L116,72 Z" fill={accentHex} />
            <text x="100" y="142" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
              {brand}
            </text>
          </g>
        )}

        {artKind === 'lip_gloss_wand' && (
          <g>
            <rect x="60" y="72" width="38" height="96" rx="10" fill={`url(#bodyGrad-${uid})`} />
            <rect x="64" y="40" width="30" height="32" rx="6" fill="#F5B324" />
            <rect x="66" y="102" width="26" height="36" rx="4" fill="#FFFFFF" fillOpacity="0.92" />
            <text x="79" y="123" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            {/* Gloss applicator wand */}
            <rect x="116" y="34" width="24" height="36" rx="6" fill="#0F5257" />
            <rect x="126" y="70" width="4" height="68" fill="#B8D4D6" />
            <path d="M122,138 L134,138 L131,158 C130,162 126,162 125,158 Z" fill={accentHex} />
          </g>
        )}

        {artKind === 'eyeshadow_palette' && (
          <g>
            <rect x="34" y="46" width="132" height="114" rx="14" fill="#0F5257" />
            <rect x="42" y="54" width="116" height="98" rx="8" fill="#F2FBFC" />
            <rect x="48" y="62" width="32" height="36" rx="5" fill="#F9D5E5" />
            <rect x="84" y="62" width="32" height="36" rx="5" fill="#E87DA8" />
            <rect x="120" y="62" width="32" height="36" rx="5" fill="#D63384" />
            <rect x="48" y="104" width="32" height="36" rx="5" fill="#C9A07A" />
            <rect x="84" y="104" width="32" height="36" rx="5" fill="#8C546B" />
            <rect x="120" y="104" width="32" height="36" rx="5" fill="#4A1942" />
          </g>
        )}

        {artKind === 'foundation_pump' && (
          <g>
            <rect x="70" y="68" width="60" height="100" rx="10" fill={`url(#bodyGrad-${uid})`} />
            <rect x="78" y="98" width="44" height="44" rx="4" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="129" textAnchor="middle" fontSize="6.5" fill="#4E7478">
              SILK BASE
            </text>
            <rect x="82" y="44" width="36" height="24" rx="4" fill="#0F5257" />
            <rect x="92" y="28" width="16" height="16" rx="3" fill="#4FD1D9" />
            <rect x="104" y="31" width="14" height="6" rx="2" fill="#4FD1D9" />
          </g>
        )}

        {artKind === 'mascara_tube' && (
          <g>
            <rect x="56" y="54" width="34" height="114" rx="8" fill="#0F5257" />
            <rect x="56" y="40" width="34" height="22" rx="4" fill="#4FD1D9" />
            <text
              x="73"
              y="116"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="#FFFFFF"
              transform="rotate(-90 73 116)"
            >
              {brand}
            </text>
            <rect x="116" y="34" width="24" height="40" rx="6" fill="#4FD1D9" />
            <rect x="126" y="74" width="4" height="58" fill="#0F5257" />
            <ellipse cx="128" cy="148" rx="9" ry="18" fill="#082E31" />
          </g>
        )}

        {artKind === 'blush_compact' && (
          <g>
            <circle cx="100" cy="118" r="50" fill="#4FD1D9" />
            <circle cx="100" cy="118" r="41" fill={accentHex} />
            <ellipse cx="100" cy="54" rx="42" ry="26" fill="#0F5257" />
            <ellipse cx="100" cy="54" rx="35" ry="20" fill="#F2FBFC" />
            <text x="100" y="57" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
          </g>
        )}

        {artKind === 'dropper_serum' && (
          <g>
            <rect x="68" y="76" width="64" height="92" rx="14" fill={`url(#bodyGrad-${uid})`} />
            <rect x="75" y="84" width="12" height="74" rx="6" fill={`url(#glassShine-${uid})`} />
            <rect x="76" y="104" width="48" height="38" rx="4" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="121" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="132" textAnchor="middle" fontSize="6.5" fill={accentHex}>
              SERUM
            </text>
            <rect x="84" y="56" width="32" height="20" rx="3" fill="#0F5257" />
            <path d="M92,56 L92,30 C92,24 108,24 108,30 L108,56 Z" fill="#E6F8F9" stroke="#4FD1D9" strokeWidth="1.5" />
          </g>
        )}

        {artKind === 'hydrating_jar' && (
          <g>
            <rect x="52" y="82" width="96" height="84" rx="18" fill={`url(#bodyGrad-${uid})`} />
            <rect x="64" y="104" width="72" height="38" rx="6" fill="#FFFFFF" fillOpacity="0.94" />
            <text x="100" y="122" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="134" textAnchor="middle" fontSize="6.5" fill="#4E7478">
              K-BEAUTY CREAM
            </text>
            <rect x="48" y="60" width="104" height="26" rx="8" fill="#0F5257" />
          </g>
        )}

        {artKind === 'cleanser_foam' && (
          <g>
            <rect x="70" y="68" width="60" height="100" rx="18" fill={`url(#bodyGrad-${uid})`} />
            <rect x="78" y="96" width="44" height="46" rx="5" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="129" textAnchor="middle" fontSize="6.5" fill={accentHex}>
              GENTLE CARE
            </text>
            <rect x="84" y="48" width="32" height="20" rx="4" fill="#FFFFFF" stroke="#BFE8EC" strokeWidth="1.5" />
            <path d="M88,48 L88,30 L116,30 L124,38 L108,38 L108,48 Z" fill="#0F5257" />
          </g>
        )}

        {artKind === 'sunscreen_tube' && (
          <g>
            <polygon points="58,42 142,42 124,142 76,142" fill={`url(#bodyGrad-${uid})`} />
            <rect x="58" y="34" width="84" height="12" rx="4" fill="#0F5257" />
            <rect x="74" y="68" width="52" height="42" rx="6" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="86" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="99" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#D63384">
              SPF 50+
            </text>
            <rect x="78" y="142" width="44" height="26" rx="5" fill="#0F5257" />
          </g>
        )}

        {artKind === 'deodorant_roll' && (
          <g>
            <rect x="70" y="72" width="60" height="96" rx="16" fill={`url(#bodyGrad-${uid})`} />
            <rect x="78" y="102" width="44" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.94" />
            <text x="100" y="122" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="134" textAnchor="middle" fontSize="6.5" fill="#33B6BE">
              48H FRESH
            </text>
            <path d="M74,72 C74,38 126,38 126,72 Z" fill="#FFFFFF" stroke="#4FD1D9" strokeWidth="2" />
          </g>
        )}

        {artKind === 'hair_elixir' && (
          <g>
            <rect x="72" y="66" width="56" height="102" rx="22" fill={`url(#bodyGrad-${uid})`} />
            <rect x="80" y="96" width="40" height="44" rx="5" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="118" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <rect x="86" y="46" width="28" height="20" rx="3" fill="#0F5257" />
            <rect x="92" y="28" width="16" height="18" rx="3" fill="#4FD1D9" />
          </g>
        )}

        {artKind === 'keratin_mask' && (
          <g>
            <rect x="46" y="78" width="108" height="88" rx="20" fill={`url(#bodyGrad-${uid})`} />
            <rect x="64" y="102" width="72" height="40" rx="6" fill="#FFFFFF" fillOpacity="0.94" />
            <text x="100" y="120" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="133" textAnchor="middle" fontSize="6.5" fill="#33B6BE">
              KERATIN MASK
            </text>
            <rect x="42" y="54" width="116" height="26" rx="8" fill="#0F5257" />
          </g>
        )}

        {artKind === 'botanical_shampoo' && (
          <g>
            <rect x="68" y="58" width="64" height="110" rx="16" fill={`url(#bodyGrad-${uid})`} />
            <rect x="76" y="88" width="48" height="52" rx="6" fill="#FFFFFF" fillOpacity="0.94" />
            <text x="100" y="110" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="124" textAnchor="middle" fontSize="6.5" fill={accentHex}>
              BOTANICAL
            </text>
            <rect x="82" y="34" width="36" height="24" rx="6" fill="#0F5257" />
          </g>
        )}

        {(artKind === 'body_butter' || artKind === 'sugar_scrub') && (
          <g>
            <rect x="48" y="84" width="104" height="82" rx="24" fill={`url(#bodyGrad-${uid})`} />
            <circle cx="100" cy="125" r="24" fill="#FFFFFF" fillOpacity="0.94" />
            <text x="100" y="123" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <text x="100" y="134" textAnchor="middle" fontSize="6" fill={accentHex}>
              {artKind === 'sugar_scrub' ? 'SCRUB' : 'BUTTER'}
            </text>
            <rect x="46" y="62" width="108" height="24" rx="10" fill="#0F5257" />
          </g>
        )}

        {(artKind === 'silk_body_oil' || artKind === 'mens_cologne') && (
          <g>
            <rect x="62" y="64" width="76" height="104" rx="10" fill={`url(#bodyGrad-${uid})`} />
            <rect x="68" y="72" width="14" height="88" rx="4" fill={`url(#glassShine-${uid})`} />
            <rect x="74" y="96" width="52" height="40" rx="3" fill="#FFFFFF" fillOpacity="0.93" />
            <text x="100" y="115" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F5257">
              {brand}
            </text>
            <rect x="80" y="30" width="40" height="34" rx="5" fill="#0F5257" />
          </g>
        )}
      </svg>
    </div>
  );
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  variant = 'card',
  className = '',
}) => {
  const [imgState, setImgState] = useState<'primary' | 'placeholder' | 'svg'>(
    product.imageUrl ? 'primary' : 'svg'
  );

  if (imgState === 'primary' && product.imageUrl) {
    return (
      <div className={`relative w-full h-full aspect-square bg-white overflow-hidden ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          onError={() => setImgState('placeholder')}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            variant === 'closeup' ? 'scale-125 object-center' : 'group-hover:scale-105'
          }`}
        />
      </div>
    );
  }

  if (imgState === 'placeholder') {
    return (
      <div className={`relative w-full h-full aspect-square bg-[#F2FBFC] overflow-hidden ${className}`}>
        <img
          src="images/placeholder-product.svg"
          alt={product.name}
          onError={() => setImgState('svg')}
          className="w-full h-full object-contain p-2"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full aspect-square bg-white overflow-hidden ${className}`}>
      <SvgProductArt
        id={product.id}
        artKind={product.artKind}
        accentHex={product.accentHex}
        secondaryHex={product.secondaryHex}
        brand={product.brand}
        variant={variant}
      />
    </div>
  );
};
