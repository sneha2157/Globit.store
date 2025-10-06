import asyncHandler from 'express-async-handler';
import HeroSlide from '../models/heroSlideModel.js';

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
  const { link, page, featured } = req.body;
  const imageUrl = req.file ? `/${req.file.path.replace(/\\/g, '/')}` : '';

  if (!imageUrl) {
    res.status(400);
    throw new Error('No image uploaded');
  }

  const heroSlide = new HeroSlide({
    link,
    imageUrl,
    page,
    featured: featured === 'true',
  });

  const createdHeroSlide = await heroSlide.save();
  res.status(201).json(createdHeroSlide);
});

// @desc    Update a hero slide
// @route   PUT /api/admin/hero-slides/:id
// @access  Private/Admin
const updateHeroSlide = asyncHandler(async (req, res) => {
  const { link, imageUrl: existingImageUrl, page, featured } = req.body;

  const heroSlide = await HeroSlide.findById(req.params.id);

  if (heroSlide) {
    heroSlide.link = link || heroSlide.link;
    heroSlide.page = page || heroSlide.page;
    heroSlide.featured = featured === 'true';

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

// @desc    Get slides by page
// @route   GET /api/hero-slides/page/:page
// @access  Public
const getSlidesByPage = asyncHandler(async (req, res) => {
  const slides = await HeroSlide.find({ page: req.params.page });
  res.json(slides);
});

// @desc    Get featured slides
// @route   GET /api/hero-slides/featured
// @access  Public
const getFeaturedSlides = asyncHandler(async (req, res) => {
  const slides = await HeroSlide.find({ featured: true });
  res.json(slides);
});


export {
  getHeroSlides,
  getHeroSlideById,
  createHeroSlide,
  updateHeroSlide,
  deleteHeroSlide,
  getSlidesByPage,
  getFeaturedSlides,
};