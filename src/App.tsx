import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { BottomNav } from './components/BottomNav';
import { CartCheckoutView } from './components/CartCheckoutView';
import { CategoriesView } from './components/CategoriesView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProductDetailView } from './components/ProductDetailView';
import { ProfileView } from './components/ProfileView';
import { SplashScreen } from './components/SplashScreen';
import { SupportChatModal } from './components/SupportChatModal';
import { WalletView } from './components/WalletView';
import { INITIAL_ORDERS, PRODUCTS } from './data/catalog';
import type {
  CartItem,
  NavTab,
  Order,
  Product,
  ViewState,
} from './types/shop';

const STORAGE_KEYS = {
  cart: 'khaled_cosmetics_v2_cart',
  favorites: 'khaled_cosmetics_v2_favs',
  points: 'khaled_cosmetics_v2_points',
  orders: 'khaled_cosmetics_v2_orders',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [historyStack, setHistoryStack] = useState<ViewState[]>([]);
  const [supportChatOpen, setSupportChatOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, ['p1', 'p5'])
  );
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.points, 0)
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );

  // Splash fade-out timer
  useEffect(() => {
    const t = window.setTimeout(() => setShowSplash(false), 1200);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
      window.localStorage.setItem(STORAGE_KEYS.points, JSON.stringify(loyaltyPoints));
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [cart, favorites, loyaltyPoints, orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2000);
  };

  const navigateTo = (nextView: ViewState) => {
    setHistoryStack((prev) => [...prev.slice(-8), view]);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (historyStack.length > 0) {
      const prev = historyStack[historyStack.length - 1];
      setHistoryStack((s) => s.slice(0, -1));
      setView(prev);
    } else {
      setView({ type: 'home' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: NavTab) => {
    if (tab === 'home') navigateTo({ type: 'home' });
    if (tab === 'brands') navigateTo({ type: 'brands' });
    if (tab === 'wallet') navigateTo({ type: 'wallet' });
    if (tab === 'profile') navigateTo({ type: 'profile' });
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const updated = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(exists ? 'تمت الإزالة من المفضلة' : 'تم الحفظ في المفضلة');
      return updated;
    });
  };

  const handleAddToCart = (
    product: Product,
    sizeLabel?: string,
    qty: number = 1
  ) => {
    const resolvedSize = sizeLabel ?? product.sizes[0]?.label ?? 'قياسي';
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.sizeLabel === resolvedSize
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { productId: product.id, sizeLabel: resolvedSize, quantity: qty }];
    });
    showToast(`تمت إضافة ${product.name} للسلة`);
  };

  const handleUpdateCartQty = (productId: string, sizeLabel: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.sizeLabel === sizeLabel
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, sizeLabel: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.sizeLabel === sizeLabel)
      )
    );
  };

  const handleSubmitOrder = (form: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
  }) => {
    const resolvedItems = cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        if (!prod) return null;
        const sizeObj = prod.sizes.find((s) => s.label === item.sizeLabel);
        const unitPrice = prod.price + (sizeObj?.priceDelta ?? 0);
        return {
          productId: prod.id,
          name: prod.name,
          brand: prod.brand,
          sizeLabel: item.sizeLabel,
          quantity: item.quantity,
          unitPrice,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const totalUnits = resolvedItems.reduce((s, i) => s + i.quantity, 0);
    const subtotal = resolvedItems.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
    const deliveryFee = totalUnits >= 2 ? 0 : 5000;
    const total = subtotal + deliveryFee;
    const pointsEarned = Math.max(20, Math.round(subtotal / 500));

    const newOrder: Order = {
      id: `KH-${Math.floor(2100 + Math.random() * 7800)}`,
      date: '2026/12/08',
      status: 'قيد التجهيز',
      customerName: form.customerName,
      phone: form.phone,
      city: form.city,
      address: form.address,
      items: resolvedItems,
      subtotal,
      deliveryFee,
      total,
      pointsEarned,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLoyaltyPoints((pts) => pts + pointsEarned);
    setCart([]);
    navigateTo({ type: 'order_success', orderId: newOrder.id });
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const activeTab: NavTab =
    view.type === 'brands' || view.type === 'catalog'
      ? 'brands'
      : view.type === 'wallet'
        ? 'wallet'
        : view.type === 'profile'
          ? 'profile'
          : 'home';

  const selectedProduct =
    view.type === 'product'
      ? PRODUCTS.find((p) => p.id === view.productId)
      : undefined;

  const lastOrder =
    view.type === 'order_success'
      ? orders.find((o) => o.id === view.orderId) ?? orders[0]
      : undefined;

  return (
    <div className="min-h-screen bg-[#E5F4F6]">
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && <SplashScreen onDismiss={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Phone-sized Mobile-First App Shell */}
      <div className="max-w-[480px] mx-auto min-h-screen bg-[#F2FBFC] text-[#0F5257] shadow-[0_0_50px_rgba(15,82,87,0.09)] flex flex-col relative">
        <Header
          cartCount={totalCartCount}
          points={loyaltyPoints}
          onOpenCart={() => navigateTo({ type: 'cart' })}
          onOpenWallet={() => handleNavigateTab('wallet')}
          onGoHome={() => handleNavigateTab('home')}
        />

        <main className="flex-1 pb-24">
          {view.type === 'home' && (
            <HomeView
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(p) => handleAddToCart(p)}
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
              onOpenCatalog={(opts) =>
                navigateTo({
                  type: 'catalog',
                  title: opts.title,
                  category: opts.category,
                  brandId: opts.brandId,
                  tag: opts.tag,
                  gender: opts.gender,
                })
              }
            />
          )}

          {view.type === 'brands' && (
            <CategoriesView
              mode="brands"
              initialCategory={view.initialCategory}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(p) => handleAddToCart(p)}
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
              onSelectBrand={(brandId, brandName) =>
                navigateTo({
                  type: 'catalog',
                  title: brandName,
                  brandId,
                })
              }
              onBackToBrands={() => navigateTo({ type: 'brands' })}
            />
          )}

          {view.type === 'catalog' && (
            <CategoriesView
              key={`${view.category ?? 'all'}-${view.brandId ?? 'all'}-${view.tag ?? 'all'}-${view.gender ?? 'all'}`}
              mode="catalog"
              initialCategory={view.category}
              initialBrandId={view.brandId}
              initialTag={view.tag}
              initialGender={view.gender}
              catalogTitle={view.title}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(p) => handleAddToCart(p)}
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
              onSelectBrand={(brandId, brandName) =>
                navigateTo({
                  type: 'catalog',
                  title: brandName,
                  brandId,
                })
              }
              onBackToBrands={goBack}
            />
          )}

          {view.type === 'product' && selectedProduct && (
            <ProductDetailView
              key={selectedProduct.id}
              product={selectedProduct}
              isFavorite={favorites.includes(selectedProduct.id)}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onBack={goBack}
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
              favorites={favorites}
            />
          )}

          {(view.type === 'cart' ||
            view.type === 'checkout' ||
            view.type === 'order_success') && (
            <CartCheckoutView
              mode={view.type}
              cart={cart}
              lastOrder={lastOrder}
              onUpdateQty={handleUpdateCartQty}
              onRemoveItem={handleRemoveCartItem}
              onProceedToCheckout={() => navigateTo({ type: 'checkout' })}
              onBackToCart={() => navigateTo({ type: 'cart' })}
              onSubmitOrder={handleSubmitOrder}
              onContinueShopping={() => handleNavigateTab('home')}
              onViewOrderHistory={() => handleNavigateTab('profile')}
            />
          )}

          {view.type === 'wallet' && (
            <WalletView
              points={loyaltyPoints}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(p) => handleAddToCart(p)}
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
              onBrowseShop={() => handleNavigateTab('home')}
            />
          )}

          {view.type === 'profile' && (
            <ProfileView
              loyaltyPoints={loyaltyPoints}
              orders={orders}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={(p) => handleAddToCart(p)}
              onSelectProduct={(id) => navigateTo({ type: 'product', productId: id })}
              onBrowseShop={() => handleNavigateTab('home')}
            />
          )}
        </main>

        {/* Toast feedback */}
        {toastMessage && (
          <div
            role="status"
            className="fixed bottom-22 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#0F5257] text-white text-xs font-bold shadow-lg whitespace-nowrap pointer-events-none"
          >
            {toastMessage}
          </div>
        )}

        {/* Fixed Curved Bottom Navigation Bar */}
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleNavigateTab}
          onOpenSupportChat={() => setSupportChatOpen(true)}
        />

        {/* WhatsApp-Style Support Chat Screen */}
        <SupportChatModal
          isOpen={supportChatOpen}
          onClose={() => setSupportChatOpen(false)}
        />
      </div>
    </div>
  );
}
