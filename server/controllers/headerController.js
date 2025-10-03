const asyncHandler = require('express-async-handler');
const Header = require('../models/headerModel.js');

// @desc    Fetch all headers
// @route   GET /api/admin/headers
// @access  Public
const getHeaders = asyncHandler(async (req, res) => {
  const headers = await Header.find({});
  res.json(headers);
});

// @desc    Fetch single header
// @route   GET /api/admin/headers/:id
// @access  Public
const getHeaderById = asyncHandler(async (req, res) => {
  const header = await Header.findById(req.params.id);

  if (header) {
    res.json(header);
  } else {
    res.status(404);
    throw new Error('Header not found');
  }
});

// @desc    Create a header
// @route   POST /api/admin/headers
// @access  Private/Admin
const createHeader = asyncHandler(async (req, res) => {
  const { text, link } = req.body;

  const header = new Header({
    text,
    link,
  });

  const createdHeader = await header.save();
  res.status(201).json(createdHeader);
});

// @desc    Update a header
// @route   PUT /api/admin/headers/:id
// @access  Private/Admin
const updateHeader = asyncHandler(async (req, res) => {
  const { text, link } = req.body;

  const header = await Header.findById(req.params.id);

  if (header) {
    header.text = text;
    header.link = link;

    const updatedHeader = await header.save();
    res.json(updatedHeader);
  } else {
    res.status(404);
    throw new Error('Header not found');
  }
});

// @desc    Delete a header
// @route   DELETE /api/admin/headers/:id
// @access  Private/Admin
const deleteHeader = asyncHandler(async (req, res) => {
  const header = await Header.findById(req.params.id);

  if (header) {
    await Header.deleteOne({ _id: header._id });
    res.json({ message: 'Header removed' });
  } else {
    res.status(404);
    throw new Error('Header not found');
  }
});

module.exports = {
  getHeaders,
  getHeaderById,
  createHeader,
  updateHeader,
  deleteHeader,
};
