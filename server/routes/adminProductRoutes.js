import express from 'express';
const router = express.Router();
import Product from '../models/productModel.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

// @desc    Fetch all products
// @route   GET /api/admin/products
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// @desc    Create a product
// @route   POST /api/admin/products
// @access  Private/Admin
router.post('/', protect, admin, upload, async (req, res) => {
  const { name, price, originalPrice, specialTag, countInStock, description, policy, category } = req.body;

  const images = req.files.images ? req.files.images.map(file => '/' + file.path.replace(/\\/g, '/')) : [];
  const video = req.files.video ? '/' + req.files.video[0].path.replace(/\\/g, '/') : '';

  const product = new Product({
    name,
    images,
    video,
    price,
    originalPrice,
    specialTag,
    countInStock,
    description,
    policy,
    category,
  });

  try {
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Update a product
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
router.put('/:id', protect, admin, upload, async (req, res) => {
  const { name, price, originalPrice, specialTag, countInStock, description, policy, category } = req.body;

  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name !== undefined ? name : product.name;
      product.price = price !== undefined ? price : product.price;
      product.originalPrice = originalPrice !== undefined ? originalPrice : product.originalPrice;
      product.specialTag = specialTag !== undefined ? specialTag : product.specialTag;
      product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
      product.description = description !== undefined ? description : product.description;
      product.policy = policy !== undefined ? policy : product.policy;
      product.category = category !== undefined ? category : product.category;

      if (req.files.images) {
        product.images = req.files.images.map(file => '/' + file.path.replace(/\\/g, '/'));
      }

      if (req.files.video) {
        product.video = '/' + req.files.video[0].path.replace(/\\/g, '/');
      }

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Delete a product
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;