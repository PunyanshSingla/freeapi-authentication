import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Shield, Mail, User as UserIcon, Tag, Crown } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, logout, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <p className="text-secondary">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="container">
      <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}>
          <div>
            <h1 className="mb-2">Account Dashboard</h1>
            <p className="text-secondary">Manage your profile and security settings.</p>
          </div>
          <button onClick={logout} className="btn-outline" style={{ width: 'auto', padding: '10px 20px', fontSize: '14px' }}>
            Sign Out
          </button>
        </div>

        <div className="profile-grid" style={{ marginTop: '0' }}>
          <div className="profile-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 59, 48, 0.1)', borderRadius: '8px', color: 'var(--accent)' }}>
                <UserIcon size={20} />
              </div>
              <h2 style={{ fontSize: '18px' }}>Personal Info</h2>
            </div>
            
            <div className="mb-4">
              <p className="label">Username</p>
              <p className="value">@{user.username}</p>
            </div>
            
            <div>
              <p className="label">Account Role</p>
              <p className="value" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Crown size={14} className="text-accent" /> {user.role}
              </p>
            </div>
          </div>

          <div className="profile-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', color: 'var(--text-primary)' }}>
                <Mail size={20} />
              </div>
              <h2 style={{ fontSize: '18px' }}>Contact Details</h2>
            </div>
            
            <div className="mb-4">
              <p className="label">Email Address</p>
              <p className="value">{user.email}</p>
            </div>
            
            <div>
              <p className="label">Account Status</p>
              <p className="value" style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
                <Shield size={14} /> Active & Verified
              </p>
            </div>
          </div>

          <div className="profile-card" style={{ gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ padding: '10px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '8px', color: 'var(--text-primary)' }}>
                <Tag size={20} />
              </div>
              <h2 style={{ fontSize: '18px' }}>System Metadata</h2>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <p className="label">User ID</p>
                <p className="value" style={{ fontFamily: 'monospace', fontSize: '13px', background: 'rgba(255,255,255,0.03)', padding: '8px', borderRadius: '4px' }}>
                  {user._id}
                </p>
              </div>
              <div>
                <p className="label">Auth Provider</p>
                <p className="value" style={{ fontSize: '14px' }}>Standard Credentials</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
