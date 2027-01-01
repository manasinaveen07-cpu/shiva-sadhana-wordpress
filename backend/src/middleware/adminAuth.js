import { env } from '../config/env.js';

export function requireAdminAuth(req, res, next) {
  const headerKey = req.get('x-admin-key') || '';
  const bearer = (req.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const queryKey = typeof req.query?.adminKey === 'string' ? req.query.adminKey : '';
  const provided = headerKey || bearer || queryKey;

  if (!provided || provided !== env.adminApiKey) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized admin request.',
    });
  }
  return next();
}
