import React from 'react';

function Items() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Items & Inventory</h1>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1.5rem', color: '#2c3e50' }}>Item Management</h2>
        <p style={{ color: '#7f8c8d', marginBottom: '1.5rem' }}>
          Manage product catalog, locations, and inventory levels. Update item
          availability and configure substitutions.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary">Add New Item</button>
          <button className="btn btn-success">Import from CSV</button>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Search Items</h3>
        <div className="form-group">
          <input type="text" placeholder="Search by name or SKU..." />
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Item Catalog</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Name</th>
                <th>Category</th>
                <th>Location</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>PROD001</td>
                <td>Bananas</td>
                <td>Produce</td>
                <td>Aisle A1, Bay B1</td>
                <td style={{ color: '#27ae60', fontWeight: '600' }}>In Stock</td>
                <td>
                  <button className="btn btn-primary" style={{ marginRight: '0.5rem', padding: '0.5rem 1rem' }}>
                    Edit
                  </button>
                </td>
              </tr>
              <tr>
                <td>DAIRY001</td>
                <td>Milk</td>
                <td>Dairy</td>
                <td>Aisle A2, Bay B1</td>
                <td style={{ color: '#27ae60', fontWeight: '600' }}>In Stock</td>
                <td>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                    Edit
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

export default Items;
