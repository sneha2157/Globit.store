const express = require('express');
const router = express.Router();
const {
  getHomePageContent,
  updateHomePageContent,
} = require('../controllers/homePageContentController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

router.route('/').get(getHomePageContent).put(protect, admin, updateHomePageContent);

module.exports = router;
