import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/index';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

const Navbar = () => {
  const { user, token, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav
      style={{
        backgroundColor: 'var(--card-bg)',
        borderBottom: '1px solid var(--border-color)',
        padding: '16px 0',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '24px', fontWeight: '700', textDecoration: 'none', cursor: 'pointer', color: 'white' }}>
          <span className="gradient-text">PromptPix</span>
        </Link>

        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>
            Home
          </Link>
          <Link to="/pricing" style={{ textDecoration: 'none', color: 'white' }}>
            Pricing
          </Link>

          {token ? (
            <>
              <Link to="/dashboard" style={{ textDecoration: 'none', color: 'white' }}>
                Dashboard
              </Link>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '14px' }}>{user?.name}</span>
                <Link to="/profile" style={{ textDecoration: 'none', color: 'white' }}>
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline"
                  style={{ padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline" style={{ textDecoration: 'none' }}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>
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
