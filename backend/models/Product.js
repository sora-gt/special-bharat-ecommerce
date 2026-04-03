const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    originalPrice: { type: Number }, // To calculate the '25% OFF' tags shown in your UI
    category: { 
        type: String, 
        enum: ['Sensory Toys', 'Communication Devices', 'Therapy Equipment', 'Mobility Aids', 'Adaptive Clothing', 'Educational Materials', 'Daily Living Aids', 'Calming Products'],
        required: true 
    },
    images: [{ type: String }], // Array of image URLs
    rating: { type: Number, default: 0 },
    reviewsCount: { type: Number, default: 0 },
    tags: [{ type: String }], // e.g., 'Bestseller', 'Top Rated', 'Sale'
    ageRange: { type: String }, // e.g., '3+ years' as seen on the cards
    inStock: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);