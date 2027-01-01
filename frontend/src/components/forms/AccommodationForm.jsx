import { useEffect, useState } from 'react';
import { FormField, FormFeedback, HoneypotField } from '../FormField.jsx';
import { useFormSubmission } from '../../hooks/useFormSubmission.js';
import { validateCommonContact } from '../../utils/validators.js';

const INITIAL_STATE = {
  room_category: 'Room Category 1',
  full_name: '',
  phone: '',
  email: '',
  check_in_date: '',
  check_out_date: '',
  adults_count: 1,
  children_count: 0,
  food_preference: false,
  special_requests: '',
  ss_hp_website: '',
};

export default function AccommodationForm({ rooms = [], selectedRoom = '' }) {
  const [form, setForm] = useState({
    ...INITIAL_STATE,
    room_category: selectedRoom || rooms[0]?.title || 'Room Category 1',
  });
  const { submitting, fieldErrors, feedback, clearFieldError, submit } = useFormSubmission();

  useEffect(() => {
    if (selectedRoom) {
      setForm((prev) => ({ ...prev, room_category: selectedRoom }));
    } else if (rooms.length > 0 && !form.room_category) {
      setForm((prev) => ({ ...prev, room_category: rooms[0].title }));
    }
  }, [selectedRoom, rooms, form.room_category]);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    clearFieldError(name);
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function validate(data) {
    const errors = validateCommonContact(data);
    if (!data.check_in_date) errors.check_in_date = 'This field is required.';
    if (!data.check_out_date) errors.check_out_date = 'This field is required.';
    if (data.check_in_date && data.check_out_date && data.check_out_date <= data.check_in_date) {
      errors.check_out_date = 'Check-out date must be after check-in date.';
    }
    if (Number(data.adults_count) < 1) errors.adults_count = 'Value must be at least 1.';
    return errors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await submit({ submission_type: 'accommodation', ...form }, validate);
    if (ok) setForm({ ...INITIAL_STATE, room_category: rooms[0]?.title || 'Room Category 1' });
  }

  return (
    <div className="ss-form-card">
      <div className="ss-form-header">
        <h3>Shiva Sadhana Guest House — Booking Form</h3>
        <p>Request your stay dates and room preference. Our hospitality team will confirm availability.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <HoneypotField value={form.ss_hp_website} onChange={handleChange} idSuffix="accommodation" />
        <FormFeedback feedback={feedback} />

        <div className="ss-form-grid">
          <FormField id="ss-room-select" label="Preferred Room Category" fullWidth>
            <select id="ss-room-select" name="room_category" value={form.room_category} onChange={handleChange}>
              {(rooms.length > 0 ? rooms : [{ id: 1, title: 'Room Category 1' }, { id: 2, title: 'Room Category 2' }, { id: 3, title: 'Room Category 3' }, { id: 4, title: 'Room Category 4' }]).map((room) => (
                <option key={room.id} value={room.title}>
                  {room.title}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="ss-acc-name" label="Full Name" required error={fieldErrors.full_name}>
            <input type="text" id="ss-acc-name" name="full_name" value={form.full_name} onChange={handleChange} className={fieldErrors.full_name ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-acc-phone" label="Phone Number" required error={fieldErrors.phone}>
            <input type="tel" id="ss-acc-phone" name="phone" value={form.phone} onChange={handleChange} className={fieldErrors.phone ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-acc-email" label="Email" required fullWidth error={fieldErrors.email}>
            <input type="email" id="ss-acc-email" name="email" value={form.email} onChange={handleChange} className={fieldErrors.email ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-acc-checkin" label="Check-in Date" required error={fieldErrors.check_in_date}>
            <input type="date" id="ss-acc-checkin" name="check_in_date" value={form.check_in_date} onChange={handleChange} className={fieldErrors.check_in_date ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-acc-checkout" label="Check-out Date" required error={fieldErrors.check_out_date}>
            <input type="date" id="ss-acc-checkout" name="check_out_date" value={form.check_out_date} onChange={handleChange} className={fieldErrors.check_out_date ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-acc-adults" label="Number of Adults" required error={fieldErrors.adults_count}>
            <input type="number" id="ss-acc-adults" name="adults_count" min="1" value={form.adults_count} onChange={handleChange} className={fieldErrors.adults_count ? 'is-invalid' : ''} />
          </FormField>

          <FormField id="ss-acc-children" label="Number of Children">
            <input type="number" id="ss-acc-children" name="children_count" min="0" value={form.children_count} onChange={handleChange} />
          </FormField>

          <div className="ss-field ss-field-full">
            <label className="ss-choice-item">
              <span className="ss-choice-left">
                <input type="checkbox" name="food_preference" checked={form.food_preference} onChange={handleChange} />
                <span>Food Preference — Request Satvik / Guest House Meals</span>
              </span>
            </label>
          </div>

          <FormField id="ss-acc-requests" label="Special Requests" fullWidth>
            <textarea id="ss-acc-requests" name="special_requests" rows="3" value={form.special_requests} onChange={handleChange} />
          </FormField>
        </div>

        <div className="ss-form-submit-row">
          <button type="submit" className="ss-btn ss-btn-primary" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Book Now'}
          </button>
        </div>
      </form>
    </div>
  );
}
