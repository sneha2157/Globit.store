const express = require('express');
const router = express.Router();
const {
  getHeroSlides,
  getHeroSlideById,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
} = require('../controllers/adminHeroSliderController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

const heroUpload = require('../middleware/heroUploadMiddleware.js');

router.route('/').get(getHeroSlides).post(protect, admin, heroUpload, createHeroSlide);
router
  .route('/:id')
  .get(getHeroSlideById)
  .put(protect, admin, heroUpload, updateHeroSlide)
  .delete(protect, admin, deleteHeroSlide);

module.exports = router;
