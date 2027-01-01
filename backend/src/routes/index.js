import { Router } from 'express';
import { getHealth } from '../controllers/healthController.js';
import catalogRoutes from './catalogRoutes.js';
import submissionRoutes from './submissionRoutes.js';
import orderRoutes from './orderRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

router.get('/health', getHealth);
router.use('/catalog', catalogRoutes);
router.use('/submissions', submissionRoutes);
router.use('/orders', orderRoutes);
router.use('/admin', adminRoutes);

export default router;
