import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User } from 'lucide-react';

const Navigation: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="nav">
      <div className="container nav-content">
        <Link to="/" className="logo">
          Auth<span className="text-accent">Pro</span>
        </Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {user ? (
            <>
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={18} />
                <span>{user.username}</span>
              </Link>
              <button 
                onClick={handleLogout} 
                className="btn-outline" 
                style={{ padding: '8px 16px', fontSize: '14px', width: 'auto' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <LogOut size={16} />
                  <span>Logout</span>
                </div>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ fontWeight: '600' }}>Login</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '10px 20px', fontSize: '14px', width: 'auto' }}>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
