// context/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { loginApi } from '../lib/api';
import Cookies from 'js-cookie';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check for existing auth token and user data
    const token = Cookies.get("access-token") || localStorage.getItem("access-token");
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (err) {
        console.error('Error parsing user data:', err);
        // Clear invalid data
        Cookies.remove("access-token");
        localStorage.removeItem('access-token');
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    setError(null);
    try {
      const result = await loginApi(username, password);
      
      if (result.success) {
        // Store tokens
        if (result.access_token) {
          Cookies.set("access-token", result.access_token, { expires: 7 });
          localStorage.setItem("access-token", result.access_token);
        }
        
        if (result.refresh_token) {
          localStorage.setItem("refresh-token", result.refresh_token);
        }

        // Create user object from response
        const userData = {
          id: result.data.user_id,
          username: result.data.username,
          user_type: result.data.user_type,
          // Add any other user data you need
        };
        
        // Store user data
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        
        return { 
          success: true, 
          data: userData,
          user_type: result.data.user_type
        };
      } else {
        throw new Error(result.error || 'Login failed');
      }
    } catch (err) {
      const errorMessage = err.message || 'An error occurred during login';
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage 
      };
    }
  };

  const logout = () => {
    Cookies.remove("access-token");
    localStorage.removeItem('access-token');
    localStorage.removeItem('refresh-token');
    localStorage.removeItem('user');
    setUser(null);
    setError(null);
  };

  const clearError = () => {
    setError(null);
  };

  // Get user role mapping
  const getUserRole = () => {
    if (!user) return null;
    
    // Map your user_type to route roles
    const roleMap = {
      'SA': 'super-admin',//'store-admin', //'super-admin',
      'AD': 'store-admin',
      'IM': 'inventory-manager',
      'CE': 'executive',
      'USER': 'user',
      'DM': 'delivery-man'
    };
    
    return roleMap[user.user_type] || null;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      loading, 
      error,
      clearError,
      getUserRole,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};