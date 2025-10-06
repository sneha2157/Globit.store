import mongoose from 'mongoose';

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
    pages: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ProductSection = mongoose.model('ProductSection', productSectionSchema);

export default ProductSection;
