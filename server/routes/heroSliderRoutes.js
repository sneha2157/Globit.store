import express from 'express';
const router = express.Router();
import { getSlidesByPage, getFeaturedSlides } from '../controllers/adminHeroSliderController.js';

router.get('/page/:page', getSlidesByPage);
router.get('/featured', getFeaturedSlides);

export default router;
