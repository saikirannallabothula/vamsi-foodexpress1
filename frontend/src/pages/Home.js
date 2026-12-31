import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{ 
        textAlign: 'center', 
        padding: '3rem',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        maxWidth: '600px',
        width: '100%'
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '1rem', 
          color: '#ff6b35',
          fontWeight: 'bold'
        }}>
          🍽️ Vamsi FoodExpress
        </h1>
        <p style={{ 
          fontSize: '1.2rem', 
          color: '#333', 
          marginBottom: '2rem',
          lineHeight: '1.6'
        }}>
          Delicious food delivered to your doorstep
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link 
            to="/restaurants" 
            className="button"
            style={{ 
              fontSize: '1rem',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none'
            }}
          >
            Browse Restaurants
          </Link>
          <Link 
            to="/search" 
            className="button button-secondary"
            style={{ 
              fontSize: '1rem',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none'
            }}
          >
            Search Food
          </Link>
        </div>
      </div>

      <div style={{ 
        marginTop: '3rem',
        width: '100%',
        maxWidth: '1000px'
      }}>
        <h2 style={{ 
          textAlign: 'center', 
          marginBottom: '2rem',
          color: 'white',
          fontSize: '2rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
          fontWeight: 'bold'
        }}>
          How It Works
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '2rem',
          padding: '0 1rem'
        }}>
          <div style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '2rem',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🍽️</div>
            <h3 style={{ color: '#ff6b35', marginBottom: '0.5rem' }}>Choose Restaurant</h3>
            <p style={{ color: '#666', marginTop: '0.5rem', lineHeight: '1.5' }}>
              Browse through our wide selection of restaurants
            </p>
          </div>
          <div style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '2rem',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛒</div>
            <h3 style={{ color: '#ff6b35', marginBottom: '0.5rem' }}>Add to Cart</h3>
            <p style={{ color: '#666', marginTop: '0.5rem', lineHeight: '1.5' }}>
              Select your favorite dishes and add them to cart
            </p>
          </div>
          <div style={{ 
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            padding: '2rem',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.2)'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
            <h3 style={{ color: '#ff6b35', marginBottom: '0.5rem' }}>Enjoy</h3>
            <p style={{ color: '#666', marginTop: '0.5rem', lineHeight: '1.5' }}>
              Get your food delivered fast and fresh
            </p>
          </div>
        </div>
      </div>

      <div style={{ 
        marginTop: '3rem',
        textAlign: 'center',
        color: 'white',
        fontSize: '1.1rem',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
        fontWeight: '500'
      }}>
        <p>🌟 5+ Restaurants • 🍕 25+ Dishes • ⚡ Fast Delivery</p>
      </div>
    </div>
  );
};

export default Home;
