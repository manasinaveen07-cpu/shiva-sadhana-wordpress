import { Router } from 'express';
import { createSubmission, trackSubmissionStatus } from '../controllers/submissionController.js';
import { verifyPublicSubmission } from '../middleware/security.js';

const router = Router();

router.get('/track', trackSubmissionStatus);
router.post('/', verifyPublicSubmission, createSubmission);

export default router;
