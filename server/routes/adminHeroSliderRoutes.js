import express from 'express';
const router = express.Router();
import {
  getHeroSlides,
  getHeroSlideById,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
} from '../controllers/adminHeroSliderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

import heroUpload from '../middleware/heroUploadMiddleware.js';

router.route('/').get(getHeroSlides).post(protect, admin, heroUpload, createHeroSlide);
router
  .route('/:id')
  .get(getHeroSlideById)
  .put(protect, admin, heroUpload, updateHeroSlide)
  .delete(protect, admin, deleteHeroSlide);

export default router;
