import { Router } from 'express';
import { requireAdminAuth } from '../middleware/adminAuth.js';
import {
  getAdminOverview,
  listSubmissions,
  getSubmission,
  updateSubmission,
  exportSubmissionsCsv,
  updateSettings,
  createAdminArticle,
  deleteAdminArticle,
} from '../controllers/adminController.js';

const router = Router();

router.use(requireAdminAuth);

router.get('/overview', getAdminOverview);
router.get('/submissions', listSubmissions);
router.get('/submissions/export', exportSubmissionsCsv);
router.get('/submissions/:id', getSubmission);
router.patch('/submissions/:id', updateSubmission);
router.put('/settings', updateSettings);
router.post('/articles', createAdminArticle);
router.delete('/articles/:id', deleteAdminArticle);

export default router;
