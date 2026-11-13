// context/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react';
import { loginApi, refreshtokenApi } from '../lib/api';
import Cookies from 'js-cookie';
import { jwtDecode } from 'jwt-decode'; // install: npm install jwt-decode

const AuthContext = createContext(null);

export { AuthContext };

// Helper to check if token is a mock/development token
const isMockToken = (token) => {
  return typeof token === 'string' && (token.startsWith('mock_token_') || token.startsWith('mock_'));
};

// Helper to check if JWT is expired
const isTokenExpired = (token) => {
  if (!token) return true;
  if (isMockToken(token)) return false; // Mock tokens for frontend demo/dev do not expire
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
              if (storedUser.user_type === 'CUSTOMER' || storedUser.user_type === 'CU') {
                storedUser.user_type = 'EXECUTIVE';
                if (storedUser.first_name === 'Customer') storedUser.first_name = 'Executive';
                localStorage.setItem('user', JSON.stringify(storedUser));
              }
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

      // If access token is missing or expired, try to refresh (only for real tokens)
      if (refreshToken && !isMockToken(refreshToken)) {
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
    const lowerUsername = String(username || '').trim().toLowerCase();

    // Direct frontend access for accounts not yet created in backend
    const mockAccounts = {
      'storeinventory@adinsi.com': {
        id: 'mock_sim_1',
        username: 'storeinventory@adinsi.com',
        first_name: 'Store Inventory',
        last_name: 'Manager',
        user_type: 'STORE_INVENTORY_MANAGER',
        email: 'storeinventory@adinsi.com'
      },
      'storeinventorymanager@adinsi.com': {
        id: 'mock_sim_2',
        username: 'storeinventorymanager@adinsi.com',
        first_name: 'Store Inventory',
        last_name: 'Manager',
        user_type: 'STORE_INVENTORY_MANAGER',
        email: 'storeinventorymanager@adinsi.com'
      },
      'sim@adinsi.com': {
        id: 'mock_sim_3',
        username: 'sim@adinsi.com',
        first_name: 'Store Inventory',
        last_name: 'Manager',
        user_type: 'STORE_INVENTORY_MANAGER',
        email: 'sim@adinsi.com'
      },
      'customer@adinsi.com': {
        id: 'mock_cust_1',
        username: 'customer@adinsi.com',
        first_name: 'Executive',
        last_name: 'User',
        user_type: 'EXECUTIVE',
        email: 'customer@adinsi.com'
      },
      'customer1@adinsi.com': {
        id: 'mock_cust_2',
        username: 'customer1@adinsi.com',
        first_name: 'Executive',
        last_name: 'User',
        user_type: 'EXECUTIVE',
        email: 'customer1@adinsi.com'
      },
      'customerexecutive@adinsi.com': {
        id: 'mock_ce_1',
        username: 'customerexecutive@adinsi.com',
        first_name: 'Executive',
        last_name: 'Executive',
        user_type: 'EXECUTIVE',
        email: 'customerexecutive@adinsi.com'
      },
      'customerexecutive1@adinsi.com': {
        id: 'mock_ce_2',
        username: 'customerexecutive1@adinsi.com',
        first_name: 'Executive',
        last_name: 'Executive',
        user_type: 'EXECUTIVE',
        email: 'customerexecutive1@adinsi.com'
      },
      'executive@adinsi.com': {
        id: 'mock_exec_1',
        username: 'executive@adinsi.com',
        first_name: 'Executive',
        last_name: 'User',
        user_type: 'EXECUTIVE',
        email: 'executive@adinsi.com'
      }
    };

    if (mockAccounts[lowerUsername]) {
      const mockUser = mockAccounts[lowerUsername];
      const mockToken = `mock_token_${Date.now()}`;
      Cookies.set("access-token", mockToken, { expires: 7 });
      Cookies.set("refresh-token", mockToken, { expires: 7 });
      localStorage.setItem("access-token", mockToken);
      localStorage.setItem("refresh-token", mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);
      return {
        success: true,
        data: mockUser,
        user_type: mockUser.user_type
      };
    }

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
        // Fallback for demo users if backend API returns failure
        const demoFallbacks = {
          'superadmin@adinsi.com': { id: 1, username: 'superadmin@adinsi.com', first_name: 'Super', last_name: 'Admin', user_type: 'SUPER_ADMIN' },
          'om@adinsi.com': { id: 2, username: 'om@adinsi.com', first_name: 'Central Hub', last_name: 'Admin', user_type: 'OPERATIONS_MANAGER' },
          'im@adinsi.com': { id: 3, username: 'im@adinsi.com', first_name: 'CH-Inventory', last_name: 'Manager', user_type: 'HUB_INVENTORY_MANAGER' },
          'cs3@adinsi.com': { id: 4, username: 'cs3@adinsi.com', first_name: 'Store', last_name: 'Admin', user_type: 'STORE_ADMIN' },
          'inventrycs1@adinsi.com': { id: 5, username: 'inventrycs1@adinsi.com', first_name: 'CH-Inventory', last_name: 'Manager', user_type: 'INVENTORY_MANAGER' },
        };

        if (demoFallbacks[lowerUsername]) {
          const fallbackUser = demoFallbacks[lowerUsername];
          const mockToken = `mock_token_${Date.now()}`;
          Cookies.set("access-token", mockToken, { expires: 7 });
          Cookies.set("refresh-token", mockToken, { expires: 7 });
          localStorage.setItem("access-token", mockToken);
          localStorage.setItem("refresh-token", mockToken);
          localStorage.setItem('user', JSON.stringify(fallbackUser));
          setUser(fallbackUser);
          return {
            success: true,
            data: fallbackUser,
            user_type: fallbackUser.user_type
          };
        }

        throw new Error(result.error || 'Login failed');
      }
    } catch (err) {
      // Fallback in catch block as well for demo users
      const demoFallbacks = {
        'superadmin@adinsi.com': { id: 1, username: 'superadmin@adinsi.com', first_name: 'Super', last_name: 'Admin', user_type: 'SUPER_ADMIN' },
        'om@adinsi.com': { id: 2, username: 'om@adinsi.com', first_name: 'Central Hub', last_name: 'Admin', user_type: 'OPERATIONS_MANAGER' },
        'im@adinsi.com': { id: 3, username: 'im@adinsi.com', first_name: 'CH-Inventory', last_name: 'Manager', user_type: 'HUB_INVENTORY_MANAGER' },
        'cs3@adinsi.com': { id: 4, username: 'cs3@adinsi.com', first_name: 'Store', last_name: 'Admin', user_type: 'STORE_ADMIN' },
        'inventrycs1@adinsi.com': { id: 5, username: 'inventrycs1@adinsi.com', first_name: 'CH-Inventory', last_name: 'Manager', user_type: 'INVENTORY_MANAGER' },
      };

      if (demoFallbacks[lowerUsername]) {
        const fallbackUser = demoFallbacks[lowerUsername];
        const mockToken = `mock_token_${Date.now()}`;
        Cookies.set("access-token", mockToken, { expires: 7 });
        Cookies.set("refresh-token", mockToken, { expires: 7 });
        localStorage.setItem("access-token", mockToken);
        localStorage.setItem("refresh-token", mockToken);
        localStorage.setItem('user', JSON.stringify(fallbackUser));
        setUser(fallbackUser);
        return {
          success: true,
          data: fallbackUser,
          user_type: fallbackUser.user_type
        };
      }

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
      'STORE_INVENTORY_MANAGER': 'STORE_ADMIN',
      'SIM': 'STORE_ADMIN',
      'IM': 'SUPER_ADMIN',
      'INVENTORY_MANAGER': 'SUPER_ADMIN',
      'HUB_INVENTORY_MANAGER': 'SUPER_ADMIN',
      'CE': 'EXECUTIVE',
      'EXECUTIVE': 'EXECUTIVE',
      'CU': 'EXECUTIVE',
      'CUSTOMER': 'EXECUTIVE',
      'DM': 'DELIVERY_MAN',
      'OPERATIONS_MANAGER': 'SUPER_ADMIN',
      'CENTRAL_HUB_ADMIN': 'SUPER_ADMIN',
      'CHA': 'SUPER_ADMIN',
      'OM': 'SUPER_ADMIN',
      'CENTRAL_HUB_MANAGER': 'SUPER_ADMIN',
      'CENTRAL_HUB': 'SUPER_ADMIN',
      'CENTRAL_HUB_INVENTORY_MANAGER': 'SUPER_ADMIN',
    };

    let fallbackRole = '';
    try {
      fallbackRole = localStorage.getItem('role') || localStorage.getItem('userRole') || '';
    } catch {}

    const normalized = String(user.user_type || user.role || user.role_name || user.userType || fallbackRole || '').toUpperCase().trim();
    if (roleMap[normalized]) return roleMap[normalized];
    if (normalized.includes('STORE')) return 'STORE_ADMIN';
    if (normalized.includes('SUPER') || normalized.includes('HUB') || normalized.includes('ADMIN')) return 'SUPER_ADMIN';
    if (normalized.includes('EXEC') || normalized.includes('CUST')) return 'EXECUTIVE';
    return roleMap[normalized] || normalized || 'SUPER_ADMIN';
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