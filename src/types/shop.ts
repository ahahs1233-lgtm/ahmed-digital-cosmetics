export type CategoryId =
  | 'perfumes'
  | 'makeup'
  | 'bodycare'
  | 'skincare'
  | 'haircare';

export type NavTab = 'home' | 'brands' | 'wallet' | 'profile';

export type ViewState =
  | { type: 'home' }
  | { type: 'brands'; initialCategory?: CategoryId }
  | {
      type: 'catalog';
      title: string;
      category?: CategoryId;
      brandId?: string;
      tag?: string;
      gender?: 'women' | 'unisex' | 'men';
    }
  | { type: 'product'; productId: string }
  | { type: 'cart' }
  | { type: 'checkout' }
  | { type: 'order_success'; orderId: string }
  | { type: 'wallet' }
  | { type: 'profile' };

export type SvgArtKind =
  | 'crystal_flacon'
  | 'amber_oud'
  | 'rose_mist'
  | 'velvet_lipstick'
  | 'eyeshadow_palette'
  | 'foundation_pump'
  | 'mascara_tube'
  | 'blush_compact'
  | 'dropper_serum'
  | 'hydrating_jar'
  | 'cleanser_foam'
  | 'sunscreen_tube'
  | 'hair_elixir'
  | 'keratin_mask'
  | 'botanical_shampoo'
  | 'body_butter'
  | 'sugar_scrub'
  | 'silk_body_oil'
  | 'mens_cologne'
  | 'deodorant_roll'
  | 'lip_gloss_wand';

export interface ProductSizeOption {
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  brandId: string;
  category: CategoryId;
  tags: string[];
  gender?: 'women' | 'unisex' | 'men';
  price: number;
  oldPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  description: string;
  notes: string[];
  sizes: ProductSizeOption[];
  imageUrl?: string;
  artKind: SvgArtKind;
  accentHex: string;
  secondaryHex: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  enName: string;
  initials: string;
  categories: CategoryId[];
  bgHex: string;
  textHex: string;
  tagline: string;
}

export interface HeroPosterSlide {
  id: string;
  tagline: string;
  arTitle: string;
  arSubtitle: string;
  imageUrl: string;
  leftBg: string;
  rightBg: string;
  targetCategory?: CategoryId;
  targetBrandId?: string;
}

export interface CartItem {
  productId: string;
  sizeLabel: string;
  quantity: number;
}

export interface OrderItemSummary {
  productId: string;
  name: string;
  brand: string;
  sizeLabel: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  date: string;
  status: 'تم التوصيل' | 'قيد التجهيز' | 'في الطريق';
  customerName: string;
  phone: string;
  city: string;
  address: string;
  items: OrderItemSummary[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  pointsEarned: number;
}
