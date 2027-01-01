import { useState } from 'react';
import { FormField, FormFeedback, HoneypotField } from '../FormField.jsx';
import { useFormSubmission } from '../../hooks/useFormSubmission.js';
import { validateCommonContact } from '../../utils/validators.js';

const INITIAL_STATE = {
  full_name: '',
  phone: '',
  email: '',
  preferred_dates: '',
  retreat_notes: '',
  ss_hp_website: '',
};

export default function RetreatEnquiryForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const { submitting, fieldErrors, feedback, clearFieldError, submit } = useFormSubmission();

  function handleChange(e) {
    const { name, value } = e.target;
    clearFieldError(name);
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await submit({ submission_type: 'retreat_enquiry', ...form }, validateCommonContact);
    if (ok) setForm(INITIAL_STATE);
  }

  return (
    <div className="ss-form-card">
      <div className="ss-form-header">
        <h3>Meditation Retreat Enquiry</h3>
        <p>Connect with our retreat coordinators to receive upcoming retreat dates and details.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <HoneypotField value={form.ss_hp_website} onChange={handleChange} idSuffix="retreat" />
        <FormFeedback feedback={feedback} />

        <div className="ss-form-grid">
          <FormField id="ss-ret-name" label="Full Name" required error={fieldErrors.full_name}>
            <input type="text" id="ss-ret-name" name="full_name" value={form.full_name} onChange={handleChange} className={fieldErrors.full_name ? 'is-invalid' : ''} />
          </FormField>
          <FormField id="ss-ret-phone" label="Phone Number" required error={fieldErrors.phone}>
            <input type="tel" id="ss-ret-phone" name="phone" value={form.phone} onChange={handleChange} className={fieldErrors.phone ? 'is-invalid' : ''} />
          </FormField>
          <FormField id="ss-ret-email" label="Email Address" required error={fieldErrors.email}>
            <input type="email" id="ss-ret-email" name="email" value={form.email} onChange={handleChange} className={fieldErrors.email ? 'is-invalid' : ''} />
          </FormField>
          <FormField id="ss-ret-dates" label="Preferred Month / Dates">
            <input type="text" id="ss-ret-dates" name="preferred_dates" value={form.preferred_dates} onChange={handleChange} />
          </FormField>
          <FormField id="ss-ret-notes" label="Questions or Retreat Preferences" fullWidth>
            <textarea id="ss-ret-notes" name="retreat_notes" rows="3" value={form.retreat_notes} onChange={handleChange} />
          </FormField>
        </div>

        <div className="ss-form-submit-row">
          <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Request Retreat Information'}
          </button>
        </div>
      </form>
    </div>
  );
}
