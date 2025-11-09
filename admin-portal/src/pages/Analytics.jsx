import React from 'react';

function Analytics() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Analytics</h1>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Route Performance</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          <div>
            <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Total Routes</p>
            <p style={{ fontSize: '1.75rem', fontWeight: '700', color: '#2c3e50' }}>1,247</p>
          </div>
          <div>
            <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Avg Items/Route</p>
            <p style={{ fontSize: '1.75rem', fontWeight: '700', color: '#2c3e50' }}>12.5</p>
          </div>
          <div>
            <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Completion Rate</p>
            <p style={{ fontSize: '1.75rem', fontWeight: '700', color: '#27ae60' }}>94%</p>
          </div>
          <div>
            <p style={{ color: '#7f8c8d', fontSize: '0.875rem' }}>Avg Time Saved</p>
            <p style={{ fontSize: '1.75rem', fontWeight: '700', color: '#667eea' }}>8.5 min</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Popular Items</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Times Added</th>
                <th>Category</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Milk</td>
                <td>423</td>
                <td>Dairy</td>
                <td>Aisle A2</td>
              </tr>
              <tr>
                <td>Bread</td>
                <td>387</td>
                <td>Bakery</td>
                <td>Aisle A4</td>
              </tr>
              <tr>
                <td>Bananas</td>
                <td>356</td>
                <td>Produce</td>
                <td>Aisle A1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Event Log</h2>
        <p style={{ color: '#7f8c8d' }}>
          View detailed analytics events including route generations, completions,
          and substitutions.
        </p>
      </div>
    </div>
  );
}

export default Analytics;
