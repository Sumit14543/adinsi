import React from 'react';
import { useTokenManager } from '../lib/tokenManager';
import { useAuth } from '../hooks/useAuth';

const TokenManagerWrapper = ({ children }) => {
  const { logout } = useAuth();

  const handleTokenRefreshed = (data) => {
    console.log('Token refreshed with data:', data);
  };

  const handleLogout = () => {
    console.log('Token refresh failed, logging out...');
    logout();
  };

  useTokenManager(handleTokenRefreshed, handleLogout);

  return children;
};

export default TokenManagerWrapper;