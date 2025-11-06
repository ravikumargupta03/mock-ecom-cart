const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// Mock products for fallback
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

// Mock cart fallback
let mockCart = {
  items: [],
  total: 0
};

// Helper function to get or create cart
async function getOrCreateCart() {
  try {
    let cart = await Cart.findOne();
    if (!cart) {
      cart = new Cart({ items: [] });
      await cart.save();
    }
    return cart;
  } catch (error) {
    return null;
  }
}

// GET /api/cart
router.get('/', async (req, res) => {
  try {
    const cart = await getOrCreateCart();
    
    if (cart) {
      // Populate product details
      await cart.populate('items.productId');
      
      const items = cart.items.map(item => ({
        id: item._id.toString(),
        productId: item.productId._id.toString(),
        name: item.productId.name,
        price: item.productId.price,
        image: item.productId.image,
        qty: item.qty
      }));
      
      const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
      
      return res.json({ items, total: parseFloat(total.toFixed(2)) });
    }
    
    // Fallback to mock cart
    res.json(mockCart);
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.json(mockCart);
  }
});

// POST /api/cart
router.post('/', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    
    if (!productId || !qty || qty < 1) {
      return res.status(400).json({ error: 'productId and qty (>=1) are required' });
    }
    
    const cart = await getOrCreateCart();
    
    if (cart) {
      // Check if product already exists in cart
      const existingItem = cart.items.find(
        item => item.productId.toString() === productId
      );
      
      if (existingItem) {
        existingItem.qty += qty;
      } else {
        cart.items.push({ productId, qty });
      }
      
      await cart.save();
      
      // Return updated cart
      await cart.populate('items.productId');
      const items = cart.items.map(item => ({
        id: item._id.toString(),
        productId: item.productId._id.toString(),
        name: item.productId.name,
        price: item.productId.price,
        image: item.productId.image,
        qty: item.qty
      }));
      
      const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
      
      return res.json({ items, total: parseFloat(total.toFixed(2)) });
    }
    
    // Fallback to mock cart
    let product;
    try {
      product = await Product.findById(productId);
    } catch (err) {
      // MongoDB not available, use mock products
      product = mockProducts.find(p => p.id === productId);
    }
    
    if (!product) {
      product = mockProducts.find(p => p.id === productId) || { name: 'Product', price: 0, image: '' };
    }
    
    const newItem = {
      id: Date.now().toString(),
      productId,
      name: product.name || 'Product',
      price: product.price || 0,
      image: product.image || '',
      qty
    };
    
    const existingItem = mockCart.items.find(item => item.productId === productId);
    if (existingItem) {
      existingItem.qty += qty;
    } else {
      mockCart.items.push(newItem);
    }
    
    mockCart.total = mockCart.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    res.json(mockCart);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// DELETE /api/cart/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const cart = await getOrCreateCart();
    
    if (cart) {
      cart.items = cart.items.filter(item => item._id.toString() !== id);
      await cart.save();
      
      // Return updated cart
      await cart.populate('items.productId');
      const items = cart.items.map(item => ({
        id: item._id.toString(),
        productId: item.productId._id.toString(),
        name: item.productId.name,
        price: item.productId.price,
        image: item.productId.image,
        qty: item.qty
      }));
      
      const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
      
      return res.json({ items, total: parseFloat(total.toFixed(2)) });
    }
    
    // Fallback to mock cart
    mockCart.items = mockCart.items.filter(item => item.id !== id);
    mockCart.total = mockCart.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    res.json(mockCart);
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

module.exports = router;

