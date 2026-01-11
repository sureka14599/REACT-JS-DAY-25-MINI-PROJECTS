import React, { useState, useMemo } from 'react';
import './ListFiltering.css';

const ITEMS = [
  { id: 1, name: 'Apple', category: 'Fruit', price: 1.5 },
  { id: 2, name: 'Banana', category: 'Fruit', price: 0.8 },
  { id: 3, name: 'Carrot', category: 'Vegetable', price: 1.2 },
  { id: 4, name: 'Broccoli', category: 'Vegetable', price: 2.5 },
  { id: 5, name: 'Orange', category: 'Fruit', price: 1.8 },
  { id: 6, name: 'Spinach', category: 'Vegetable', price: 3.0 },
  { id: 7, name: 'Mango', category: 'Fruit', price: 4.0 },
];

function ListFiltering() {
  const [filterCategory, setFilterCategory] = useState('');
  const [filterMinPrice, setFilterMinPrice] = useState('');

  const filteredItems = useMemo(() => {
    console.log('🔄 Filtering items...');
    return ITEMS.filter(item => {
      const matchesCategory = !filterCategory || item.category === filterCategory;
      const matchesPrice = !filterMinPrice || item.price >= parseFloat(filterMinPrice);
      return matchesCategory && matchesPrice;
    });
  }, [filterCategory, filterMinPrice]);

  return (
    <div className="list-filtering">
      <h2>📋 List Filtering (useMemo Optimized)</h2>
      <div className="controls">
        <select 
          value={filterCategory} 
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Fruit">Fruit</option>
          <option value="Vegetable">Vegetable</option>
        </select>
        <input
          type="number"
          placeholder="Min Price"
          value={filterMinPrice}
          onChange={(e) => setFilterMinPrice(e.target.value)}
          step="0.1"
        />
      </div>
      <div className="stats">
        <span>Total Items: {ITEMS.length}</span>
        <span>Filtered: {filteredItems.length}</span>
      </div>
      <ul className="item-list">
        {filteredItems.map(item => (
          <li key={item.id} className={item.category.toLowerCase()}>
            <span className="name">{item.name}</span>
            <span className="category">{item.category}</span>
            <span className="price">${item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListFiltering;
