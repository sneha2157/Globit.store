const express = require('express');
const router = express.Router();
const {
  getContactDetails,
  updateContactDetails,
} = require('../controllers/contactDetailsController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

// Public route to get details
router.route('/').get(getContactDetails);

// Admin route to update details
router.route('/').put(protect, admin, updateContactDetails);

module.exports = router;
