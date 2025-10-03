const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
// const GiftCard = require('../models/giftCardModel'); // Assuming you have a GiftCard model

// @desc    Fetch all gift cards
// @route   GET /api/admin/gift-cards
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  // For now, return dummy data as GiftCard model is not yet defined
  res.json([
    { _id: '1', code: 'GIFTCARD123', initialValue: 50, currentBalance: 30, recipientEmail: 'test1@example.com', purchaseDate: new Date(), expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), isActivated: true },
    { _id: '2', code: 'GIFTCARD456', initialValue: 100, currentBalance: 100, recipientEmail: 'test2@example.com', purchaseDate: new Date(), expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), isActivated: false },
  ]);
});

module.exports = router;