import crypto from 'node:crypto';

export function generateReferenceCode(prefix = 'SS') {
  const token = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `${prefix}-${token}`;
}
