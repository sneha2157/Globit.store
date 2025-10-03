const express = require('express');
const {
  getHeaders,
  getHeaderById,
  createHeader,
  updateHeader,
  deleteHeader,
} = require('../controllers/headerController.js');
const { protect, admin } = require('../middleware/authMiddleware.js');

const router = express.Router();

router.route('/').get(getHeaders).post(protect, admin, createHeader);
router
  .route('/:id')
  .get(getHeaderById)
  .put(protect, admin, updateHeader)
  .delete(protect, admin, deleteHeader);

module.exports = router;
