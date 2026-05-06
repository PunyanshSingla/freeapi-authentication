import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, AtSign, Mail, Lock } from 'lucide-react';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: ''
  });
  const { register, user, isLoading, error, success, clearMessages } = useAuth();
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await register(formData);
  };

  return (
    <div className="container">
      <div className="auth-card">
        <h1 className="mb-2">Create Account</h1>
        <p className="text-secondary mb-8">Join our community and start your journey.</p>

        {error && <div className="status-msg status-error">{error}</div>}
        {success && <div className="status-msg status-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="label">Full Name</label>
            <div className="input-group">
              <input 
                type="text" 
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <User className="input-icon" size={18} />
            </div>
          </div>
          <div className="mb-4">
            <label className="label">Username</label>
            <div className="input-group">
              <input 
                type="text" 
                name="username"
                placeholder="johndoe"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <AtSign className="input-icon" size={18} />
            </div>
          </div>
          <div className="mb-4">
            <label className="label">Email Address</label>
            <div className="input-group">
              <input 
                type="email" 
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Mail className="input-icon" size={18} />
            </div>
          </div>
          <div className="mb-8">
            <label className="label">Password</label>
            <div className="input-group">
              <input 
                type="password" 
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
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
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-secondary" style={{ textAlign: 'center', fontSize: '14px' }}>
          Already have an account? <Link to="/login" className="text-accent" style={{ fontWeight: '600' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
