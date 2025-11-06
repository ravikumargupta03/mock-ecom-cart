const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api/checkout', require('./routes/checkout'));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/vibe-cart', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  // Seed products if database is empty
  seedProducts();
})
.catch((err) => {
  console.log('MongoDB connection error:', err.message);
  console.log('Running with mock data fallback');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Seed products function
async function seedProducts() {
  const Product = require('./models/Product');
  const count = await Product.countDocuments();
  
  if (count === 0) {
    const products = [
      { name: 'Wireless Headphones', price: 99.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
      { name: 'Smart Watch', price: 249.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
      { name: 'Laptop Stand', price: 49.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500' },
      { name: 'Mechanical Keyboard', price: 129.99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
      { name: 'Gaming Mouse', price: 79.99, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500' },
      { name: 'USB-C Hub', price: 39.99, image: 'https://images.unsplash.com/photo-1587825147138-068fb1723e08?w=500' },
      { name: 'Wireless Charger', price: 29.99, image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500' },
      { name: 'Bluetooth Speaker', price: 89.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500' }
    ];
    
    await Product.insertMany(products);
    console.log('Products seeded successfully');
  }
}

