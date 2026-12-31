import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { mockRestaurants, mockFoodItems } from '../services/mockData';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeTab, setActiveTab] = useState('restaurants');
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const formatPrice = (price) => `₹${price}`;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setHasSearched(true);
    const lowerQuery = query.toLowerCase();
    
    if (activeTab === 'restaurants') {
      const filtered = mockRestaurants.filter(r => 
        r.name.toLowerCase().includes(lowerQuery) || 
        r.cuisineType.toLowerCase().includes(lowerQuery)
      );
      setResults(filtered);
    } else {
      const allFoodItems = Object.values(mockFoodItems).flat();
      const filtered = allFoodItems.filter(item => 
        item.name.toLowerCase().includes(lowerQuery)
      );
      setResults(filtered);
    }
  };

  return (
    <div className="container">
      <h1>Search</h1>
      <div className="search-bar">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for restaurants or food..."
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <button
          className={activeTab === 'restaurants' ? 'button' : 'button button-secondary'}
          onClick={() => setActiveTab('restaurants')}
          style={{ marginRight: '0.5rem' }}
        >
          Restaurants
        </button>
        <button
          className={activeTab === 'food' ? 'button' : 'button button-secondary'}
          onClick={() => setActiveTab('food')}
        >
          Food Items
        </button>
      </div>

      {hasSearched && results.length > 0 && (
        <div>
          <h2 style={{ marginBottom: '1rem' }}>
            {activeTab === 'restaurants' ? 'Restaurants' : 'Food Items'} ({results.length})
          </h2>
          {activeTab === 'restaurants' ? (
            <div className="restaurant-grid">
              {results.map((restaurant) => (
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
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="food-grid">
              {results.map((item) => (
                <div key={item.id} className="food-card">
                  <img
                    src={item.imageUrl || 'https://via.placeholder.com/300x200?text=Food'}
                    alt={item.name}
                  />
                  <div className="food-card-content">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                    <p className="price">{formatPrice(item.price)}</p>
                    <p style={{ fontSize: '0.9rem', color: '#666' }}>
                      {mockRestaurants.find(r => r.id === item.restaurantId)?.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {hasSearched && results.length === 0 && (
        <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
          No results found for "{query}"
        </div>
      )}
    </div>
  );
};

export default SearchResults;
