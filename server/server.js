const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');

// New Admin Routes
const adminProductRoutes = require('./routes/adminProductRoutes');
const adminUserRoutes = require('./routes/adminUserRoutes');
const adminOrderRoutes = require('./routes/adminOrderRoutes');
const adminDashboardRoutes = require('./routes/adminDashboardRoutes');
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const adminHeroSliderRoutes = require('./routes/adminHeroSliderRoutes'); // Import adminHeroSliderRoutes
const adminCategoryRoutes = require('./routes/adminCategoryRoutes');
const adminHeaderRoutes = require('./routes/adminHeaderRoutes');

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

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/contact-details', require('./routes/contactDetailsRoutes'));
app.use('/api/homepage-content', require('./routes/homePageContentRoutes'));
app.use('/api/product-sections', require('./routes/productSectionRoutes'));

// Mount Admin Routes
app.use('/api/admin/headers', adminHeaderRoutes);
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/admin/users', adminUserRoutes);
app.use('/api/admin/orders', adminOrderRoutes);
app.use('/api/admin/dashboard', adminDashboardRoutes);
app.use('/api/admin/hero-slides', adminHeroSliderRoutes);
app.use('/api/admin/categories', adminCategoryRoutes);
app.use('/api/admin', adminAuthRoutes); // General admin auth route last

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));