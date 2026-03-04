import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

function App() {
  return (
    <div>
      <header>
        <h1>Aadhi Papers</h1>
        <p className="subtitle">Suppliers for Quality Paper Cups and Cup Stock</p>
        <nav>
          <ul className="nav-grid">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/user-dashboard">Account</Link></li>
            <li><Link to="/admin-dashboard">Admin</Link></li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </main>
      <footer>
        <p>&copy; 2026 Aadhi Papers. All rights reserved.</p>
        <p>3/315 State Bank Colony, NGGO Colony Post, Coimbatore - 641 022</p>
      </footer>
    </div>
  );
}

export default App;