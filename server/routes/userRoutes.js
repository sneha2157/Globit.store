const express = require('express');
const router = express.Router();
const User = require('../models/userModel.js');
const generateToken = require('../utils/generateToken.js');
const { protect } = require('../middleware/authMiddleware.js');

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
router.post('/register', async (req, res) => {
    const { name, email, password, mobile } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
        name,
        email,
        password,
        mobile,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            isAdmin: user.isAdmin,
            token: generateToken(user._id),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
});

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
});

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            mobile: user.mobile,
            isAdmin: user.isAdmin,
            addresses: user.addresses
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.mobile = req.body.mobile || user.mobile;
        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            mobile: updatedUser.mobile,
            isAdmin: updatedUser.isAdmin,
            token: generateToken(updatedUser._id),
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// @desc    Add a new address
// @route   POST /api/users/addresses
// @access  Private
router.post('/addresses', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        const { fullName, mobileNumber, pincode, flatHouseBuilding, areaStreetVillage, landmark, townCity, state, country, isDefault, deliveryInstructions } = req.body;
        user.addresses.push({ fullName, mobileNumber, pincode, flatHouseBuilding, areaStreetVillage, landmark, townCity, state, country, isDefault, deliveryInstructions });
        const updatedUser = await user.save();
        res.status(201).json(updatedUser.addresses);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// @desc    Set an address as default
// @route   PUT /api/users/addresses/:id/default
// @access  Private
router.put('/addresses/:id/default', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.addresses.forEach(addr => {
            if (addr._id.toString() === req.params.id) {
                addr.isDefault = true;
            } else {
                addr.isDefault = false;
            }
        });
        const updatedUser = await user.save();
        res.json(updatedUser.addresses);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// @desc    Delete an address
// @route   DELETE /api/users/addresses/:id
// @access  Private
router.delete('/addresses/:id', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.addresses.pull({ _id: req.params.id });
        await user.save();
        res.json({ message: 'Address removed' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});


// @desc    Create a default admin user
// @route   POST /api/users/seed
// @access  Public
router.post('/seed', async (req, res) => {
    const count = await User.countDocuments({ isAdmin: true });
    if (count > 0) {
        return res.status(400).send('Admin user already exists.');
    }

    const user = new User({
        name: 'Admin',
        email: 'admin@example.com',
        password: '123456',
        isAdmin: true
    });

    const createdUser = await user.save();
    res.status(201).json(createdUser);
});

module.exports = router;
