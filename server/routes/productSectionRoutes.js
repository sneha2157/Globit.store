const express = require('express');
const router = express.Router();
const {
  getProductSectionsAdmin,
  getProductSectionsPublic,
  createProductSection,
  updateProductSection,
  deleteProductSection,
  manageProductInSection,
} = require('../controllers/productSectionController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

// @desc    Get all product sections for public display
// @route   GET /api/product-sections
router.route('/').get(getProductSectionsPublic);

// @desc    Get all product sections for admin panel
// @route   GET /api/product-sections/admin
router.route('/admin').get(protect, admin, getProductSectionsAdmin);

// @desc    Create a new product section
// @route   POST /api/product-sections
router.route('/').post(protect, admin, createProductSection);

// @desc    Update, Delete a section by ID
// @route   PUT /api/product-sections/:id
// @route   DELETE /api/product-sections/:id
router
  .route('/:id')
  .put(protect, admin, updateProductSection)
  .delete(protect, admin, deleteProductSection);

// @desc    Add/remove products from a section
// @route   PUT /api/product-sections/:id/products
router.route('/:id/products').put(protect, admin, manageProductInSection);

module.exports = router;