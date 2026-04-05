import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🌾 Agro Farms
      </Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        {user ? (
          <>
            <Link to="/orders">My Orders</Link>
            <Link to="/cart">🛒 Cart</Link>
            <span style={{marginLeft:'20px', color:'#d8f3dc'}}>
              Hi, {user.name}
            </span>
            <button
              onClick={handleLogout}
              style={{
                marginLeft:'20px',
                background:'#d8f3dc',
                color:'#2d6a4f',
                border:'none',
                padding:'8px 16px',
                borderRadius:'20px',
                cursor:'pointer',
                fontWeight:'bold'
              }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;