import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'https://api.freeapi.app/api/v1/users';

interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  avatar?: { url: string };
}

interface AuthContextType {
  user: User | null;
  login: (credentials: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
  success: string | null;
  clearMessages: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        setIsLoading(true);
        try {
          const response = await api.get('/current-user');
          setUser(response.data.data);
        } catch (err: any) {
          console.error('Failed to fetch current user:', err);
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchUser();
  }, []);

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const login = async (credentials: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.post('/login', {
        username: credentials.username,
        password: credentials.password
      });
      
      const { user, accessToken, refreshToken } = response.data.data;
      setUser(user);
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      setSuccess('Successfully logged in');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: any) => {
    setIsLoading(true);
    setError(null);
    try {
      await api.post('/register', {
        email: data.email,
        username: data.username,
        password: data.password,
        role: 'ADMIN' // Default role as per requirement
      });
      
      setSuccess('Account created successfully. Please login.');
      // After registration, we don't automatically log in in this API flow usually, 
      // but let's see if we should. The prompt says "Register Screen", "Login Screen".
      // I'll keep it as "created successfully" and let them login or try to auto-login.
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await api.post('/logout');
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setUser(null);
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      setSuccess('Logged out successfully');
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, error, success, clearMessages }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
