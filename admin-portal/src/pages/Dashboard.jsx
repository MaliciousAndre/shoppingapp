import React from 'react';

function Dashboard() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>Total Routes</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2c3e50' }}>247</p>
          <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Generated this week</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#27ae60', marginBottom: '1rem' }}>Active Items</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2c3e50' }}>1,432</p>
          <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>In stock</p>
        </div>

        <div className="card">
          <h3 style={{ color: '#e74c3c', marginBottom: '1rem' }}>Avg. Time Saved</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', color: '#2c3e50' }}>8.5 min</p>
          <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Per shopping trip</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary">Add New Store</button>
          <button className="btn btn-success">Import Items</button>
          <button className="btn btn-primary">View Analytics</button>
        </div>
      </div>

      <div className="card" style={{ marginTop: '2rem' }}>
        <h2 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Getting Started</h2>
        <ol style={{ lineHeight: '2', color: '#7f8c8d' }}>
          <li>Configure your store layout in Stores & Aisles</li>
          <li>Add items and their locations in Items & Inventory</li>
          <li>Test the kiosk app to generate routes</li>
          <li>Monitor performance in Analytics</li>
        </ol>
      </div>
    </div>
  );
}

export default Dashboard;
