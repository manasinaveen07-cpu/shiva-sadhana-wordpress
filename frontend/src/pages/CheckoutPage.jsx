import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import { FormField, FormFeedback } from '../components/FormField.jsx';
import { useAppContext } from '../context/CartContext.jsx';
import { orderService } from '../services/orderService.js';
import { formatINR } from '../utils/formatters.js';
import { isValidEmail, isValidPhone } from '../utils/validators.js';

export default function CheckoutPage() {
  const { cart, subtotal, couponCode, isCouponApplied, discountAmount, total, clearCart } = useAppContext();
  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    shipping_address: '',
  });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.customer_name.trim()) errs.customer_name = 'Full Name is required.';
    if (!isValidEmail(form.customer_email)) errs.customer_email = 'Please provide a valid email address.';
    if (!isValidPhone(form.customer_phone)) errs.customer_phone = 'Please provide a valid phone number.';
    if (!form.shipping_address.trim()) errs.shipping_address = 'Shipping Address is required.';
    if (cart.length === 0) errs.items = 'Your cart is empty.';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setFeedback({ type: 'error', message: 'Please correct the highlighted checkout fields.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await orderService.createOrder({
        ...form,
        coupon_code: couponCode,
        items: cart,
      });
      clearCart();
      setFeedback({ type: 'success', message: res.data.message });
    } catch (err) {
      setErrors(err.fields || {});
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main id="primary" role="main">
      <PageHero eyebrow="Order Confirmation" title="Checkout" />

      <section className="ss-section">
        <div className="ss-container ss-container-narrow">
          <FormFeedback feedback={feedback} />

          {cart.length === 0 && !feedback?.type === 'success' ? (
            <div className="ss-form-card" style={{ textAlign: 'center' }}>
              <p>Your cart is empty.</p>
              <Link to="/shop" className="ss-btn ss-btn-primary">
                Go to Shop
              </Link>
            </div>
          ) : (
            <div className="ss-form-card">
              <form onSubmit={handleSubmit} noValidate>
                <div className="ss-form-grid">
                  <FormField id="ss-co-name" label="Full Name" required error={errors.customer_name}>
                    <input type="text" id="ss-co-name" name="customer_name" value={form.customer_name} onChange={handleChange} />
                  </FormField>
                  <FormField id="ss-co-phone" label="Phone Number" required error={errors.customer_phone}>
                    <input type="tel" id="ss-co-phone" name="customer_phone" value={form.customer_phone} onChange={handleChange} />
                  </FormField>
                  <FormField id="ss-co-email" label="Email Address" required fullWidth error={errors.customer_email}>
                    <input type="email" id="ss-co-email" name="customer_email" value={form.customer_email} onChange={handleChange} />
                  </FormField>
                  <FormField id="ss-co-addr" label="Shipping Address" required fullWidth error={errors.shipping_address}>
                    <textarea id="ss-co-addr" name="shipping_address" rows="3" value={form.shipping_address} onChange={handleChange} />
                  </FormField>
                </div>

                <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--ss-border)' }}>
                  <p>
                    <strong>Subtotal:</strong> {formatINR(subtotal)}
                    {isCouponApplied && <> &middot; <strong>Discount:</strong> -{formatINR(discountAmount)}</>}
                    {' '}&middot; <strong>Payable Total:</strong> {formatINR(total)}
                  </p>
                </div>

                <div className="ss-checkout-razorpay-note" role="note">
                  <strong>Payment Gateway Notice:</strong> Online payment processing via Razorpay will be activated by the Shiva Sadhana team prior to launch. No live payment gateway is active yet.
                </div>

                <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting || cart.length === 0}>
                  {submitting ? 'Placing Order...' : 'Place Order Request'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
