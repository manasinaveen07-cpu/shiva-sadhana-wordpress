import { useState } from 'react';
import { FormField, FormFeedback, HoneypotField } from '../FormField.jsx';
import { useFormSubmission } from '../../hooks/useFormSubmission.js';
import { validateCommonContact } from '../../utils/validators.js';

const CONTENT_CATEGORIES = [
  'Travel',
  'Spirituality',
  'Food & Lifestyle',
  'Health & Wellness',
  'Fashion',
  'Other',
];

const INITIAL_STATE = {
  full_name: '',
  phone: '',
  email: '',
  city_country: '',
  instagram_handle: '',
  youtube_url: '',
  other_platforms: '',
  content_categories: [],
  other_category_detail: '',
  additional_message: '',
  ss_hp_website: '',
};

export default function SadhanaSquadForm() {
  const [form, setForm] = useState(INITIAL_STATE);
  const { submitting, fieldErrors, feedback, clearFieldError, submit } = useFormSubmission();

  function handleChange(e) {
    const { name, value } = e.target;
    clearFieldError(name);
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function toggleCategory(cat) {
    clearFieldError('content_categories');
    setForm((prev) => {
      const exists = prev.content_categories.includes(cat);
      const content_categories = exists
        ? prev.content_categories.filter((c) => c !== cat)
        : [...prev.content_categories, cat];
      return { ...prev, content_categories };
    });
  }

  function validate(data) {
    const errors = validateCommonContact(data);
    if (!String(data.city_country || '').trim()) errors.city_country = 'This field is required.';
    if (!data.content_categories || data.content_categories.length === 0) {
      errors.content_categories = 'Please select at least one content category.';
    }
    if (data.content_categories?.includes('Other') && !String(data.other_category_detail || '').trim()) {
      errors.other_category_detail = 'Please specify the other content category.';
    }
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await submit({ submission_type: 'sadhana_squad', ...form }, validate);
    if (ok) setForm(INITIAL_STATE);
  }

  return (
    <div className="ss-form-card">
      <div className="ss-form-header">
        <h3>Influencer &amp; Creator Application</h3>
        <p>Collaborate with Shiva Sadhana to share authentic spiritual journeys and mindful living.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <HoneypotField value={form.ss_hp_website} onChange={handleChange} idSuffix="squad" />
        <FormFeedback feedback={feedback} />

        <div className="ss-form-section">
          <h4 className="ss-form-section-title">Personal Details</h4>
          <div className="ss-form-grid">
            <FormField id="ss-sq-name" label="Full Name" required error={fieldErrors.full_name}>
              <input type="text" id="ss-sq-name" name="full_name" value={form.full_name} onChange={handleChange} className={fieldErrors.full_name ? 'is-invalid' : ''} />
            </FormField>
            <FormField id="ss-sq-phone" label="Phone Number" required error={fieldErrors.phone}>
              <input type="tel" id="ss-sq-phone" name="phone" value={form.phone} onChange={handleChange} className={fieldErrors.phone ? 'is-invalid' : ''} />
            </FormField>
            <FormField id="ss-sq-email" label="Email" required error={fieldErrors.email}>
              <input type="email" id="ss-sq-email" name="email" value={form.email} onChange={handleChange} className={fieldErrors.email ? 'is-invalid' : ''} />
            </FormField>
            <FormField id="ss-sq-city" label="City & Country" required error={fieldErrors.city_country}>
              <input type="text" id="ss-sq-city" name="city_country" value={form.city_country} onChange={handleChange} className={fieldErrors.city_country ? 'is-invalid' : ''} />
            </FormField>
          </div>
        </div>

        <div className="ss-form-section">
          <h4 className="ss-form-section-title">Social Media Profiles</h4>
          <div className="ss-form-grid">
            <FormField id="ss-sq-ig" label="Instagram Handle">
              <input type="text" id="ss-sq-ig" name="instagram_handle" value={form.instagram_handle} onChange={handleChange} placeholder="@yourhandle" />
            </FormField>
            <FormField id="ss-sq-yt" label="YouTube Channel Link">
              <input type="url" id="ss-sq-yt" name="youtube_url" value={form.youtube_url} onChange={handleChange} placeholder="https://youtube.com/@..." />
            </FormField>
            <FormField id="ss-sq-other" label="Other Platforms" fullWidth>
              <input type="text" id="ss-sq-other" name="other_platforms" value={form.other_platforms} onChange={handleChange} placeholder="Blog, Podcast, LinkedIn, etc." />
            </FormField>
          </div>
        </div>

        <div className="ss-form-section">
          <h4 className="ss-form-section-title">
            Category of Content <span className="ss-req">*</span>
          </h4>
          <div className="ss-choice-grid">
            {CONTENT_CATEGORIES.map((cat) => (
              <label className="ss-choice-item" key={cat}>
                <span className="ss-choice-left">
                  <input
                    type="checkbox"
                    checked={form.content_categories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <span>{cat}</span>
                </span>
              </label>
            ))}
          </div>
          {fieldErrors.content_categories && (
            <span className="ss-field-error" style={{ display: 'block', marginTop: 8 }}>
              {fieldErrors.content_categories}
            </span>
          )}
          {form.content_categories.includes('Other') && (
            <div className={`ss-field ss-other-specify-wrap is-visible${fieldErrors.other_category_detail ? ' has-error' : ''}`}>
              <label htmlFor="ss-sq-other-cat">
                Other (please specify) <span className="ss-req">*</span>
              </label>
              <input
                type="text"
                id="ss-sq-other-cat"
                name="other_category_detail"
                value={form.other_category_detail}
                onChange={handleChange}
                placeholder="Specify your content category"
                className={fieldErrors.other_category_detail ? 'is-invalid' : ''}
              />
              {fieldErrors.other_category_detail && <span className="ss-field-error">{fieldErrors.other_category_detail}</span>}
            </div>
          )}
        </div>

        <div className="ss-form-section">
          <h4 className="ss-form-section-title">Additional Message</h4>
          <FormField id="ss-sq-msg" label="Additional Message / Notes">
            <textarea id="ss-sq-msg" name="additional_message" rows="4" value={form.additional_message} onChange={handleChange} />
          </FormField>
        </div>

        <div className="ss-form-submit-row">
          <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Join the Sadhana Squad'}
          </button>
        </div>
      </form>
    </div>
  );
}
