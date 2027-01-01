import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { useAppContext } from '../context/CartContext.jsx';
import { formatINR } from '../utils/formatters.js';

export default function CartPage() {
  const { cart, subtotal, couponCode, setCouponCode, isCouponApplied, discountAmount, total, updateQuantity, siteConfig } = useAppContext();
  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponMsg, setCouponMsg] = useState('');
  const expectedCoupon = siteConfig.promo?.coupon || 'SHIVA10';

  function handleApplyCoupon(e) {
    e.preventDefault();
    const cleaned = couponInput.trim().toUpperCase();
    setCouponCode(cleaned);
    if (cleaned === expectedCoupon.toUpperCase()) {
      setCouponMsg(`Coupon ${expectedCoupon} applied (${siteConfig.promo?.discountPercent || 10}% off).`);
    } else if (!cleaned) {
      setCouponMsg('Coupon cleared.');
    } else {
      setCouponMsg(`Invalid coupon code. Try ${expectedCoupon}.`);
    }
  }

  return (
    <main id="primary" role="main">
      <PageHero eyebrow="Your Offerings Bag" title="Shopping Cart" />

      <section className="ss-section">
        <div className="ss-container ss-container-narrow">
          <div className="ss-woo-coupon-banner">
            <div>
              <strong>A Special Gift For You:</strong>
              <span>Apply coupon code at cart or checkout for exclusive savings on eligible products.</span>
            </div>
            <span className="ss-coupon-code-pill">{expectedCoupon}</span>
          </div>

          {cart.length === 0 ? (
            <div className="ss-form-card" style={{ textAlign: 'center' }}>
              <h2>Your cart is currently empty</h2>
              <p style={{ color: 'var(--ss-muted)' }}>Browse our sacred offerings in the Shop to add items.</p>
              <Link to="/shop" className="ss-btn ss-btn-primary">
                Return to Shop
              </Link>
            </div>
          ) : (
            <>
              <table className="ss-cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{formatINR(item.price)}</td>
                      <td>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, e.target.value)}
                          style={{ width: 72, padding: '6px 8px' }}
                        />
                      </td>
                      <td>{formatINR(item.price * item.quantity)}</td>
                      <td>
                        <button type="button" className="ss-btn ss-btn-outline ss-btn-sm" onClick={() => updateQuantity(item.id, 0)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="ss-form-card">
                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={`Coupon code (e.g. ${expectedCoupon})`}
                    style={{ flex: 1, minWidth: 200, padding: '10px 14px', border: '1px solid var(--ss-border)', borderRadius: 'var(--ss-radius)' }}
                  />
                  <button type="submit" className="ss-btn ss-btn-outline ss-btn-sm">
                    Apply Coupon
                  </button>
                </form>
                {couponMsg && <p style={{ fontSize: '0.88rem', color: isCouponApplied ? 'var(--ss-success)' : 'var(--ss-error)' }}>{couponMsg}</p>}

                <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal</span>
                    <strong>{formatINR(subtotal)}</strong>
                  </div>
                  {isCouponApplied && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ss-success)' }}>
                      <span>Discount ({expectedCoupon})</span>
                      <strong>-{formatINR(discountAmount)}</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', paddingTop: 10, borderTop: '1px solid var(--ss-border)' }}>
                    <strong>Total</strong>
                    <strong>{formatINR(total)}</strong>
                  </div>
                </div>

                <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <Link to="/shop" className="ss-btn ss-btn-outline">
                    Continue Shopping
                  </Link>
                  <Link to="/checkout" className="ss-btn ss-btn-primary">
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
