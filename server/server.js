import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import documentRoutes from './routes/documentRoutes.js';
import contactDetailsRoutes from './routes/contactDetailsRoutes.js';
import homePageContentRoutes from './routes/homePageContentRoutes.js';
import productSectionRoutes from './routes/productSectionRoutes.js';
import heroSliderRoutes from './routes/heroSliderRoutes.js';

// New Admin Routes
import adminProductRoutes from './routes/adminProductRoutes.js';
import adminUserRoutes from './routes/adminUserRoutes.js';
import adminOrderRoutes from './routes/adminOrderRoutes.js';
import adminDashboardRoutes from './routes/adminDashboardRoutes.js';
import adminAuthRoutes from './routes/adminAuthRoutes.js';
import adminHeroSliderRoutes from './routes/adminHeroSliderRoutes.js';
import adminCategoryRoutes from './routes/adminCategoryRoutes.js';
import adminCancellationRoutes from './routes/adminCancellationRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());



// Serve uploads folder
app.use('/uploads', express.static('uploads'));

// Request Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/', (req, res) => {
  res.send('API is running...');
});

// Razorpay API Key Route
app.get('/api/config/razorpay', (req, res) => {
  res.send({ keyId: process.env.RAZORPAY_KEY_ID });
});

app.use('/api/hero-slides', heroSliderRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/contact-details', contactDetailsRoutes);
app.use('/api/homepage-content', homePageContentRoutes);
app.use('/api/product-sections', productSectionRoutes);
app.use('/api/hero-slides', heroSliderRoutes);

// Mount Admin Routes
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/admin/users', adminUserRoutes);
app.use('/api/admin/orders', adminOrderRoutes);
app.use('/api/admin/dashboard', adminDashboardRoutes);
app.use('/api/admin/hero-slides', adminHeroSliderRoutes);
app.use('/api/admin/categories', adminCategoryRoutes);
app.use('/api/admin/cancellations', adminCancellationRoutes);
app.use('/api/admin', adminAuthRoutes); // General admin auth route last

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));