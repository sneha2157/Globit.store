import express from 'express';
const router = express.Router();
import { generateInvoice, generateOrderSummary, generatePackingSlip, generateShippingLabel } from '../controllers/documentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.get('/invoice/:id', protect, generateInvoice);
router.get('/order-summary/:id', protect, generateOrderSummary);
router.get('/packing-slip/:id', protect, admin, generatePackingSlip);
router.get('/shipping-label/:id', protect, admin, generateShippingLabel);

export default router;
