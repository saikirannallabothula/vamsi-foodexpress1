import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#ff6b35' }}>
          Welcome to Vamsi FoodExpress
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
          Delicious food delivered to your doorstep
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/restaurants" className="button">
            Browse Restaurants
          </Link>
          <Link to="/search" className="button button-secondary">
            Search Food
          </Link>
        </div>
      </div>

      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>How It Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
            <h3>Choose Restaurant</h3>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>
              Browse through our wide selection of restaurants
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
            <h3>Add to Cart</h3>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>
              Select your favorite dishes and add them to cart
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
            <h3>Enjoy</h3>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>
              Get your food delivered fast and fresh
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
