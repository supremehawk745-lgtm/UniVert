import React, { useState } from 'react';
import Converter from './components/Converter';
import BodyMetrics from './components/BodyMetrics';

function App() {
  const [activeTab, setActiveTab] = useState('general'); // 'general' or 'health'

  return (
    <div className="app-container">
      <header>
        <h1>UniVert</h1>
        <p className="subtitle">The ultimate unit conversion experience.</p>
      </header>
      
      <nav>
        <button 
          className={`nav-btn ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          General
        </button>
        <button 
          className={`nav-btn ${activeTab === 'health' ? 'active' : ''}`}
          onClick={() => setActiveTab('health')}
        >
          Health
        </button>
      </nav>

      <main>
        {activeTab === 'general' ? <Converter /> : <BodyMetrics />}
      </main>
    </div>
  );
}

export default App;
