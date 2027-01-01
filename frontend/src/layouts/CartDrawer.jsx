import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/CartContext.jsx';
import { formatINR } from '../utils/formatters.js';

export default function CartDrawer() {
  const {
    cart,
    subtotal,
    couponCode,
    setCouponCode,
    isCouponApplied,
    discountAmount,
    total,
    updateQuantity,
    cartDrawerOpen,
    setCartDrawerOpen,
    siteConfig,
    showToast,
  } = useAppContext();

  const expectedCoupon = siteConfig.promo?.coupon || 'SHIVA10';

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  function handleApplyDefaultCoupon() {
    setCouponCode(expectedCoupon);
    showToast(`Coupon ${expectedCoupon} applied!`);
  }

  return (
    <div className={`ss-cart-drawer${cartDrawerOpen ? ' is-open' : ''}`} aria-hidden={!cartDrawerOpen} role="dialog" aria-modal="true" aria-label="Offerings Bag">
      <div className="ss-cart-drawer-backdrop" onClick={() => setCartDrawerOpen(false)} />
      <aside className="ss-cart-drawer-panel">
        <div className="ss-cart-drawer-head">
          <div>
            <strong style={{ fontFamily: 'var(--ss-font-serif)', fontSize: '1.15rem' }}>Your Offerings Bag</strong>
            <div style={{ fontSize: '0.78rem', color: 'var(--ss-muted)' }}>
              {cart.length === 0 ? 'Empty' : `${cart.reduce((s, i) => s + i.quantity, 0)} item(s)`}
            </div>
          </div>
          <button type="button" className="ss-mobile-close" onClick={() => setCartDrawerOpen(false)} aria-label="Close Cart Drawer">
            &times;
          </button>
        </div>

        <div className="ss-cart-drawer-body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 12px' }}>
              <p style={{ color: 'var(--ss-muted)' }}>Your bag is currently empty.</p>
              <Link to="/shop" className="ss-btn ss-btn-primary ss-btn-sm" onClick={() => setCartDrawerOpen(false)}>
                Browse Sacred Shop
              </Link>
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div className="ss-cart-drawer-item" key={item.id}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ss-muted)' }}>
                      {Number(item.price) > 0 ? formatINR(item.price) : '₹0 (Price Pending)'}
                    </div>
                  </div>
                  <div className="ss-qty-stepper">
                    <button type="button" aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      &minus;
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}

              {!isCouponApplied && (
                <div className="ss-info-notice" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: '0.82rem' }}>
                    Save {siteConfig.promo?.discountPercent || 10}% with <strong>{expectedCoupon}</strong>
                  </span>
                  <button type="button" className="ss-btn ss-btn-outline ss-btn-sm" onClick={handleApplyDefaultCoupon}>
                    Apply
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="ss-cart-drawer-foot">
            <div style={{ display: 'grid', gap: 6, marginBottom: 14, fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
              {isCouponApplied && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ss-success)' }}>
                  <span>Coupon ({couponCode.toUpperCase()})</span>
                  <strong>-{formatINR(discountAmount)}</strong>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.08rem', paddingTop: 6, borderTop: '1px solid var(--ss-border-soft)' }}>
                <strong>Total</strong>
                <strong>{formatINR(total)}</strong>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Link to="/cart" className="ss-btn ss-btn-outline ss-btn-sm" onClick={() => setCartDrawerOpen(false)}>
                View Cart
              </Link>
              <Link to="/checkout" className="ss-btn ss-btn-primary ss-btn-sm" onClick={() => setCartDrawerOpen(false)}>
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
