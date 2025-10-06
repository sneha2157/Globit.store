import mongoose from 'mongoose';

const heroSlideSchema = new mongoose.Schema(
  {
    link: {
      type: String,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    page: {
      type: String,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const HeroSlide = mongoose.model('HeroSlide', heroSlideSchema);

export default HeroSlide;
