const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    if (!user.isAdmin) {
      res.status(401).json({ message: 'Not authorized as an admin' });
      return;
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// @desc    Verify 2FA (placeholder for now)
// @route   POST /api/admin/verify-2fa
// @access  Public
router.post('/verify-2fa', async (req, res) => {
  // This is a placeholder. In a real app, you'd verify the 2FA token.
  // For now, we'll just assume it's successful if a token is provided.
  const { userId, token } = req.body;

  if (userId && token) {
    const user = await User.findById(userId);
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
        twoFactorEnabled: false, // Assuming 2FA is now complete
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } else {
    res.status(400).json({ message: 'User ID and token are required' });
  }
});

module.exports = router;