import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/index';
import { FiLogOut } from 'react-icons/fi';

const Navbar = () => {
  const { token, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="gradient-text">PromptPix</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/pricing">Pricing</Link>

          {token ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/profile">Profile</Link>
              <button onClick={handleLogout} className="btn btn-ghost">
                <FiLogOut style={{ marginRight: '8px' }} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline nav-button">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary nav-button">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
