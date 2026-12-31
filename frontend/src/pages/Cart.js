import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Cart = () => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('mockCart') || '[]');
    setCartItems(cart);
  }, []);

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const formatPrice = (price) => {
    return `₹${price.toFixed(2)}`;
  };

  const removeFromCart = (itemId) => {
    const updatedCart = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedCart);
    localStorage.setItem('mockCart', JSON.stringify(updatedCart));
  };

  const increaseQuantity = (itemId) => {
    const updatedCart = cartItems.map(item => 
      item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem('mockCart', JSON.stringify(updatedCart));
  };

  const decreaseQuantity = (itemId) => {
    const updatedCart = cartItems.map(item => {
      if (item.id === itemId && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    });
    setCartItems(updatedCart);
    localStorage.setItem('mockCart', JSON.stringify(updatedCart));
  };

  if (!user) {
    return (
      <div className="container">
        <h1>Your Cart</h1>
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: '#666' }}>Please login to view your cart</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: '#666', marginBottom: '1rem' }}>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="card">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <p className="price">{formatPrice(item.price)}</p>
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
              Total: {formatPrice(calculateTotal())}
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
