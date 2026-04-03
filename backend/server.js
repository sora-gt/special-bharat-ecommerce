require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// Import the routes
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes'); // <-- 1. IMPORT THE AUTH ROUTES

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ['http://localhost:5173', 'https://special-bharat-ecommerce.vercel.app'],
  credentials: true
}));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('☁️  Connected to MongoDB Atlas Successfully!'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Mount the routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes); // <-- 2. MOUNT THE AUTH ROUTES

app.get('/api', (req, res) => {
    res.json({ message: "Special Bharat API is connected to the cloud!" });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});