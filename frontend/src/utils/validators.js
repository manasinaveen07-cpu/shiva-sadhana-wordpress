export function isValidEmail(val = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(val).trim());
}

export function isValidPhone(val = '') {
  const trimmed = String(val).trim();
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(trimmed);
}

export function validateCommonContact({ full_name, phone, email }) {
  const errors = {};
  if (!String(full_name || '').trim()) errors.full_name = 'This field is required.';
  if (!String(phone || '').trim()) {
    errors.phone = 'This field is required.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }
  if (!String(email || '').trim()) {
    errors.email = 'This field is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  return errors;
}
