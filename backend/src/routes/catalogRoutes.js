import { Router } from 'express';
import {
  getSiteConfig,
  getProducts,
  getTravelPackages,
  getRoomCategories,
  getArticles,
  getArticleBySlug,
} from '../controllers/catalogController.js';

const router = Router();

router.get('/config', getSiteConfig);
router.get('/products', getProducts);
router.get('/travel-packages', getTravelPackages);
router.get('/room-categories', getRoomCategories);
router.get('/articles', getArticles);
router.get('/articles/:slug', getArticleBySlug);

export default router;
