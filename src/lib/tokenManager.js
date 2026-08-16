import { useEffect, useRef, useCallback } from 'react';
import { pingApi, refreshtokenApi } from './api';
import Cookies from 'js-cookie';

const PING_INTERVAL = 30 * 60 * 1000; // 30 minutes in milliseconds

export const useTokenManager = (onTokenRefreshed, onLogout) => {
  const pingIntervalRef = useRef(null);
  const isRefreshingRef = useRef(false);
  const pingTimeoutRef = useRef(null);

  const handleTokenRefresh = useCallback(async () => {
    if (isRefreshingRef.current) return;
    
    isRefreshingRef.current = true;
    
    try {
      const refreshToken = Cookies.get("refresh-token") || localStorage.getItem("refresh-token");
      
      if (!refreshToken) {
        console.warn('No refresh token available');
        if (onLogout) onLogout();
        return false;
      }

      const response = await refreshtokenApi(refreshToken);
      
      if (response?.status === 200 && response.data?.access_token) {
        const newAccessToken = response.data.access_token;
        const newRefreshToken = response.data.refresh_token;
        
        Cookies.set("access-token", newAccessToken, { expires: 7 });
        localStorage.setItem("access-token", newAccessToken);
        
        if (newRefreshToken) {
          Cookies.set("refresh-token", newRefreshToken, { expires: 7 });
          localStorage.setItem("refresh-token", newRefreshToken);
        }
        
        if (onTokenRefreshed) {
          onTokenRefreshed(response.data);
        }
        
        console.log('Token refreshed successfully');
        return true;
      } else {
        console.error('Token refresh failed:', response);
        if (onLogout) onLogout();
        return false;
      }
    } catch (error) {
      console.error('Token refresh error:', error);
      if (onLogout) onLogout();
      return false;
    } finally {
      isRefreshingRef.current = false;
    }
  }, [onTokenRefreshed, onLogout]);

  const pingAndValidate = useCallback(async () => {
    try {
      const response = await pingApi();
      
      if (response?.data?.token_valid === false) {
        console.log('Token invalid, attempting refresh...');
        return await handleTokenRefresh();
      }
      
      if (response?.data?.success === true && response?.data?.token_valid === true) {
        console.log('Token is valid');
        return true;
      }
      
      console.warn('Unexpected ping response:', response?.data);
      return false;
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('401 error on ping, attempting refresh...');
        return await handleTokenRefresh();
      }
      
      console.error('Ping error:', error);
      return false;
    }
  }, [handleTokenRefresh]);

  const startPingInterval = useCallback(() => {
    if (pingIntervalRef.current) {
      clearInterval(pingIntervalRef.current);
    }
    
    pingIntervalRef.current = setInterval(() => {
      pingAndValidate();
    }, PING_INTERVAL);
  }, [pingAndValidate]);

  const stopPingInterval = useCallback(() => {
    if (pingIntervalRef.current) {
      clearInterval(pingIntervalRef.current);
      pingIntervalRef.current = null;
    }
    if (pingTimeoutRef.current) {
      clearTimeout(pingTimeoutRef.current);
      pingTimeoutRef.current = null;
    }
  }, []);

  const handleVisibilityChange = useCallback(() => {
    if (!document.hidden) {
      console.log('Browser tab focused, pinging...');
      if (pingTimeoutRef.current) {
        clearTimeout(pingTimeoutRef.current);
      }
      pingTimeoutRef.current = setTimeout(() => {
        pingAndValidate();
      }, 1000);
    }
  }, [pingAndValidate]);

  useEffect(() => {
    const accessToken = Cookies.get("access-token") || localStorage.getItem("access-token");
    
    if (!accessToken) {
      return;
    }

    pingAndValidate();
    startPingInterval();

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopPingInterval();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (pingTimeoutRef.current) {
        clearTimeout(pingTimeoutRef.current);
      }
    };
  }, [pingAndValidate, startPingInterval, stopPingInterval, handleVisibilityChange]);

  return {
    pingAndValidate,
    handleTokenRefresh,
  };
};

export default useTokenManager;