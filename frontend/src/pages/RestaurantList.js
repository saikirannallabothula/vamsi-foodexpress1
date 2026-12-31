import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mockRestaurants } from '../services/mockData';

const RestaurantList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setRestaurants(mockRestaurants);
    setLoading(false);
  }, []);

  if (loading) return <div className="loading">Loading restaurants...</div>;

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
