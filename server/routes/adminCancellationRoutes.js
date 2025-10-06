import express from 'express';
const router = express.Router();
import { protect, admin } from '../middleware/authMiddleware.js';
import { getCancelledOrders, updateRefundStatus } from '../controllers/adminCancellationController.js';

// @desc    Get all cancelled orders
// @route   GET /api/admin/cancellations
// @access  Private/Admin
router.route('/').get(protect, admin, getCancelledOrders);

// @desc    Update refund status for a cancelled order
// @route   POST /api/admin/cancellations/:orderId/refund-status
// @access  Private/Admin
router.route('/:orderId/refund-status').post(protect, admin, updateRefundStatus);

export default router;