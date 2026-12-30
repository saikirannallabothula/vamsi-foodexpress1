import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { restaurantAPI, cartAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const RestaurantDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    loadRestaurant();
    loadMenu();
  }, [id]);

  const loadRestaurant = async () => {
    try {
      const response = await restaurantAPI.getById(id);
      setRestaurant(response.data);
    } catch (err) {
      setError('Failed to load restaurant details');
    }
  };

  const loadMenu = async () => {
    try {
      const response = await restaurantAPI.getMenu(id);
      setMenu(response.data);
    } catch (err) {
      setError('Failed to load menu');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (foodItemId) => {
    if (!user) {
      alert('Please login to add items to cart');
      return;
    }

    try {
      await cartAPI.addToCart({ foodItemId, quantity: 1 });
      setCartMessage('Item added to cart!');
      setTimeout(() => setCartMessage(''), 2000);
    } catch (err) {
      alert('Failed to add item to cart');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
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
              <p className="price">${item.price}</p>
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
