import { getDb } from '../database/connection.js';
import { ALLOWED_STATUSES } from '../config/constants.js';
import { currentMysqlTimestamp } from '../utils/sanitizer.js';
import { generateReferenceCode } from '../utils/referenceCode.js';

export const SubmissionModel = {
  insert({ submissionType, fullName, phone, email, calculatedTotal = 0, payload, ipHash = '' }) {
    const db = getDb();
    const now = currentMysqlTimestamp();
    const referenceCode = generateReferenceCode('SS');

    const stmt = db.prepare(`
      INSERT INTO submissions (
        submission_type, reference_code, full_name, phone, email,
        status, calculated_total, currency, payload, admin_notes,
        ip_hash, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, 'new', ?, 'INR', ?, '', ?, ?, ?)
    `);

    const info = stmt.run(
      submissionType,
      referenceCode,
      fullName,
      phone,
      email,
      Number(calculatedTotal) || 0,
      JSON.stringify(payload),
      ipHash,
      now,
      now
    );

    return {
      id: Number(info.lastInsertRowid),
      reference_code: referenceCode,
      created_at: now,
    };
  },

  query({ submissionType = '', status = '', search = '', page = 1, perPage = 20 } = {}) {
    const db = getDb();
    const where = ['1=1'];
    const params = [];

    if (submissionType) {
      where.push('submission_type = ?');
      params.push(submissionType);
    }
    if (status) {
      where.push('status = ?');
      params.push(status);
    }
    if (search) {
      const like = `%${search}%`;
      where.push('(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR reference_code LIKE ? OR payload LIKE ?)');
      params.push(like, like, like, like, like);
    }

    const whereSql = where.join(' AND ');
    const safePerPage = Math.max(1, Number(perPage) || 20);
    const safePage = Math.max(1, Number(page) || 1);
    const offset = (safePage - 1) * safePerPage;

    const totalRow = db.prepare(`SELECT COUNT(*) AS total FROM submissions WHERE ${whereSql}`).get(...params);
    const rows = db
      .prepare(`SELECT * FROM submissions WHERE ${whereSql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`)
      .all(...params, safePerPage, offset);

    return {
      items: rows.map((row) => ({
        ...row,
        payload: safeJsonParse(row.payload, {}),
      })),
      total: Number(totalRow?.total || 0),
      page: safePage,
      perPage: safePerPage,
    };
  },

  getById(id) {
    const db = getDb();
    const row = db.prepare('SELECT * FROM submissions WHERE id = ?').get(Number(id));
    if (!row) return null;
    return {
      ...row,
      payload: safeJsonParse(row.payload, {}),
    };
  },

  getPublicStatusByRef(referenceCode) {
    const db = getDb();
    const row = db
      .prepare(
        `SELECT reference_code, submission_type, status, calculated_total, currency, created_at, updated_at
         FROM submissions WHERE UPPER(reference_code) = UPPER(?)`
      )
      .get(String(referenceCode || '').trim());
    return row || null;
  },

  updateStatusAndNotes(id, status, adminNotes = '') {
    const db = getDb();
    const nextStatus = ALLOWED_STATUSES.includes(status) ? status : 'new';
    const now = currentMysqlTimestamp();
    const info = db
      .prepare('UPDATE submissions SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?')
      .run(nextStatus, adminNotes, now, Number(id));
    return info.changes > 0;
  },

  countsByType() {
    const db = getDb();
    const rows = db.prepare('SELECT submission_type, COUNT(*) AS total FROM submissions GROUP BY submission_type').all();
    const counts = {};
    for (const row of rows) {
      counts[row.submission_type] = Number(row.total);
    }
    return counts;
  },
};

function safeJsonParse(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}
