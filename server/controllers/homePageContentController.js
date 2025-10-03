const asyncHandler = require('express-async-handler');
const HomePageContent = require('../models/homePageContentModel.js');

// @desc    Get homepage content
// @route   GET /api/homepage-content
// @access  Public
const getHomePageContent = asyncHandler(async (req, res) => {
  const content = await HomePageContent.findOneAndUpdate(
    {},
    {},
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.json(content);
});

// @desc    Update homepage content
// @route   PUT /api/homepage-content
// @access  Private/Admin
const updateHomePageContent = asyncHandler(async (req, res) => {
  const updatedContent = await HomePageContent.findOneAndUpdate(
    {},
    req.body,
    { new: true, upsert: true }
  );
  res.json(updatedContent);
});

module.exports = { getHomePageContent, updateHomePageContent };
