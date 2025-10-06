import asyncHandler from 'express-async-handler';
import ProductSection from '../models/productSectionModel.js';

// @desc    Get all product sections (for admin)
// @route   GET /api/admin/product-sections
// @access  Private/Admin
const getProductSectionsAdmin = asyncHandler(async (req, res) => {
  const sections = await ProductSection.find({}).populate('products', 'id name');
  res.json(sections);
});

// @desc    Get all product sections populated with products (for public)
// @route   GET /api/product-sections
// @access  Public
const getProductSectionsPublic = asyncHandler(async (req, res) => {
  const sections = await ProductSection.find({}).populate('products');
  res.json(sections);
});

// @desc    Create a product section
// @route   POST /api/admin/product-sections
// @access  Private/Admin
const createProductSection = asyncHandler(async (req, res) => {
  const { title, pages } = req.body;
  const section = new ProductSection({ title, pages });
  const createdSection = await section.save();
  res.status(201).json(createdSection);
});

// @desc    Update a product section's title
// @route   PUT /api/admin/product-sections/:id
// @access  Private/Admin
const updateProductSection = asyncHandler(async (req, res) => {
  const section = await ProductSection.findById(req.params.id);
  if (section) {
    section.title = req.body.title || section.title;
    section.pages = req.body.pages !== undefined ? req.body.pages : section.pages;
    const updatedSection = await section.save();
    res.json(updatedSection);
  } else {
    res.status(404);
    throw new Error('Section not found');
  }
});

// @desc    Delete a product section
// @route   DELETE /api/admin/product-sections/:id
// @access  Private/Admin
const deleteProductSection = asyncHandler(async (req, res) => {
  const section = await ProductSection.findById(req.params.id);
  if (section) {
    await section.deleteOne();
    res.json({ message: 'Section removed' });
  } else {
    res.status(404);
    throw new Error('Section not found');
  }
});

// @desc    Add or remove a product from a section
// @route   PUT /api/admin/product-sections/:id/products
// @access  Private/Admin
const manageProductInSection = asyncHandler(async (req, res) => {
  const { productId, action } = req.body; // action can be 'add' or 'remove'
  const section = await ProductSection.findById(req.params.id);

  if (section) {
    if (action === 'add') {
      if (!section.products.includes(productId)) {
        section.products.push(productId);
      }
    } else if (action === 'remove') {
      section.products = section.products.filter(p => p.toString() !== productId);
    }

    const updatedSection = await section.save();
    res.json(updatedSection);
  } else {
    res.status(404);
    throw new Error('Section not found');
  }
});

export {
  getProductSectionsAdmin,
  getProductSectionsPublic,
  createProductSection,
  updateProductSection,
  deleteProductSection,
  manageProductInSection,
};
