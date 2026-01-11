import React, { useState, useCallback } from 'react';
import MemoizedButton from './MemoizedButton';  
import './CounterApp.css';

function CounterApp() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#667eea');

  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  const handleDecrement = useCallback(() => {
    setCount(prev => prev - 1);
  }, []);

  const handleReset = useCallback(() => {
    setCount(0);
  }, []);

  return (
    <div className="counter-app">
      <h2>🔢 Counter with Memoized Buttons</h2>
      
      <div className="distractors">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type anything here..."
        />
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </div>

      <div className="counter-display" style={{ backgroundColor: color }}>
        <h1>{count}</h1>
      </div>

      <div className="counter-buttons">
        <MemoizedButton onClick={handleDecrement}>-1</MemoizedButton>
        <MemoizedButton onClick={handleReset}>Reset</MemoizedButton>
        <MemoizedButton onClick={handleIncrement}>+1</MemoizedButton>
      </div>

      <div className="info">
        👆 Watch console - Buttons don't re-render when you type above!
      </div>
    </div>
  );
}

export default CounterApp;
