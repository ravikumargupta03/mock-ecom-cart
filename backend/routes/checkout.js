const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// POST /api/checkout
router.post('/', async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;
    
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ error: 'cartItems array is required' });
    }
    
    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }
    
    // Calculate total
    const total = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.qty);
    }, 0);
    
    // Create receipt
    const receipt = {
      total: parseFloat(total.toFixed(2)),
      timestamp: new Date().toISOString(),
      orderId: `ORD-${Date.now()}`,
      customer: {
        name,
        email
      },
      items: cartItems
    };
    
    // Clear cart after checkout
    try {
      const cart = await Cart.findOne();
      if (cart) {
        cart.items = [];
        await cart.save();
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
    
    res.json(receipt);
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({ error: 'Failed to process checkout' });
  }
});

module.exports = router;

