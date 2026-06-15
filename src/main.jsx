import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { SalesmanApp } from './components/SalesmanApp.jsx';
import { OwnerDashboard } from './components/OwnerDashboard.jsx';

function App() {
  const [view, setView] = useState('salesman');

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Cosmetics Wholesale Demo</p>
          <h1>Field Salesman App + Owner Dashboard</h1>
           
        </div>
        <div className="view-toggle" role="tablist" aria-label="Select demo view">
          <button className={view === 'salesman' ? 'active' : ''} onClick={() => setView('salesman')}>Salesman App</button>
          <button className={view === 'owner' ? 'active' : ''} onClick={() => setView('owner')}>Owner Dashboard</button>
        </div>
      </section>

      {view === 'salesman' ? <SalesmanApp /> : <OwnerDashboard />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
