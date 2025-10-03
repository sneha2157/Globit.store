const express = require('express');
const router = express.Router();
const Order = require('../models/orderModel.js');
const { protect } = require('../middleware/authMiddleware.js');
const razorpayInstance = require('../config/razorpay.js');
const crypto = require('crypto');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
router.post('/', protect, async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;

  if (orderItems && orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  if (paymentMethod === 'Cash on Delivery') {
    // Handle Cash on Delivery
    const order = new Order({
      user: req.user._id,
      orderItems: orderItems.map(x => ({
        name: x.name,
        qty: x.qty,
        image: (Array.isArray(x.images) && x.images.length > 0) ? x.images[0] : '/images/sample.jpg',
        price: x.price,
        product: x._id,
      })),
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);

  } else {
    // Handle Online Payment (Razorpay)
    try {
      const razorpayOrderOptions = {
        amount: Number(totalPrice * 100), // amount in the smallest currency unit
        currency: 'INR',
        receipt: `receipt_order_${new Date().getTime()}`,
      };

      const razorpayOrder = await razorpayInstance.orders.create(razorpayOrderOptions);
      res.status(201).json({ razorpayOrderId: razorpayOrder.id });

    } catch (error) {
      console.error('Razorpay order creation failed:', error);
      res.status(500).json({ message: 'Failed to create Razorpay order' });
    }
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
router.get('/myorders', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
    const order = await Order.findById(req.params.id).populate(
        'user',
        'name email'
    );

    if (order && (order.user._id.equals(req.user._id) || req.user.isAdmin)) {
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
});

// @desc    Verify payment and update order
// @route   POST /api/orders/verify-payment
// @access  Private
router.post('/verify-payment', protect, async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, totalPrice } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    const order = new Order({
      user: req.user._id,
      orderItems: orderItems.map(x => ({
        name: x.name,
        qty: x.qty,
        image: (Array.isArray(x.images) && x.images.length > 0) ? x.images[0] : '/images/sample.jpg',
        price: x.price,
        product: x._id,
      })),
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: true,
      paidAt: Date.now(),
      razorpay: {
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
      },
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);

  } else {
    res.status(400).json({ message: 'Invalid payment signature' });
  }
});

module.exports = router;