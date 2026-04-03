const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product'); // Pulling in the schema you made earlier

dotenv.config(); // Load the .env variables

const sampleProducts = [
    {
        name: "Sensory Chew Necklace",
        description: "Durable, medical-grade silicone chewable jewelry designed for children with sensory needs, ADHD, or autism.",
        price: 299,
        category: "Sensory Toys",
        imageUrl: "https://via.placeholder.com/400?text=Chew+Necklace",
        rating: 4.8,
        inStock: true
    },
    {
        name: "Calming Weighted Blanket (3kg)",
        description: "Provides gentle, deep touch pressure therapy to promote relaxation, reduce anxiety, and improve sleep quality.",
        price: 1499,
        category: "Therapy Equipment",
        imageUrl: "https://via.placeholder.com/400?text=Weighted+Blanket",
        rating: 4.9,
        inStock: true
    },
    {
        name: "Noise Reduction Earmuffs",
        description: "Comfortable, adjustable earmuffs to protect against sensory overload in loud environments.",
        price: 599,
        category: "Daily Living Aids",
        imageUrl: "https://via.placeholder.com/400?text=Sensory+Earmuffs",
        rating: 4.7,
        inStock: true
    },
    {
        name: "Adaptive Grip Utensils Set",
        description: "Thick, non-slip handles making it easier for children with fine motor skill challenges to feed themselves.",
        price: 450,
        category: "Daily Living Aids",
        imageUrl: "https://via.placeholder.com/400?text=Adaptive+Utensils",
        rating: 4.5,
        inStock: true
    }
];

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('☁️ Connected to MongoDB for seeding...');
        
        // 1. Clear out any old test data
        await Product.deleteMany({}); 
        console.log('🧹 Cleared existing products.');

        // 2. Insert the new sample products
        await Product.insertMany(sampleProducts);
        console.log('✅ Special Bharat sample products added successfully!');
        
        // 3. Disconnect and exit
        process.exit();
    })
    .catch((err) => {
        console.error('❌ Seeding error:', err);
        process.exit(1);
    });