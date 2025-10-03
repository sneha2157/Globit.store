const mongoose = require('mongoose');

const contactDetailsSchema = new mongoose.Schema(
  {
    email: {
      type: [String],
      required: true,
      default: ['contact@example.com'],
    },
    phone: {
      type: [String],
      required: true,
      default: ['+1 234 567 890'],
    },
    address: {
      type: String,
      required: true,
      default: '123 Main St, Anytown, USA',
    },
    // You can add more fields here, like social media links
    facebook: { type: String },
    twitter: { type: String },
    instagram: { type: String },
    linkedin: { type: String },
  },
  {
    // There will only ever be one document in this collection
    timestamps: true,
  }
);

const ContactDetails = mongoose.model('ContactDetails', contactDetailsSchema);

module.exports = ContactDetails;
