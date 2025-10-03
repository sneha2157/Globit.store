const mongoose = require('mongoose');

const headerSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
    link: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

const Header = mongoose.model('Header', headerSchema);

module.exports = Header;
