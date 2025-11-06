const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Mock products fallback
const mockProducts = [
  { id: '1', name: 'Wireless Headphones', price: 99.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
  { id: '2', name: 'Smart Watch', price: 249.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: '3', name: 'Laptop Stand', price: 49.99, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500' },
  { id: '4', name: 'Mechanical Keyboard', price: 129.99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
  { id: '5', name: 'Gaming Mouse', price: 79.99, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500' },
  { id: '6', name: 'USB-C Hub', price: 39.99, image: 'https://images.unsplash.com/photo-1587825147138-068fb1723e08?w=500' },
  { id: '7', name: 'Wireless Charger', price: 29.99, image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500' },
  { id: '8', name: 'Bluetooth Speaker', price: 89.99, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500' }
];

// GET /api/products
router.get('/', async (req, res) => {
  try {
    // Try to get products from MongoDB
    const products = await Product.find();
    
    if (products && products.length > 0) {
      // Convert MongoDB _id to id for frontend consistency
      const formattedProducts = products.map(p => ({
        id: p._id.toString(),
        name: p.name,
        price: p.price,
        image: p.image
      }));
      return res.json(formattedProducts);
    }
    
    // Fallback to mock data
    res.json(mockProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    // Fallback to mock data on error
    res.json(mockProducts);
  }
});

module.exports = router;

