const asyncHandler = require('express-async-handler');
const HeroSlide = require('../models/heroSlideModel.js');

// @desc    Fetch all hero slides
// @route   GET /api/admin/hero-slides
// @access  Private/Admin
const getHeroSlides = asyncHandler(async (req, res) => {
  const heroSlides = await HeroSlide.find({});
  res.json(heroSlides);
});

// @desc    Fetch single hero slide
// @route   GET /api/admin/hero-slides/:id
// @access  Private/Admin
const getHeroSlideById = asyncHandler(async (req, res) => {
  const heroSlide = await HeroSlide.findById(req.params.id);

  if (heroSlide) {
    res.json(heroSlide);
  } else {
    res.status(404);
    throw new Error('Hero slide not found');
  }
});

// @desc    Create a hero slide
// @route   POST /api/admin/hero-slides
// @access  Private/Admin
const createHeroSlide = asyncHandler(async (req, res) => {
  const { title, subtitle, link } = req.body;
  const imageUrl = req.file ? `/${req.file.path.replace(/\\/g, '/')}` : '';

  if (!imageUrl) {
    res.status(400);
    throw new Error('No image uploaded');
  }

  const heroSlide = new HeroSlide({
    title,
    subtitle,
    link,
    imageUrl,
  });

  const createdHeroSlide = await heroSlide.save();
  res.status(201).json(createdHeroSlide);
});

// @desc    Update a hero slide
// @route   PUT /api/admin/hero-slides/:id
// @access  Private/Admin
const updateHeroSlide = asyncHandler(async (req, res) => {
  const { title, subtitle, link, imageUrl: existingImageUrl } = req.body;

  const heroSlide = await HeroSlide.findById(req.params.id);

  if (heroSlide) {
    heroSlide.title = title || heroSlide.title;
    heroSlide.subtitle = subtitle || heroSlide.subtitle;
    heroSlide.link = link || heroSlide.link;
    
    if (req.file) {
      heroSlide.imageUrl = `/${req.file.path.replace(/\\/g, '/')}`;
    } else {
      heroSlide.imageUrl = existingImageUrl || heroSlide.imageUrl;
    }

    const updatedHeroSlide = await heroSlide.save();
    res.json(updatedHeroSlide);
  } else {
    res.status(404);
    throw new Error('Hero slide not found');
  }
});

// @desc    Delete a hero slide
// @route   DELETE /api/admin/hero-slides/:id
// @access  Private/Admin
const deleteHeroSlide = asyncHandler(async (req, res) => {
  const heroSlide = await HeroSlide.findById(req.params.id);

  if (heroSlide) {
    await HeroSlide.deleteOne({ _id: heroSlide._id });
    res.json({ message: 'Hero slide removed' });
  } else {
    res.status(404);
    throw new Error('Hero slide not found');
  }
});

module.exports = {
  getHeroSlides,
  getHeroSlideById,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
};
