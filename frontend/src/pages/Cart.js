import React, { useEffect, useState } from 'react';
import { cartAPI } from '../services/api';

const Cart = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart();
      setCart(response.data);
    } catch (err) {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (itemId) => {
    try {
      await cartAPI.removeFromCart(itemId);
      loadCart();
    } catch (err) {
      alert('Failed to remove item');
    }
  };

  const increaseQuantity = async (itemId) => {
    try {
      await cartAPI.increaseQuantity(itemId);
      loadCart();
    } catch (err) {
      alert('Failed to update quantity');
    }
  };

  const decreaseQuantity = async (itemId) => {
    try {
      await cartAPI.decreaseQuantity(itemId);
      loadCart();
    } catch (err) {
      alert('Failed to update quantity');
    }
  };

  const calculateTotal = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.reduce(
      (total, item) => total + item.foodItem.price * item.quantity,
      0
    );
  };

  if (loading) return <div className="loading">Loading cart...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <h1>Your Cart</h1>
      {!cart || cart.items.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="card">
            {cart.items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.foodItem.name}</h4>
                  <p>{item.foodItem.description}</p>
                  <p className="price">${item.foodItem.price}</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{ marginLeft: '0.5rem', color: '#dc3545' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <div className="cart-total">
              Total: ${calculateTotal().toFixed(2)}
            </div>
          </div>
          <button className="button" style={{ marginTop: '1rem', width: '100%' }}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
