const asyncHandler = require('express-async-handler');
const ContactDetails = require('../models/contactDetailsModel.js');

// @desc    Get contact details (or create if they don't exist)
// @route   GET /api/contact-details
// @access  Public
const getContactDetails = asyncHandler(async (req, res) => {
  // Find the single document. If it doesn't exist, create it with default values.
  const details = await ContactDetails.findOneAndUpdate(
    {},
    {},
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.json(details);
});

// @desc    Update contact details
// @route   PUT /api/contact-details
// @access  Private/Admin
const updateContactDetails = asyncHandler(async (req, res) => {
  try {
    const updatedDetails = await ContactDetails.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true }
    );
    res.json(updatedDetails);
  } catch (error) {
    console.error('ERROR in updateContactDetails:', error);
    res.status(500).json({ message: 'Server Error on details update' });
  }
});

module.exports = { getContactDetails, updateContactDetails };