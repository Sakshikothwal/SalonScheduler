import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: '#0d0700',
      borderBottom: '1px solid rgba(201,168,76,0.2)',
      position: 'sticky', top: 0, zIndex: 100
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <Link to="/" style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', color: '#c9a84c', textDecoration: 'none', letterSpacing: '0.05em' }}>
          ✦ Luxe Saloon
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
          {[{ path: '/', label: 'Home' }, { path: '/services', label: 'Services' }, { path: '/staff', label: 'Our Team' }].map(({ path, label }) => (
            <Link key={path} to={path} style={{
              color: isActive(path) ? '#c9a84c' : '#8a7060',
              textDecoration: 'none', fontSize: 14, letterSpacing: '0.08em',
              textTransform: 'uppercase', fontWeight: 500,
              transition: 'color 0.2s'
            }}>{label}</Link>
          ))}

          {user && (
            <Link to="/my-bookings" style={{
              color: isActive('/my-bookings') ? '#c9a84c' : '#8a7060',
              textDecoration: 'none', fontSize: 14, letterSpacing: '0.08em',
              textTransform: 'uppercase', fontWeight: 500
            }}>My Bookings</Link>
          )}

          {user?.role === 'admin' && (
            <Link to="/admin" style={{
              color: isActive('/admin') ? '#c9a84c' : '#8a7060',
              textDecoration: 'none', fontSize: 14, letterSpacing: '0.08em',
              textTransform: 'uppercase', fontWeight: 500
            }}>Admin</Link>
          )}
        </div>

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {user ? (
            <>
              <span style={{ color: '#c4b49a', fontSize: 14 }}>Hello, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
