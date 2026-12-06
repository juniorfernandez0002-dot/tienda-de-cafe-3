import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GrindOption,
  KALLPA_COUPONS,
  KallpaProduct,
  WeightOption,
  getDiscountedWeightPrice,
} from '../data/kallpaData';

export interface CartItem {
  key: string;
  product: KallpaProduct;
  weight: WeightOption;
  grind: GrindOption;
  qty: number;
  unitPrice: number;
}

interface StoreContextType {
  items: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  isPromoModalOpen: boolean;
  openPromoModal: () => void;
  closePromoModal: () => void;
  activeCoupon: string | null;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  addToCart: (
    product: KallpaProduct,
    weight?: WeightOption,
    grind?: GrindOption,
    qty?: number
  ) => void;
  addBundlePack: (products: KallpaProduct[]) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  finalTotal: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
}

const StoreContext = createContext<StoreContextType | null>(null);
const FREE_SHIPPING_THRESHOLD = 99;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kallpa_cart_v1');
      if (!saved) return [];
      const parsed: CartItem[] = JSON.parse(saved);
      return parsed.map((item) => ({
        ...item,
        product: {
          ...item.product,
          image: item.product.image.replace(/\.(?:jpg|png)(?:\?v=\d+)?$/i, '.webp'),
        },
      }));
    } catch {
      return [];
    }
  });

  const [activeCoupon, setActiveCoupon] = useState<string | null>(() => {
    try {
      return localStorage.getItem('kallpa_coupon_v1');
    } catch {
      return null;
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [isPromoModalOpen, setPromoModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('kallpa_cart_v1', JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (activeCoupon) {
        localStorage.setItem('kallpa_coupon_v1', activeCoupon);
      } else {
        localStorage.removeItem('kallpa_coupon_v1');
      }
    } catch {
      // ignore
    }
  }, [activeCoupon]);

  // Auto-open the striking welcome promo modal once per session after 900ms
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('kallpa_welcome_seen');
      if (!seen) {
        const timer = window.setTimeout(() => {
          setPromoModalOpen(true);
          sessionStorage.setItem('kallpa_welcome_seen', '1');
        }, 900);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // fallback if sessionStorage blocked
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const openPromoModal = () => setPromoModalOpen(true);
  const closePromoModal = () => setPromoModalOpen(false);

  const addToCart = (
    product: KallpaProduct,
    weight: WeightOption = product.weightsAvailable[0] || '250g',
    grind: GrindOption = 'Grano Entero',
    qty = 1
  ) => {
    const unitPrice = product.isPack || product.isDrip || product.isCacao
      ? product.price
      : getDiscountedWeightPrice(product.price, weight);
    const key = `${product.id}__${weight}__${grind}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { key, product, weight, grind, qty, unitPrice }];
    });

    showToast(`${product.name} (${weight}) agregado al carrito`);
    setCartOpen(true);
  };

  const addBundlePack = (products: KallpaProduct[]) => {
    setItems((prev) => {
      let next = [...prev];
      products.forEach((product) => {
        const weight: WeightOption = '250g';
        const grind: GrindOption = 'Grano Entero';
        const key = `${product.id}__${weight}__${grind}`;
        const unitPrice = Math.round(product.price * 0.8 * 100) / 100; // 20% bundle discount baked in
        const existing = next.find((i) => i.key === key);
        if (existing) {
          next = next.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
        } else {
          next.push({ key, product, weight, grind, qty: 1, unitPrice });
        }
      });
      return next;
    });
    showToast('Pack 3x personalizado agregado con 20% OFF');
    setCartOpen(true);
  };

  const updateQty = (key: string, qty: number) => {
    if (qty <= 0) {
      removeItem(key);
      return;
    }
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    const def = KALLPA_COUPONS[code];
    if (!def) {
      return { ok: false, message: 'Cupón no válido. Prueba con CHAMAYO20 o PACK15.' };
    }
    if (subtotal > 0 && subtotal < def.minSpend) {
      return {
        ok: false,
        message: `El cupón ${code} requiere un mínimo de S/ ${def.minSpend}.`,
      };
    }
    setActiveCoupon(code);
    showToast(`Cupón ${code} aplicado (${def.label})`);
    return { ok: true, message: `¡Cupón ${code} aplicado! ${def.label}` };
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    showToast('Cupón removido');
  };

  const couponDef = activeCoupon ? KALLPA_COUPONS[activeCoupon] : null;
  const discountAmount =
    couponDef && subtotal >= couponDef.minSpend
      ? Math.round(subtotal * (couponDef.discountPct / 100) * 100) / 100
      : 0;

  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const qualifiesFreeShipping =
    afterDiscount >= FREE_SHIPPING_THRESHOLD || Boolean(couponDef?.freeShipping);
  const shippingCost = subtotal === 0 ? 0 : qualifiesFreeShipping ? 0 : 12;
  const finalTotal = Math.round((afterDiscount + shippingCost) * 100) / 100;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const freeShippingProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        items,
        isCartOpen,
        setCartOpen,
        isCheckoutOpen,
        setCheckoutOpen,
        isPromoModalOpen,
        openPromoModal,
        closePromoModal,
        activeCoupon,
        applyCoupon,
        removeCoupon,
        toastMessage,
        showToast,
        addToCart,
        addBundlePack,
        updateQty,
        removeItem,
        clearCart,
        totalItems,
        subtotal,
        discountAmount,
        shippingCost,
        finalTotal,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        freeShippingRemaining,
        freeShippingProgress,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
