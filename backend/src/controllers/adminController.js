import { CatalogModel } from '../models/catalogModel.js';
import { SubmissionModel } from '../models/submissionModel.js';
import { OrderModel } from '../models/orderModel.js';
import { formatSubmissionsCsv } from '../services/csvService.js';
import { DEFAULT_SHRADDHA_RATES, SUBMISSION_TYPES } from '../config/constants.js';

export function getAdminOverview(_req, res) {
  res.json({
    success: true,
    data: {
      counts: SubmissionModel.countsByType(),
      rates: CatalogModel.getShraddhaRates(),
      adminNotificationEmail: CatalogModel.getSetting('admin_notification_email', 'admin@shivasadhana.com'),
      ordersCount: OrderModel.listAll().length,
    },
  });
}

export function listSubmissions(req, res) {
  const { type = '', status = '', search = '', page = 1, perPage = 20 } = req.query;
  const result = SubmissionModel.query({
    submissionType: String(type || ''),
    status: String(status || ''),
    search: String(search || ''),
    page: Number(page) || 1,
    perPage: Number(perPage) || 20,
  });

  res.json({
    success: true,
    data: result,
  });
}

export function getSubmission(req, res) {
  const item = SubmissionModel.getById(req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Submission not found.' });
  }
  return res.json({ success: true, data: item });
}

export function updateSubmission(req, res) {
  const { status = 'new', admin_notes = '' } = req.body || {};
  const updated = SubmissionModel.updateStatusAndNotes(req.params.id, String(status), String(admin_notes));
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Submission not found.' });
  }
  return res.json({
    success: true,
    data: SubmissionModel.getById(req.params.id),
  });
}

export function exportSubmissionsCsv(req, res) {
  const type = String(req.query.type || '');
  if (type && !SUBMISSION_TYPES.includes(type)) {
    return res.status(400).json({ success: false, message: 'Invalid submission type.' });
  }

  const result = SubmissionModel.query({ submissionType: type, page: 1, perPage: 1000 });
  const csv = formatSubmissionsCsv(result.items);
  const dateStr = new Date().toISOString().slice(0, 10);

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="shiva-sadhana-${type || 'all'}-${dateStr}.csv"`);
  return res.send(csv);
}

export function updateSettings(req, res) {
  const { adminNotificationEmail, shraddhaRates } = req.body || {};

  if (typeof adminNotificationEmail === 'string' && adminNotificationEmail.includes('@')) {
    CatalogModel.setSetting('admin_notification_email', adminNotificationEmail.trim());
  }

  if (shraddhaRates && typeof shraddhaRates === 'object') {
    const current = CatalogModel.getShraddhaRates();
    const nextRates = {
      ...DEFAULT_SHRADDHA_RATES,
      ...current,
      asthi_visarjan: Math.max(0, Number(shraddhaRates.asthi_visarjan ?? current.asthi_visarjan) || 0),
      brahmin_bhojan_5: Math.max(0, Number(shraddhaRates.brahmin_bhojan_5 ?? current.brahmin_bhojan_5) || 0),
      gau_daan: Math.max(0, Number(shraddhaRates.gau_daan ?? current.gau_daan) || 0),
      food_traditional: Math.max(0, Number(shraddhaRates.food_traditional ?? current.food_traditional) || 0),
      food_family_only: Math.max(0, Number(shraddhaRates.food_family_only ?? current.food_family_only) || 0),
      enable_food_pricing: shraddhaRates.enable_food_pricing ? 1 : 0,
    };
    CatalogModel.setSetting('shraddha_rates', nextRates);
  }

  return res.json({
    success: true,
    data: {
      rates: CatalogModel.getShraddhaRates(),
      adminNotificationEmail: CatalogModel.getSetting('admin_notification_email', 'admin@shivasadhana.com'),
    },
  });
}

export function createAdminArticle(req, res) {
  const { title = '', excerpt = '', content = '', category = 'Spirituality', image_url = '' } = req.body || {};
  if (!String(title).trim() || !String(content).trim()) {
    return res.status(400).json({
      success: false,
      message: 'Article title and content are required.',
    });
  }

  const created = CatalogModel.createArticle({
    title: String(title),
    excerpt: String(excerpt),
    content: String(content),
    category: String(category),
    imageUrl: String(image_url),
  });

  return res.status(201).json({
    success: true,
    data: created,
  });
}

export function deleteAdminArticle(req, res) {
  const deleted = CatalogModel.deleteArticle(req.params.id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Article not found.' });
  }
  return res.json({ success: true });
}
