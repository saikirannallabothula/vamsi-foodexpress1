import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { restaurantAPI } from '../services/api';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      setLoading(true);
      const response = await restaurantAPI.getAll();
      setRestaurants(response.data);
    } catch (err) {
      setError('Failed to load restaurants');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading restaurants...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="container">
      <h1>Restaurants</h1>
      <div className="restaurant-grid">
        {restaurants.map((restaurant) => (
          <div key={restaurant.id} className="restaurant-card">
            <img
              src={restaurant.imageUrl || 'https://via.placeholder.com/400x200?text=Restaurant'}
              alt={restaurant.name}
            />
            <div className="restaurant-card-content">
              <h3>{restaurant.name}</h3>
              <p>{restaurant.cuisineType}</p>
              <p>{restaurant.description}</p>
              <p className="rating">★ {restaurant.rating}</p>
              <Link to={`/restaurants/${restaurant.id}`} className="button">
                View Menu
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;
