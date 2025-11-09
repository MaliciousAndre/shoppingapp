import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Login from './pages/Login';
import Register from './pages/Register';
import Lists from './pages/Lists';
import ListDetail from './pages/ListDetail';
import QRScanner from './pages/QRScanner';
import RouteView from './pages/RouteView';
import Layout from './components/Layout';

function PrivateRoute({ children }) {
  const token = useAuthStore((state) => state.token);
  return token ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route index element={<Lists />} />
          <Route path="lists/:id" element={<ListDetail />} />
          <Route path="scan" element={<QRScanner />} />
          <Route path="route/:id" element={<RouteView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
