import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import './Layout.css';

function Layout() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Shopping Assistant</h2>
          <p>Admin Portal</p>
        </div>
        <nav className="sidebar-nav">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            Dashboard
          </Link>
          <Link to="/stores" className={`nav-link ${isActive('/stores')}`}>
            Stores & Aisles
          </Link>
          <Link to="/items" className={`nav-link ${isActive('/items')}`}>
            Items & Inventory
          </Link>
          <Link to="/analytics" className={`nav-link ${isActive('/analytics')}`}>
            Analytics
          </Link>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
