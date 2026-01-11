import React, { useState, useMemo } from 'react';
import './CalcApp.css';

function CalcApp() {
  const [number, setNumber] = useState(1000000);
  const [decimals, setDecimals] = useState(2);
  const [name, setName] = useState(''); 

  const expensiveResult = useMemo(() => {
    console.log('🧮 Computing expensive primes...');
    
    const findPrimes = (limit) => {
      const primes = [];
      const start = performance.now();
      
      for (let i = 2; i <= limit; i++) {
        let isPrime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) {
          if (i % j === 0) {
            isPrime = false;
            break;
          }
        }
        if (isPrime) primes.push(i);
      }
      
      const end = performance.now();
      return {
        count: primes.length.toLocaleString(),
        largest: primes[primes.length - 1]?.toLocaleString() || 0,
        time: (end - start).toFixed(decimals),
        totalNumbersChecked: limit.toLocaleString()
      };
    };
    
    return findPrimes(number);
  }, [number, decimals]);

  return (
    <div className="calc-app">
      <h2>⚡ Expensive Calculation (useMemo Optimized) ✅</h2>
      
      {/* Distractor input - WON'T trigger recalculation */}
      <div className="distractor">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type here (no recalculation! 👀)"
        />
      </div>

      <div className="controls">
        <label>
          Check up to (n):
          <input
            type="range"
            min="10000"
            max="5000000"
            step="10000"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
          />
          <span>{(number / 1000).toLocaleString()}K</span>
        </label>
        
        <label>
          Time decimals:
          <input
            type="range"
            min="0"
            max="3"
            value={decimals}
            onChange={(e) => setDecimals(Number(e.target.value))}
          />
          <span>{decimals}</span>
        </label>
      </div>

      <div className="result-card">
        <h3>Prime Numbers ≤ {number.toLocaleString()}</h3>
        <div className="huge-number">{expensiveResult.count}</div>
        <div className="metrics">
          <span>⏱️ Time: {expensiveResult.time}ms</span>
          <span>🏆 Largest: {expensiveResult.largest}</span>
        </div>
        <div className="small-metrics">
          Checked {expensiveResult.totalNumbersChecked} numbers
        </div>
      </div>

      <div className="legend">
        💡 Name input changes → NO recalculation! Sliders → INSTANT recalculation!
      </div>
    </div>
  );
}

export default CalcApp;
