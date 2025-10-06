import express from 'express';
const router = express.Router();
import { addOrderItems, getOrderById, updateOrderToPaid, updateOrderToDelivered, getMyOrders, getOrders, cancelOrder } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import razorpayInstance from '../config/razorpay.js';
import crypto from 'crypto';
import Order from '../models/orderModel.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
router.route('/').post(protect, addOrderItems);

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
router.route('/myorders').get(protect, getMyOrders);

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
router.route('/:id').get(protect, getOrderById);

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
router.route('/:id/pay').put(protect, updateOrderToPaid);

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

// @desc    Cancel an order
// @route   POST /api/orders/:id/cancel
// @access  Private
router.route('/:id/cancel').post(protect, cancelOrder);

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
router.route('/').get(protect, admin, getOrders);

// @desc    Create Razorpay order
// @route   POST /api/orders/create-razorpay-order
// @access  Private
router.post('/create-razorpay-order', protect, async (req, res) => {
  const { totalPrice, orderId } = req.body; // Get orderId from body

  try {
    const razorpayOrderOptions = {
      amount: Number(totalPrice * 100), // amount in the smallest currency unit
      currency: 'INR',
      receipt: `receipt_order_${orderId}`, // Use Mongoose order ID as receipt
    };

    const razorpayOrder = await razorpayInstance.orders.create(razorpayOrderOptions);

    // Find the Mongoose order and update it with the Razorpay order ID
    const order = await Order.findById(orderId);
    if (order) {
      order.razorpayOrderId = razorpayOrder.id;
      await order.save();
    } else {
      return res.status(404).json({ message: 'Order not found in DB' });
    }

    res.status(201).json({ razorpayOrderId: razorpayOrder.id });
  } catch (error) {
    console.error('Razorpay order creation failed:', error);
    res.status(500).json({ message: 'Failed to create Razorpay order' });
  }
});

// @desc    Verify payment and update order
// @route   POST /api/orders/verify-payment
// @access  Private
router.post('/verify-payment', protect, async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  const isAuthentic = expectedSignature === razorpay_signature;

  if (isAuthentic) {
    const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });

    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.paymentResult = {
        id: razorpay_payment_id,
        status: 'completed', // Razorpay doesn't provide a status directly here, assume completed
        update_time: new Date().toISOString(),
        email_address: req.user.email, // Assuming user is logged in
      };
      order.razorpay = {
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        signature: razorpay_signature,
      };

      const updatedOrder = await order.save();
      res.status(200).json(updatedOrder); // Return 200 OK for update
    } else {
      res.status(404).json({ message: 'Order not found for verification' });
    }
  } else {
    res.status(400).json({ message: 'Invalid payment signature' });
  }
});

export default router;