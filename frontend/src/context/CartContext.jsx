import { createContext, useContext, useEffect, useState } from 'react';
import { catalogService } from '../services/catalogService.js';

const AppContext = createContext(null);

const DEFAULT_CONFIG = {
  promo: {
    badge: 'A SPECIAL GIFT FOR YOU!',
    text: 'GET EXCLUSIVE SAVINGS ON PRODUCTS WITH CODE SHIVA10',
    coupon: 'SHIVA10',
    discountPercent: 10,
  },
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    youtube: '',
  },
  footer: {
    aboutText:
      'Shiva Sadhana is a sacred sanctuary dedicated to authentic spiritual guidance, Varanasi & international pilgrimages, Shraddha Kriya rituals, serene guest house stays, and mindful living.',
    copyright: 'Shiva Sadhana. All rights reserved.',
  },
  shraddhaRates: {
    asthi_visarjan: 1500,
    brahmin_bhojan_5: 4000,
    gau_daan: 1500,
    food_traditional: 0,
    food_family_only: 0,
    enable_food_pricing: 0,
  },
};

export function AppProvider({ children }) {
  const [siteConfig, setSiteConfig] = useState(DEFAULT_CONFIG);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ss_cart') || '[]');
    } catch {
      return [];
    }
  });
  const [couponCode, setCouponCode] = useState(() => localStorage.getItem('ss_coupon') || '');
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    catalogService
      .getSiteConfig()
      .then((res) => {
        if (res?.data) setSiteConfig(res.data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem('ss_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ss_coupon', couponCode);
  }, [couponCode]);

  function showToast(message) {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...prev, { id: product.id, name: product.name, price: Number(product.price || 0), quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your bag.`);
    setCartDrawerOpen(true);
  }

  function updateQuantity(id, quantity) {
    const qty = Math.max(0, Number(quantity) || 0);
    setCart((prev) =>
      qty === 0 ? prev.filter((item) => item.id !== id) : prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  }

  function clearCart() {
    setCart([]);
    setCouponCode('');
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);
  const activeCoupon = String(siteConfig.promo?.coupon || 'SHIVA10').toUpperCase();
  const discountPercent = Number(siteConfig.promo?.discountPercent || 10);
  const isCouponApplied = couponCode.trim().toUpperCase() === activeCoupon;
  const discountAmount = isCouponApplied ? Number(((subtotal * discountPercent) / 100).toFixed(2)) : 0;
  const total = Math.max(0, Number((subtotal - discountAmount).toFixed(2)));

  return (
    <AppContext.Provider
      value={{
        siteConfig,
        setSiteConfig,
        cart,
        cartCount,
        subtotal,
        couponCode,
        setCouponCode,
        isCouponApplied,
        discountAmount,
        total,
        addToCart,
        updateQuantity,
        clearCart,
        cartDrawerOpen,
        setCartDrawerOpen,
        toasts,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
