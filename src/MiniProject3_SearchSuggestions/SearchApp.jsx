import React, { useState, useMemo, useCallback } from 'react';
import './SearchApp.css';

const PRODUCTS = [
  'iPhone 15 Pro', 'Samsung Galaxy S24', 'MacBook Pro M3', 'iPad Air', 
  'AirPods Pro 2', 'Google Pixel 8', 'Dell XPS 13', 'Sony WH-1000XM5',
  'Apple Watch Ultra', 'Surface Laptop 5', 'PS5 Slim', 'Nintendo Switch OLED'
];

function SearchApp() {
  const [searchTerm, setSearchTerm] = useState('');

  const suggestions = useMemo(() => {
    console.log('🔍 Computing suggestions...');
    if (!searchTerm) return [];
    
    return PRODUCTS.filter(product =>
      product.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 5);
  }, [searchTerm]);

  const handleSuggestionClick = useCallback((suggestion) => {
    setSearchTerm(suggestion);
  }, []);

  return (
    <div className="search-app">
      <h2>🔍 Search Suggestions (useMemo Optimized)</h2>
      
      <div className="search-container">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search products..."
          className="search-input"
        />
        
        {suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((suggestion, index) => (
              <li 
                key={suggestion}
                onClick={() => handleSuggestionClick(suggestion)}
                className="suggestion-item"
                style={{ '--delay': `${index * 50}ms` }}
              >
                {suggestion}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="stats">
        <span>Products: {PRODUCTS.length}</span>
        <span>Suggestions: {suggestions.length}</span>
        <span>Performance: 🔥 Optimized</span>
      </div>
    </div>
  );
}

export default SearchApp;
