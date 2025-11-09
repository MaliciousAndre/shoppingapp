import React from 'react';

function Stores() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Stores & Aisles</h1>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Store Management</h2>
        <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
          Configure store layouts, aisles, and planograms. This is where you define
          the physical layout of your store for route optimization.
        </p>
        <button className="btn btn-primary">Add New Store</button>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Existing Stores</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Store Name</th>
                <th>Address</th>
                <th>Aisles</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Downtown Grocery</td>
                <td>123 Main St, City, State 12345</td>
                <td>10</td>
                <td>
                  <button className="btn btn-primary" style={{ marginRight: '0.5rem', padding: '0.5rem 1rem' }}>
                    Edit
                  </button>
                  <button className="btn btn-danger" style={{ padding: '0.5rem 1rem' }}>
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Stores;
