import { useEffect, useState } from 'react';
import { FormField, FormFeedback, HoneypotField } from '../FormField.jsx';
import { useFormSubmission } from '../../hooks/useFormSubmission.js';
import { validateCommonContact } from '../../utils/validators.js';

const INITIAL_STATE = {
  product_id: '0',
  full_name: '',
  phone: '',
  email: '',
  quantity: 1,
  delivery_address: '',
  coupon_code: '',
  ss_hp_website: '',
};

export default function ProductEnquiryForm({ products = [], selectedProductId = '0' }) {
  const [form, setForm] = useState({ ...INITIAL_STATE, product_id: String(selectedProductId || '0') });
  const { submitting, fieldErrors, feedback, clearFieldError, submit } = useFormSubmission();

  useEffect(() => {
    if (selectedProductId) {
      setForm((prev) => ({ ...prev, product_id: String(selectedProductId) }));
    }
  }, [selectedProductId]);

  function handleChange(e) {
    const { name, value } = e.target;
    clearFieldError(name);
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(data) {
    const errors = validateCommonContact(data);
    if (!String(data.delivery_address || '').trim()) errors.delivery_address = 'This field is required.';
    if (Number(data.quantity) < 1) errors.quantity = 'Value must be at least 1.';
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await submit({ submission_type: 'product_enquiry', ...form }, validate);
    if (ok) setForm(INITIAL_STATE);
  }

  return (
    <div className="ss-form-card">
      <div className="ss-form-header">
        <h3>Product Booking &amp; Enquiry Form</h3>
        <p>Have a question or wish to place an offline/bulk product booking enquiry? Submit your details below.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <HoneypotField value={form.ss_hp_website} onChange={handleChange} idSuffix="product" />
        <FormFeedback feedback={feedback} />

        <div className="ss-form-grid">
          <FormField id="ss-product-select" label="Select Product" fullWidth>
            <select id="ss-product-select" name="product_id" value={form.product_id} onChange={handleChange}>
              <option value="0">General Store Enquiry / Select Product</option>
              {products.map((prod) => (
                <option key={prod.id} value={String(prod.id)}>
                  {prod.name}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="ss-prod-name" label="Full Name" required error={fieldErrors.full_name}>
            <input type="text" id="ss-prod-name" name="full_name" value={form.full_name} onChange={handleChange} className={fieldErrors.full_name ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-prod-phone" label="Phone Number" required error={fieldErrors.phone}>
            <input type="tel" id="ss-prod-phone" name="phone" value={form.phone} onChange={handleChange} className={fieldErrors.phone ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-prod-email" label="Email" required error={fieldErrors.email}>
            <input type="email" id="ss-prod-email" name="email" value={form.email} onChange={handleChange} className={fieldErrors.email ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-prod-qty" label="Quantity" required error={fieldErrors.quantity}>
            <input type="number" id="ss-prod-qty" name="quantity" min="1" value={form.quantity} onChange={handleChange} className={fieldErrors.quantity ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-prod-address" label="Delivery Address" required fullWidth error={fieldErrors.delivery_address}>
            <textarea id="ss-prod-address" name="delivery_address" rows="3" value={form.delivery_address} onChange={handleChange} className={fieldErrors.delivery_address ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-prod-coupon" label="Coupon Code (Optional)" fullWidth>
            <input type="text" id="ss-prod-coupon" name="coupon_code" value={form.coupon_code} onChange={handleChange} placeholder="e.g. SHIVA10" />
          </FormField>
        </div>

        <div className="ss-form-submit-row">
          <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Product Enquiry'}
          </button>
        </div>
      </form>
    </div>
  );
}
