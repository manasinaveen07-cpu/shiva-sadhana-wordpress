import { SUBMISSION_LABELS } from '../config/constants.js';

export function buildNotificationPreview({ formType, referenceCode, fullName, phone, email, calculatedTotal, payload }) {
  const typeLabel = SUBMISSION_LABELS[formType] || formType;
  return {
    adminSubject: `[Shiva Sadhana] New ${typeLabel} (${referenceCode})`,
    customerSubject: `Shiva Sadhana Confirmation — ${typeLabel} (${referenceCode})`,
    recipient: email,
    summary: {
      referenceCode,
      typeLabel,
      fullName,
      phone,
      email,
      calculatedTotal,
      payload,
    },
  };
}
