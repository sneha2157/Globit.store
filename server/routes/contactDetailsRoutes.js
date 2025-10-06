import express from 'express';
const router = express.Router();
import {
  getContactDetails,
  updateContactDetails,
} from '../controllers/contactDetailsController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

// Public route to get details
router.route('/').get(getContactDetails);

// Admin route to update details
router.route('/').put(protect, admin, updateContactDetails);

export default router;
