import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { formatIQD, IRAQI_CITIES, PRODUCTS } from '../data/catalog';
import type { CartItem, Order } from '../types/shop';
import { ProductVisual } from './ProductVisual';

interface CartCheckoutViewProps {
  mode: 'cart' | 'checkout' | 'order_success';
  cart: CartItem[];
  lastOrder?: Order;
  onUpdateQty: (productId: string, sizeLabel: string, delta: number) => void;
  onRemoveItem: (productId: string, sizeLabel: string) => void;
  onProceedToCheckout: () => void;
  onBackToCart: () => void;
  onSubmitOrder: (form: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
  }) => void;
  onContinueShopping: () => void;
  onViewOrderHistory: () => void;
}

export const CartCheckoutView: React.FC<CartCheckoutViewProps> = ({
  mode,
  cart,
  lastOrder,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onBackToCart,
  onSubmitOrder,
  onContinueShopping,
  onViewOrderHistory,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('بغداد');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');

  const resolvedItems = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      const sizeObj = product.sizes.find((s) => s.label === item.sizeLabel);
      const unitPrice = product.price + (sizeObj?.priceDelta ?? 0);
      return { ...item, product, unitPrice };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const totalUnits = resolvedItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = resolvedItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const deliveryFee = totalUnits >= 2 || subtotal === 0 ? 0 : 5000;
  const total = subtotal + deliveryFee;

  if (mode === 'order_success' && lastOrder) {
    return (
      <section className="px-4 py-8">
        <div className="rounded-3xl bg-white border border-[#0F5257]/10 shadow-md p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#E6F8F9] text-[#0F5257] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-[#4FD1D9]" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-extrabold text-[#33B6BE]">
              تم استلام طلبك بنجاح
            </span>
            <h1 className="text-xl font-extrabold text-[#0F5257]">
              شكراً لتسوقك من كوزمتك خالد
            </h1>
            <p className="text-xs text-[#4E7478] tabular-nums">
              رقم الطلب: <strong className="text-[#0F5257]">{lastOrder.id}</strong> · حصلت على{' '}
              <strong className="text-[#F5B324]">★ {lastOrder.pointsEarned}</strong> نقطة
            </p>
          </div>

          <div className="rounded-2xl bg-[#F2FBFC] p-4 text-right space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#4E7478]">الاسم:</span>
              <span className="font-bold text-[#0F5257]">{lastOrder.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4E7478]">العنوان:</span>
              <span className="font-bold text-[#0F5257]">
                {lastOrder.city} — {lastOrder.address}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#0F5257]/10">
              <span className="text-[#4E7478]">الإجمالي عند الاستلام:</span>
              <span className="font-extrabold text-[#0F5257] tabular-nums">
                {formatIQD(lastOrder.total)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={onViewOrderHistory}
              className="w-full h-11 rounded-full bg-[#0F5257] text-white text-xs font-extrabold"
            >
              عرض سجل الطلبات
            </button>
            <button
              type="button"
              onClick={onContinueShopping}
              className="w-full h-11 rounded-full bg-[#4FD1D9] text-[#0F5257] text-xs font-extrabold"
            >
              العودة للتسوق
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (resolvedItems.length === 0) {
    return (
      <section className="px-4 py-10 text-center">
        <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-8 space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#F2FBFC] text-[#4FD1D9] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-lg font-extrabold text-[#0F5257]">سلة التسوق فارغة</h1>
          <p className="text-xs text-[#4E7478]">
            أضيفي منتجاتك المفضلة من العطور والمكياج والعناية، والتوصيل مجاني عند شراء منتجين!
          </p>
          <button
            type="button"
            onClick={onContinueShopping}
            className="px-6 py-3 rounded-full bg-[#4FD1D9] text-[#0F5257] text-xs font-extrabold"
          >
            تصفح المتجر
          </button>
        </div>
      </section>
    );
  }

  if (mode === 'checkout') {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!customerName.trim() || !phone.trim() || !address.trim()) {
        setFormError('يرجى ملء الاسم ورقم الهاتف والعنوان لإتمام الطلب.');
        return;
      }
      setFormError('');
      onSubmitOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        city,
        address: address.trim(),
      });
    };

    return (
      <section className="px-3.5 py-4 space-y-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBackToCart}
            aria-label="رجوع للسلة"
            className="w-10 h-10 rounded-full bg-white border border-[#0F5257]/10 text-[#0F5257] flex items-center justify-center"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-base font-extrabold text-[#0F5257]">إتمام الطلب</h1>
            <p className="text-[11px] text-[#4E7478]">الدفع عند الاستلام لجميع المحافظات</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-4 space-y-3.5">
            {formError && (
              <div className="rounded-2xl bg-[#FCE8F1] text-[#D63384] px-3.5 py-2 text-xs font-bold">
                {formError}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="c-name" className="block text-xs font-bold text-[#0F5257]">
                الاسم الكامل
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="مثال: مريم عبد الله"
                className="w-full h-11 px-3.5 rounded-2xl bg-[#F2FBFC] border border-[#0F5257]/12 text-xs sm:text-sm text-[#0F5257] focus:outline-none focus:border-[#4FD1D9]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="c-phone" className="block text-xs font-bold text-[#0F5257]">
                رقم الهاتف
              </label>
              <input
                id="c-phone"
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0770 123 4567"
                className="w-full h-11 px-3.5 rounded-2xl bg-[#F2FBFC] border border-[#0F5257]/12 text-xs sm:text-sm text-right text-[#0F5257] focus:outline-none focus:border-[#4FD1D9]"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="c-city" className="block text-xs font-bold text-[#0F5257]">
                المحافظة
              </label>
              <select
                id="c-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-11 px-3.5 rounded-2xl bg-[#F2FBFC] border border-[#0F5257]/12 text-xs sm:text-sm font-bold text-[#0F5257] focus:outline-none focus:border-[#4FD1D9]"
              >
                {IRAQI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="c-address" className="block text-xs font-bold text-[#0F5257]">
                العنوان بالتفصيل
              </label>
              <textarea
                id="c-address"
                required
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="المنطقة، الشارع، أقرب نقطة دالة"
                className="w-full p-3.5 rounded-2xl bg-[#F2FBFC] border border-[#0F5257]/12 text-xs sm:text-sm text-[#0F5257] focus:outline-none focus:border-[#4FD1D9]"
              />
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-4 space-y-2.5 text-xs">
            <div className="flex justify-between text-[#4E7478]">
              <span>المجموع الفرعي</span>
              <span className="font-bold text-[#0F5257] tabular-nums">
                {formatIQD(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#4E7478]">
              <span>التوصيل</span>
              <span className="font-bold text-[#33B6BE] tabular-nums">
                {deliveryFee === 0 ? 'مجاني' : formatIQD(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-[#0F5257] pt-2 border-t border-[#0F5257]/10">
              <span>الإجمالي النهائي</span>
              <span className="tabular-nums">{formatIQD(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#0F5257] hover:bg-[#146B72] text-white text-sm font-extrabold shadow-md active:scale-[0.98] transition-all"
          >
            إتمام الطلب
          </button>
        </form>
      </section>
    );
  }

  // Cart Screen
  return (
    <section className="px-3.5 py-4 space-y-4">
      <div>
        <h1 className="text-lg font-extrabold text-[#0F5257]">سلة التسوق</h1>
        <p className="text-xs text-[#4E7478] tabular-nums">
          {totalUnits} {totalUnits === 1 ? 'منتج' : 'منتجات'}
        </p>
      </div>

      <div className="rounded-2xl bg-white border border-[#4FD1D9]/40 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#0F5257]">
        <Truck className="w-4 h-4 text-[#33B6BE] shrink-0" />
        <span>
          {deliveryFee === 0
            ? 'حصلت على توصيل مجاني لطلبك!'
            : 'أضف منتجاً إضافياً للحصول على توصيل مجاني'}
        </span>
      </div>

      <div className="space-y-2.5">
        {resolvedItems.map((item) => (
          <div
            key={`${item.productId}-${item.sizeLabel}`}
            className="rounded-2xl bg-white border border-[#0F5257]/10 p-3 flex items-center gap-3"
          >
            <div className="w-18 h-18 rounded-xl bg-white border border-[#0F5257]/8 shrink-0 overflow-hidden p-1">
              <ProductVisual product={item.product} variant="thumb" />
            </div>

            <div className="flex-1 min-w-0 space-y-0.5">
              <p className="text-[11px] font-bold text-[#33B6BE]">{item.product.brand}</p>
              <h2 className="text-xs font-extrabold text-[#0F5257] truncate">
                {item.product.name}
              </h2>
              <p className="text-[11px] text-[#4E7478]">{item.sizeLabel}</p>
              <p className="text-xs font-extrabold text-[#0F5257] tabular-nums pt-0.5">
                {formatIQD(item.unitPrice * item.quantity)}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onRemoveItem(item.productId, item.sizeLabel)}
                aria-label="حذف"
                className="w-7 h-7 rounded-full text-[#7D9B9E] hover:text-[#D63384] flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="flex items-center rounded-full bg-[#F2FBFC] border border-[#0F5257]/10 h-8 px-1">
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.productId, item.sizeLabel, -1)}
                  aria-label="إنقاص"
                  className="w-7 h-7 flex items-center justify-center text-[#0F5257]"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-5 text-center text-xs font-extrabold text-[#0F5257] tabular-nums">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.productId, item.sizeLabel, 1)}
                  aria-label="زيادة"
                  className="w-7 h-7 flex items-center justify-center text-[#0F5257]"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="rounded-3xl bg-white border border-[#0F5257]/10 p-4 space-y-2.5 text-xs">
        <h2 className="text-sm font-extrabold text-[#0F5257]">ملخص الطلب</h2>
        <div className="flex justify-between text-[#4E7478]">
          <span>المجموع الفرعي</span>
          <span className="font-bold text-[#0F5257] tabular-nums">
            {formatIQD(subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-[#4E7478]">
          <span>التوصيل</span>
          <span className="font-bold text-[#33B6BE] tabular-nums">
            {deliveryFee === 0 ? 'مجاني' : formatIQD(deliveryFee)}
          </span>
        </div>
        <div className="flex justify-between text-sm font-extrabold text-[#0F5257] pt-2 border-t border-[#0F5257]/10">
          <span>الإجمالي</span>
          <span className="tabular-nums">{formatIQD(total)}</span>
        </div>
        <button
          type="button"
          onClick={onProceedToCheckout}
          className="w-full h-12 mt-1 rounded-full bg-[#4FD1D9] hover:bg-[#33B6BE] text-[#0F5257] text-sm font-extrabold shadow-sm transition-colors"
        >
          متابعة لإتمام الطلب
        </button>
      </div>
    </section>
  );
};
