import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User } from 'lucide-react';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, user, isLoading, error, success, clearMessages } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any stale messages from other screens on mount
    clearMessages();
    
    if (user) {
      const timer = setTimeout(() => {
        navigate('/profile');
        clearMessages();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [user, navigate, clearMessages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ username, password });
  };

  return (
    <div className="container">
      <div className="auth-card">
        <h1 className="mb-2">Welcome Back</h1>
        <p className="text-secondary mb-8">Enter your credentials to access your account.</p>

        {error && <div className="status-msg status-error">{error}</div>}
        {success && <div className="status-msg status-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="label">Username</label>
            <div className="input-group">
              <input 
                type="text" 
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <User className="input-icon" size={18} />
            </div>
          </div>
          <div className="mb-8">
            <label className="label">Password</label>
            <div className="input-group">
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Lock className="input-icon" size={18} />
            </div>
          </div>
          <button 
            type="submit" 
            className="btn-primary mb-6"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-secondary" style={{ textAlign: 'center', fontSize: '14px' }}>
          Don't have an account? <Link to="/register" className="text-accent" style={{ fontWeight: '600' }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
