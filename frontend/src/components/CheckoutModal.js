import React, { useState } from 'react';
import { checkout } from '../services/api';
import './CheckoutModal.css';

const CheckoutModal = ({ cartItems, total, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email) {
      setError('Please fill in all fields');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const receiptData = await checkout(cartItems, formData.name, formData.email);
      setReceipt(receiptData);
    } catch (err) {
      setError('Failed to process checkout. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (receipt) {
      onSuccess();
    } else {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {!receipt ? (
          <>
            <div className="modal-header">
              <h2>Checkout</h2>
              <button className="close-button" onClick={handleClose}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
              {error && <div className="error-message">{error}</div>}
              <div className="form-actions">
                <button type="button" onClick={handleClose} className="cancel-button">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="submit-button">
                  {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="receipt">
            <div className="modal-header">
              <h2>Order Confirmed!</h2>
              <button className="close-button" onClick={handleClose}>
                ×
              </button>
            </div>
            <div className="receipt-content">
              <div className="receipt-section">
                <h3>Order Details</h3>
                <p><strong>Order ID:</strong> {receipt.orderId}</p>
                <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
              </div>
              <div className="receipt-section">
                <h3>Customer Information</h3>
                <p><strong>Name:</strong> {receipt.customer.name}</p>
                <p><strong>Email:</strong> {receipt.customer.email}</p>
              </div>
              <div className="receipt-section">
                <h3>Items</h3>
                <ul className="receipt-items">
                  {receipt.items.map((item, index) => (
                    <li key={index}>
                      {item.name} × {item.qty} - ${(item.price * item.qty).toFixed(2)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="receipt-total">
                <h3>Total: ${receipt.total.toFixed(2)}</h3>
              </div>
              <button onClick={handleClose} className="close-receipt-button">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;

