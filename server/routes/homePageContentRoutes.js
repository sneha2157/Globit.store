import express from 'express';
const router = express.Router();
import {
  getHomePageContent,
  updateHomePageContent,
} from '../controllers/homePageContentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/').get(getHomePageContent).put(protect, admin, updateHomePageContent);

export default router;
