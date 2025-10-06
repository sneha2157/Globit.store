import asyncHandler from 'express-async-handler';
import Order from '../models/orderModel.js';
import User from '../models/userModel.js';

// @desc    Get all cancelled orders
// @route   GET /api/admin/cancellations
// @access  Private/Admin
const getCancelledOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ status: 'cancelled' })
    .populate('user', 'id name email')
    .populate('cancelledBy', 'id name email');
  res.json(orders);
});

// @desc    Update refund status for a cancelled order
// @route   POST /api/admin/cancellations/:orderId/refund-status
// @access  Private/Admin
const updateRefundStatus = asyncHandler(async (req, res) => {
  const { refundStatus, adminCancelNote } = req.body;
  const order = await Order.findById(req.params.orderId);

  if (order) {
    if (order.status !== 'cancelled') {
      res.status(400);
      throw new Error('Order is not cancelled.');
    }

    order.refundStatus = refundStatus;
    order.adminCancelNote = adminCancelNote || order.adminCancelNote;
    order.history.push({
      status: `refund ${refundStatus}`,
      note: adminCancelNote || `Refund status updated to ${refundStatus} by admin.`,
      by: req.user._id,
    });

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

export {
  getCancelledOrders,
  updateRefundStatus,
};