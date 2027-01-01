import { useEffect, useState } from 'react';
import { FormField, FormFeedback, HoneypotField } from '../FormField.jsx';
import { useFormSubmission } from '../../hooks/useFormSubmission.js';
import { validateCommonContact } from '../../utils/validators.js';

const INITIAL_STATE = {
  package_name: 'Varanasi, Prayagraj, Ayodhya & Sarnath Combo Tour',
  full_name: '',
  phone: '',
  email: '',
  nationality: '',
  travel_dates: '',
  travelers_count: 1,
  coupon_code: '',
  ss_hp_website: '',
};

export default function TravelEnquiryForm({ packages = [], selectedPackage = '' }) {
  const varanasiPkg = packages.find((p) => p.scope === 'varanasi');
  const defaultPkgName = varanasiPkg?.title || INITIAL_STATE.package_name;

  const [form, setForm] = useState({
    ...INITIAL_STATE,
    package_name: selectedPackage || defaultPkgName,
  });
  const { submitting, fieldErrors, feedback, clearFieldError, submit } = useFormSubmission();

  useEffect(() => {
    if (selectedPackage) {
      setForm((prev) => ({ ...prev, package_name: selectedPackage }));
    }
  }, [selectedPackage]);

  function handleChange(e) {
    const { name, value } = e.target;
    clearFieldError(name);
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(data) {
    const errors = validateCommonContact(data);
    if (!String(data.nationality || '').trim()) errors.nationality = 'This field is required.';
    if (!String(data.travel_dates || '').trim()) errors.travel_dates = 'This field is required.';
    if (Number(data.travelers_count) < 1) errors.travelers_count = 'Value must be at least 1.';
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await submit({ submission_type: 'travel_enquiry', ...form }, validate);
    if (ok) setForm(INITIAL_STATE);
  }

  return (
    <div className="ss-form-card">
      <div className="ss-form-header">
        <h3>Travel Enquiry Form</h3>
        <p>Share your preferred sacred journey and travel preferences.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <HoneypotField value={form.ss_hp_website} onChange={handleChange} idSuffix="travel" />
        <FormFeedback feedback={feedback} />

        <div className="ss-form-grid">
          <FormField id="ss-travel-package-select" label="Package / Destination of Interest" fullWidth>
            <select id="ss-travel-package-select" name="package_name" value={form.package_name} onChange={handleChange}>
              <option value={defaultPkgName}>{defaultPkgName}</option>
              {packages
                .filter((pkg) => pkg.scope !== 'varanasi')
                .map((pkg) => (
                  <option key={pkg.id} value={pkg.country || pkg.title}>
                    {pkg.country || pkg.title}
                  </option>
                ))}
            </select>
          </FormField>

          <FormField id="ss-travel-name" label="Full Name" required error={fieldErrors.full_name}>
            <input type="text" id="ss-travel-name" name="full_name" value={form.full_name} onChange={handleChange} className={fieldErrors.full_name ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-travel-phone" label="Phone Number" required error={fieldErrors.phone}>
            <input type="tel" id="ss-travel-phone" name="phone" value={form.phone} onChange={handleChange} className={fieldErrors.phone ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-travel-email" label="Email Address" required error={fieldErrors.email}>
            <input type="email" id="ss-travel-email" name="email" value={form.email} onChange={handleChange} className={fieldErrors.email ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-travel-nationality" label="Nationality" required error={fieldErrors.nationality}>
            <input type="text" id="ss-travel-nationality" name="nationality" value={form.nationality} onChange={handleChange} className={fieldErrors.nationality ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-travel-dates" label="Travel Dates" required error={fieldErrors.travel_dates}>
            <input type="text" id="ss-travel-dates" name="travel_dates" value={form.travel_dates} onChange={handleChange} placeholder="e.g. Oct 12 – Oct 18, 2026" className={fieldErrors.travel_dates ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-travel-count" label="Number of Travelers" required error={fieldErrors.travelers_count}>
            <input type="number" id="ss-travel-count" name="travelers_count" min="1" value={form.travelers_count} onChange={handleChange} className={fieldErrors.travelers_count ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-travel-coupon" label="Coupon Code (Optional)" fullWidth>
            <input type="text" id="ss-travel-coupon" name="coupon_code" value={form.coupon_code} onChange={handleChange} placeholder="Optional" />
          </FormField>
        </div>

        <div className="ss-form-note">Dates are tentative; our team will contact you shortly.</div>

        <div className="ss-form-submit-row">
          <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Travel Enquiry'}
          </button>
        </div>
      </form>
    </div>
  );
}
