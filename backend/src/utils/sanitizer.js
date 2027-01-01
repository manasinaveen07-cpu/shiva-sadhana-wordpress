export function cleanText(val) {
  return typeof val === 'string' ? val.trim() : '';
}

export function cleanInt(val, fallback = 0) {
  const num = Number.parseInt(val, 10);
  return Number.isFinite(num) ? num : fallback;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanText(email));
}

export function isValidPhone(phone) {
  const trimmed = cleanText(phone);
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(trimmed);
}

export function isValidIsoDate(dateStr) {
  const trimmed = cleanText(dateStr);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return false;
  const [y, m, d] = trimmed.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

export function currentMysqlTimestamp() {
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}
