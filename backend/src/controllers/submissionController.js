import { CatalogModel } from '../models/catalogModel.js';
import { SubmissionModel } from '../models/submissionModel.js';
import { validateSubmission } from '../validators/submissionValidator.js';
import { buildNotificationPreview } from '../services/notificationService.js';
import { SUBMISSION_LABELS } from '../config/constants.js';

const SUCCESS_MESSAGES = {
  product_enquiry: (ref) => `Thank you! Your product enquiry has been received (Reference: ${ref}). Our team will contact you shortly.`,
  travel_enquiry: (ref) => `Thank you! Your travel enquiry has been submitted (Reference: ${ref}). Remember, dates are tentative and our team will contact you shortly.`,
  shraddha_kriya: (ref) => `Thank you! Your Shraddha Kriya booking request has been recorded (Reference: ${ref}). A confirmation has been generated for you.`,
  accommodation: (ref) => `Thank you! Your Shiva Sadhana Guest House booking request has been received (Reference: ${ref}). Our team will confirm availability shortly.`,
  sadhana_squad: (ref) => `Welcome! Your Sadhana Squad application has been received (Reference: ${ref}). Our partnerships team will review and get in touch.`,
  retreat_enquiry: (ref) => `Thank you! Your Meditation Retreat enquiry has been received (Reference: ${ref}). Our team will reach out shortly.`,
};

export function createSubmission(req, res) {
  const rates = CatalogModel.getShraddhaRates();
  const validation = validateSubmission(req.body, {
    rates,
    productResolver: (id) => CatalogModel.getProductById(id),
  });

  if (!validation.ok) {
    return res.status(validation.status).json({
      success: false,
      message: validation.message,
      fields: validation.fields,
    });
  }

  const { submissionType, fullName, phone, email, calculatedTotal, payload } = validation.data;
  const saved = SubmissionModel.insert({
    submissionType,
    fullName,
    phone,
    email,
    calculatedTotal,
    payload,
    ipHash: req.ipHash || '',
  });

  const notification = buildNotificationPreview({
    formType: submissionType,
    referenceCode: saved.reference_code,
    fullName,
    phone,
    email,
    calculatedTotal,
    payload,
  });

  return res.status(201).json({
    success: true,
    data: {
      id: saved.id,
      reference_code: saved.reference_code,
      calculated_total: calculatedTotal,
      message: SUCCESS_MESSAGES[submissionType](saved.reference_code),
      notification,
    },
  });
}

export function trackSubmissionStatus(req, res) {
  const ref = String(req.query.ref || '').trim();
  if (!ref) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a reference code (e.g. SS-XXXXXXXX).',
    });
  }

  const record = SubmissionModel.getPublicStatusByRef(ref);
  if (!record) {
    return res.status(404).json({
      success: false,
      message: `No booking or enquiry found for reference code "${ref}".`,
    });
  }

  return res.json({
    success: true,
    data: {
      ...record,
      type_label: SUBMISSION_LABELS[record.submission_type] || record.submission_type,
    },
  });
}
