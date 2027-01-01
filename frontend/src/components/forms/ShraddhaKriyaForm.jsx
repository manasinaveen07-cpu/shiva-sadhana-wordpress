import { useMemo, useState } from 'react';
import { FormField, FormFeedback, HoneypotField } from '../FormField.jsx';
import { useFormSubmission } from '../../hooks/useFormSubmission.js';
import { useAppContext } from '../../context/CartContext.jsx';
import { validateCommonContact } from '../../utils/validators.js';
import { formatINR } from '../../utils/formatters.js';

const INITIAL_STATE = {
  full_name: '',
  phone: '',
  email: '',
  city_state: '',
  deceased_name: '',
  relation: '',
  gotra: '',
  date_of_demise: '',
  tithi_nakshatra: '',
  services: [],
  other_service_detail: '',
  preferred_date: '',
  food_arrangement: 'no',
  additional_notes: '',
  ss_hp_website: '',
};

export default function ShraddhaKriyaForm() {
  const { siteConfig } = useAppContext();
  const rates = siteConfig.shraddhaRates || {};
  const foodEnabled = Boolean(Number(rates.enable_food_pricing));

  const [form, setForm] = useState(INITIAL_STATE);
  const { submitting, fieldErrors, feedback, clearFieldError, submit } = useFormSubmission();

  const serviceOptions = useMemo(
    () => [
      { key: 'asthi_visarjan', label: 'Asthi Visarjan', price: Number(rates.asthi_visarjan ?? 1500), hasPrice: true },
      { key: 'brahmin_bhojan_5', label: '5 Brahmin Bhojan', price: Number(rates.brahmin_bhojan_5 ?? 4000), hasPrice: true },
      { key: 'gau_daan', label: 'Gau Daan', price: Number(rates.gau_daan ?? 1500), hasPrice: true },
      { key: 'pind_daan', label: 'Pind Daan', price: 0, hasPrice: false },
      { key: 'accommodation_assistance', label: 'Accommodation Assistance', price: 0, hasPrice: false },
      { key: 'other', label: 'Other – Please specify', price: 0, hasPrice: false },
    ],
    [rates]
  );

  const calculation = useMemo(() => {
    let total = 0;
    const lines = [];

    for (const opt of serviceOptions) {
      if (!form.services.includes(opt.key)) continue;
      if (opt.hasPrice && opt.price > 0) {
        total += opt.price;
        lines.push({ label: opt.key === 'other' ? 'Other Service' : opt.label, amountText: formatINR(opt.price), muted: false });
      } else {
        lines.push({ label: opt.key === 'other' ? 'Other Service' : opt.label, amountText: 'Rate on confirmation', muted: true });
      }
    }

    if (form.food_arrangement !== 'no') {
      const foodLabel =
        form.food_arrangement === 'yes_traditional_bhojan' ? 'Traditional Brahmin Bhojan' : 'Only Bhojan for family attending';
      const foodPrice =
        foodEnabled
          ? Number(form.food_arrangement === 'yes_traditional_bhojan' ? rates.food_traditional || 0 : rates.food_family_only || 0)
          : 0;
      if (foodPrice > 0) {
        total += foodPrice;
        lines.push({ label: `Food: ${foodLabel}`, amountText: formatINR(foodPrice), muted: false });
      } else {
        lines.push({ label: `Food: ${foodLabel}`, amountText: 'Rate pending client confirmation', muted: true });
      }
    }

    return { total, lines };
  }, [form.services, form.food_arrangement, serviceOptions, foodEnabled, rates]);

  function handleChange(e) {
    const { name, value } = e.target;
    clearFieldError(name);
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleServiceToggle(key) {
    clearFieldError('services');
    setForm((prev) => {
      const exists = prev.services.includes(key);
      const services = exists ? prev.services.filter((s) => s !== key) : [...prev.services, key];
      return { ...prev, services };
    });
  }

  function validate(data) {
    const errors = validateCommonContact(data);
    if (!String(data.city_state || '').trim()) errors.city_state = 'This field is required.';
    if (!String(data.deceased_name || '').trim()) errors.deceased_name = 'This field is required.';
    if (!String(data.relation || '').trim()) errors.relation = 'This field is required.';
    if (!String(data.date_of_demise || '').trim()) errors.date_of_demise = 'This field is required.';
    if (!String(data.preferred_date || '').trim()) errors.preferred_date = 'This field is required.';
    if (!data.services || data.services.length === 0) errors.services = 'Please select at least one Shraddha Kriya service.';
    if (data.services?.includes('other') && !String(data.other_service_detail || '').trim()) {
      errors.other_service_detail = 'Please specify the other service.';
    }
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await submit({ submission_type: 'shraddha_kriya', ...form }, validate);
    if (ok) setForm(INITIAL_STATE);
  }

  return (
    <div className="ss-shraddha-layout">
      <div className="ss-form-card">
        <div className="ss-form-header">
          <h2>Shraddha Kriya Booking Form</h2>
          <p>Complete Sections A through F below. Your estimated total updates automatically in Section G.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <HoneypotField value={form.ss_hp_website} onChange={handleChange} idSuffix="shraddha" />
          <FormFeedback feedback={feedback} />

          {/* SECTION A */}
          <div className="ss-form-section">
            <h3 className="ss-form-section-title">
              <span className="ss-section-badge">Section A</span>
              Personal Details
            </h3>
            <div className="ss-form-grid">
              <FormField id="ss-sk-name" label="Full Name" required error={fieldErrors.full_name}>
                <input type="text" id="ss-sk-name" name="full_name" value={form.full_name} onChange={handleChange} className={fieldErrors.full_name ? 'is-invalid' : ''} />
              </FormField>
              <FormField id="ss-sk-phone" label="Phone Number" required error={fieldErrors.phone}>
                <input type="tel" id="ss-sk-phone" name="phone" value={form.phone} onChange={handleChange} className={fieldErrors.phone ? 'is-invalid' : ''} />
              </FormField>
              <FormField id="ss-sk-email" label="Email Address" required error={fieldErrors.email}>
                <input type="email" id="ss-sk-email" name="email" value={form.email} onChange={handleChange} className={fieldErrors.email ? 'is-invalid' : ''} />
              </FormField>
              <FormField id="ss-sk-city" label="City & State" required error={fieldErrors.city_state}>
                <input type="text" id="ss-sk-city" name="city_state" value={form.city_state} onChange={handleChange} className={fieldErrors.city_state ? 'is-invalid' : ''} />
              </FormField>
            </div>
          </div>

          {/* SECTION B */}
          <div className="ss-form-section">
            <h3 className="ss-form-section-title">
              <span className="ss-section-badge">Section B</span>
              Details of the Deceased
            </h3>
            <div className="ss-form-grid">
              <FormField id="ss-sk-deceased" label="Name of the Deceased" required error={fieldErrors.deceased_name}>
                <input type="text" id="ss-sk-deceased" name="deceased_name" value={form.deceased_name} onChange={handleChange} className={fieldErrors.deceased_name ? 'is-invalid' : ''} />
              </FormField>
              <FormField id="ss-sk-relation" label="Relation with You" required error={fieldErrors.relation}>
                <input type="text" id="ss-sk-relation" name="relation" value={form.relation} onChange={handleChange} className={fieldErrors.relation ? 'is-invalid' : ''} />
              </FormField>
              <FormField id="ss-sk-gotra" label="Gotra (if known)">
                <input type="text" id="ss-sk-gotra" name="gotra" value={form.gotra} onChange={handleChange} />
              </FormField>
              <FormField id="ss-sk-demise" label="Date of Demise" required error={fieldErrors.date_of_demise}>
                <input type="date" id="ss-sk-demise" name="date_of_demise" value={form.date_of_demise} onChange={handleChange} className={fieldErrors.date_of_demise ? 'is-invalid' : ''} />
              </FormField>
              <FormField id="ss-sk-tithi" label="Tithi / Nakshatra (if known)" fullWidth>
                <input type="text" id="ss-sk-tithi" name="tithi_nakshatra" value={form.tithi_nakshatra} onChange={handleChange} />
              </FormField>
            </div>
          </div>

          {/* SECTION C */}
          <div className="ss-form-section">
            <h3 className="ss-form-section-title">
              <span className="ss-section-badge">Section C</span>
              Shraddha Kriya Services
            </h3>
            <div className="ss-choice-stack">
              {serviceOptions.map((opt) => (
                <label className="ss-choice-item" key={opt.key}>
                  <span className="ss-choice-left">
                    <input
                      type="checkbox"
                      checked={form.services.includes(opt.key)}
                      onChange={() => handleServiceToggle(opt.key)}
                    />
                    <span>{opt.label}</span>
                  </span>
                  <span className="ss-choice-price">
                    {opt.hasPrice ? formatINR(opt.price) : 'On enquiry'}
                  </span>
                </label>
              ))}
            </div>
            {fieldErrors.services && (
              <span className="ss-field-error" style={{ display: 'block', marginTop: 8 }}>
                {fieldErrors.services}
              </span>
            )}

            {form.services.includes('other') && (
              <div className={`ss-field ss-other-specify-wrap is-visible${fieldErrors.other_service_detail ? ' has-error' : ''}`}>
                <label htmlFor="ss-sk-other-detail">
                  Please specify other Shraddha Kriya service <span className="ss-req">*</span>
                </label>
                <input
                  type="text"
                  id="ss-sk-other-detail"
                  name="other_service_detail"
                  value={form.other_service_detail}
                  onChange={handleChange}
                  placeholder="e.g. Pind Daan or custom ritual details"
                  className={fieldErrors.other_service_detail ? 'is-invalid' : ''}
                />
                {fieldErrors.other_service_detail && <span className="ss-field-error">{fieldErrors.other_service_detail}</span>}
              </div>
            )}
          </div>

          {/* SECTION D */}
          <div className="ss-form-section">
            <h3 className="ss-form-section-title">
              <span className="ss-section-badge">Section D</span>
              Preferred Date
            </h3>
            <FormField id="ss-sk-pref-date" label="Preferred Date for Kriya" required error={fieldErrors.preferred_date}>
              <input type="date" id="ss-sk-pref-date" name="preferred_date" value={form.preferred_date} onChange={handleChange} className={fieldErrors.preferred_date ? 'is-invalid' : ''} />
            </FormField>
          </div>

          {/* SECTION E */}
          <div className="ss-form-section">
            <h3 className="ss-form-section-title">
              <span className="ss-section-badge">Section E</span>
              Food Arrangement
            </h3>
            <div className="ss-choice-stack">
              <label className="ss-choice-item">
                <span className="ss-choice-left">
                  <input
                    type="radio"
                    name="food_arrangement"
                    value="yes_traditional_bhojan"
                    checked={form.food_arrangement === 'yes_traditional_bhojan'}
                    onChange={handleChange}
                  />
                  <span>Yes – Traditional Brahmin Bhojan</span>
                </span>
                <span className="ss-choice-price">
                  {foodEnabled && Number(rates.food_traditional) > 0 ? formatINR(rates.food_traditional) : 'Rate pending confirmation'}
                </span>
              </label>

              <label className="ss-choice-item">
                <span className="ss-choice-left">
                  <input
                    type="radio"
                    name="food_arrangement"
                    value="no"
                    checked={form.food_arrangement === 'no'}
                    onChange={handleChange}
                  />
                  <span>No</span>
                </span>
              </label>

              <label className="ss-choice-item">
                <span className="ss-choice-left">
                  <input
                    type="radio"
                    name="food_arrangement"
                    value="family_only"
                    checked={form.food_arrangement === 'family_only'}
                    onChange={handleChange}
                  />
                  <span>Only Bhojan for family attending</span>
                </span>
                <span className="ss-choice-price">
                  {foodEnabled && Number(rates.food_family_only) > 0 ? formatINR(rates.food_family_only) : 'Rate pending confirmation'}
                </span>
              </label>
            </div>
          </div>

          {/* SECTION F */}
          <div className="ss-form-section">
            <h3 className="ss-form-section-title">
              <span className="ss-section-badge">Section F</span>
              Additional Requests
            </h3>
            <FormField id="ss-sk-notes" label="Additional Notes / Requests">
              <textarea
                id="ss-sk-notes"
                name="additional_notes"
                rows="4"
                value={form.additional_notes}
                onChange={handleChange}
                placeholder="Any specific instructions, pandit language preference, or travel/accommodation requests..."
              />
            </FormField>
          </div>

          <div className="ss-form-submit-row">
            <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Book Now'}
            </button>
          </div>
        </form>
      </div>

      {/* SECTION G */}
      <aside className="ss-calc-summary" aria-label="Section G – Automatic Price Calculation">
        <span className="ss-section-badge">Section G</span>
        <h3 className="ss-calc-title" style={{ marginTop: 10 }}>
          Price Calculation Summary
        </h3>
        <p className="ss-calc-subtitle">Selected services &amp; transparent ritual pricing</p>

        <ul className="ss-calc-items">
          {calculation.lines.length === 0 ? (
            <li className="ss-calc-empty">Select services in Section C to view your estimated total.</li>
          ) : (
            calculation.lines.map((line, idx) => (
              <li key={idx}>
                <span>{line.label}</span>
                {line.muted ? <span style={{ color: 'var(--ss-muted)' }}>{line.amountText}</span> : <strong>{line.amountText}</strong>}
              </li>
            ))
          )}
        </ul>

        <div className="ss-calc-total-row">
          <span className="ss-calc-total-label">Total Selected Services</span>
          <span className="ss-calc-total-value">{formatINR(calculation.total)}</span>
        </div>

        <div className="ss-calc-disclaimer">
          Pricing for optional food arrangements, Pind Daan, accommodation, or custom requests is confirmed by our team prior to final scheduling.
        </div>
      </aside>
    </div>
  );
}
