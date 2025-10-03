const mongoose = require('mongoose');

const productSectionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ProductSection = mongoose.model('ProductSection', productSectionSchema);

module.exports = ProductSection;
