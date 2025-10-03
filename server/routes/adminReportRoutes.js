const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Fetch reports
// @route   GET /api/admin/reports
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  // For now, return dummy data
  res.json({
    orders: [
      { _id: '1', user: { name: 'John Doe' }, totalPrice: 150, createdAt: new Date() },
      { _id: '2', user: { name: 'Jane Smith' }, totalPrice: 200, createdAt: new Date() },
    ],
    summary: {
      totalOrders: 2,
      totalRevenue: 350,
      topProduct: 'Product A',
    },
  });
});

module.exports = router;