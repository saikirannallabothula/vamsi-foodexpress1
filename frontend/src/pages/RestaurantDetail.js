import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { mockRestaurants, mockFoodItems } from '../services/mockData';
import { useAuth } from '../contexts/AuthContext';

const RestaurantDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartMessage, setCartMessage] = useState('');

  const formatPrice = (price) => `₹${price}`;

  useEffect(() => {
    const restaurantId = parseInt(id);
    const foundRestaurant = mockRestaurants.find(r => r.id === restaurantId);
    const foundMenu = mockFoodItems[restaurantId] || [];
    
    setRestaurant(foundRestaurant);
    setMenu(foundMenu);
    setLoading(false);
  }, [id]);

  const addToCart = (foodItemId) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    // Mock cart - store in localStorage
    const cart = JSON.parse(localStorage.getItem('mockCart') || '[]');
    const existingItem = cart.find(item => item.id === foodItemId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      const foodItem = menu.find(item => item.id === foodItemId);
      if (foodItem) {
        cart.push({ ...foodItem, quantity: 1 });
      }
    }
    
    localStorage.setItem('mockCart', JSON.stringify(cart));
    setCartMessage('Item added to cart!');
    setTimeout(() => setCartMessage(''), 2000);
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!restaurant) return <div className="error">Restaurant not found</div>;

  return (
    <div className="container">
      {cartMessage && <div className="success">{cartMessage}</div>}
      <div className="card">
        <img
          src={restaurant.imageUrl || 'https://via.placeholder.com/800x300?text=Restaurant'}
          alt={restaurant.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }}
        />
        <div style={{ marginTop: '1.5rem' }}>
          <h1>{restaurant.name}</h1>
          <p style={{ color: '#666', marginTop: '0.5rem' }}>{restaurant.cuisineType}</p>
          <p style={{ marginTop: '1rem' }}>{restaurant.description}</p>
          <p style={{ marginTop: '0.5rem' }}>📍 {restaurant.address}</p>
          <p style={{ marginTop: '0.5rem' }}>📞 {restaurant.phone}</p>
          <p className="rating" style={{ marginTop: '0.5rem' }}>★ {restaurant.rating}</p>
        </div>
      </div>

      <h2 style={{ marginTop: '2rem' }}>Menu</h2>
      <div className="food-grid">
        {menu.map((item) => (
          <div key={item.id} className="food-card">
            <img
              src={item.imageUrl || 'https://via.placeholder.com/300x200?text=Food'}
              alt={item.name}
            />
            <div className="food-card-content">
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <p className="price">{formatPrice(item.price)}</p>
              <button
                className="button"
                style={{ width: '100%', marginTop: '0.5rem' }}
                onClick={() => addToCart(item.id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantDetail;
