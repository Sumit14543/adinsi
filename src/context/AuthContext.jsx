// context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { loginApi, refreshtokenApi } from '../lib/api';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode'; // install: npm install jwt-decode

const AuthContext = createContext(null);

export { AuthContext };

// Helper to check if JWT is expired
const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
  } catch (error) {
    console.error('Invalid token', error);
    return true; // treat invalid token as expired
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      // Get tokens from storage
      const accessToken = Cookies.get("access-token") || localStorage.getItem("access-token");
      const refreshToken = Cookies.get("refresh-token") || localStorage.getItem("refresh-token");
      const userData = localStorage.getItem('user');

      // If no access token, we can't authenticate
      if (!accessToken && !refreshToken) {
        setLoading(false);
        return;
      }

      // If access token exists and is not expired, just set user
      if (accessToken && !isTokenExpired(accessToken)) {
        if (userData) {
          try {
            const storedUser = JSON.parse(userData);
            if (storedUser && storedUser.user_type) {
              setUser(storedUser);
            } else {
              // Stale user data without a role – clear it and force re-login
              console.error('Stored user data missing user_type, re-login required');
              logout();
            }
          } catch (err) {
            console.error('Error parsing user data:', err);
            // Clear invalid data
            Cookies.remove("access-token");
            localStorage.removeItem('access-token');
            localStorage.removeItem('user');
            setLoading(false);
            return;
          }
        }
        setLoading(false);
        return;
      }

      // If access token is missing or expired, try to refresh
      if (refreshToken) {
        try {
          const response = await refreshtokenApi(refreshToken);
          const newAccessToken = response?.data?.access_token || response?.data?.access;
          const newRefreshToken = response?.data?.refresh_token || response?.data?.refresh;

          if (response?.status === 200 && newAccessToken) {
            // Store new access token
            Cookies.set("access-token", newAccessToken, { expires: 7 });
            localStorage.setItem("access-token", newAccessToken);
            // Optionally store new refresh token if provided
            if (newRefreshToken) {
              Cookies.set("refresh-token", newRefreshToken, { expires: 7 });
              localStorage.setItem("refresh-token", newRefreshToken);
            }

            // Set user from stored data
            if (userData) {
              try {
                setUser(JSON.parse(userData));
              } catch (err) {
                console.error('Error parsing user data:', err);
                // If user data is corrupt, clear everything
                logout();
              }
            } else {
              // No user data, maybe fetch from API? For now, we can't set user.
              console.warn('No user data found after refresh');
            }
          } else {
            // Refresh failed, clear everything
            logout();
          }
        } catch (error) {
          console.error('Refresh token error:', error);
          logout();
        }
      } else {
        // No refresh token, clear everything
        logout();
      }

      setLoading(false);
    };

    initAuth();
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
          Cookies.set("refresh-token", result.refresh_token, { expires: 7 });
          localStorage.setItem("refresh-token", result.refresh_token);
        }

        // Create user object from response
        const profile = result.data.profile_data || {};
        const userData = {
          id: result.data.user_id || profile.user_id,
          username: result.data.username || profile.username,
          first_name: profile.first_name,
          last_name: profile.last_name,
          image: profile.image,
          user_type: profile.user_type || result.data.user_type,
          // Add any other user data you need
        };

        // Store user data
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);

        return {
          success: true,
          data: userData,
          user_type: userData.user_type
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
    Cookies.remove("refresh-token");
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

    const roleMap = {
      'SA': 'SUPER_ADMIN',
      'SUPER_ADMIN': 'SUPER_ADMIN',
      'AD': 'STORE_ADMIN',
      'STORE_ADMIN': 'STORE_ADMIN',
      'STORE_MANAGER': 'STORE_ADMIN',
      'IM': 'SUPER_ADMIN',
      'INVENTORY_MANAGER': 'SUPER_ADMIN',
      'HUB_INVENTORY_MANAGER': 'SUPER_ADMIN',
      'CE': 'EXECUTIVE',
      'EXECUTIVE': 'EXECUTIVE',
      'CU': 'CUSTOMER',
      'DM': 'DELIVERY_MAN',
      'OPERATIONS_MANAGER': 'SUPER_ADMIN',
      'CENTRAL_HUB_ADMIN': 'SUPER_ADMIN',
    };

    const normalized = String(user.user_type || '').toUpperCase();
    return roleMap[normalized] || normalized || null;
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