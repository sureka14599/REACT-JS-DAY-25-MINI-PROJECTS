import React, { useState } from 'react';
import './App.css';
import ListFiltering from './MiniProject1_ListFiltering/ListFiltering';
import CounterApp from './MiniProject2_CounterMemo/CounterApp';
import SearchApp from './MiniProject3_SearchSuggestions/SearchApp';
import CalcApp from './MiniProject4_ExpensiveCalc/CalcApp';

function App() {
  const [activeProject, setActiveProject] = useState('1');

  const renderProject = () => {
    switch (activeProject) {
      case '1': return <ListFiltering />;
      case '2': return <CounterApp />;
      case '3': return <SearchApp />;
      case '4': return <CalcApp />;
      default: return <ListFiltering />;
    }
  };

  return (
    <div className="app">
      <nav className="project-nav">
        <h1>React Memoization Mini Projects</h1>
        <div className="nav-buttons">
          <button onClick={() => setActiveProject('1')} className={activeProject === '1' ? 'active' : ''}>
            1. List Filtering
          </button>
          <button onClick={() => setActiveProject('2')} className={activeProject === '2' ? 'active' : ''}>
            2. Counter Memo
          </button>
          <button onClick={() => setActiveProject('3')} className={activeProject === '3' ? 'active' : ''}>
            3. Search Suggestions
          </button>
          <button onClick={() => setActiveProject('4')} className={activeProject === '4' ? 'active' : ''}>
            4. Expensive Calc
          </button>
        </div>
      </nav>
      <main className="project-container">
        {renderProject()}
      </main>
    </div>
  );
}

export default App;
