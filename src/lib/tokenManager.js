import { useEffect, useRef, useCallback } from 'react';
import { pingApi, refreshtokenApi } from './api';
import Cookies from 'js-cookie';

const PING_INTERVAL = 30 * 60 * 1000; // 30 minutes in milliseconds
const PING_DEDUPE_MS = 5000;

let lastPingAt = 0;

const isMockToken = (token) => {
  return typeof token === 'string' && (token.startsWith('mock_token_') || token.startsWith('mock_'));
};

export const useTokenManager = (onTokenRefreshed, onLogout) => {
  const pingIntervalRef = useRef(null);
  const isRefreshingRef = useRef(false);
  const pingTimeoutRef = useRef(null);

  const onTokenRefreshedRef = useRef(onTokenRefreshed);
  const onLogoutRef = useRef(onLogout);

  useEffect(() => {
    onTokenRefreshedRef.current = onTokenRefreshed;
    onLogoutRef.current = onLogout;
  }, [onTokenRefreshed, onLogout]);

  const handleTokenRefresh = useCallback(async () => {
    if (isRefreshingRef.current) return false;

    isRefreshingRef.current = true;

    try {
      const accessToken = Cookies.get("access-token") || localStorage.getItem("access-token");
      if (isMockToken(accessToken)) {
        return true;
      }

      const refreshToken = Cookies.get("refresh-token") || localStorage.getItem("refresh-token");

      if (!refreshToken || isMockToken(refreshToken)) {
        if (!refreshToken) console.warn('No refresh token available');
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

        if (onTokenRefreshedRef.current) {
          onTokenRefreshedRef.current(response.data);
        }

        console.log('Token refreshed successfully');
        return true;
      } else {
        console.error('Token refresh failed:', response);
        if (onLogoutRef.current) onLogoutRef.current();
        return false;
      }
    } catch (error) {
      console.error('Token refresh error:', error);
      if (onLogoutRef.current) onLogoutRef.current();
      return false;
    } finally {
      isRefreshingRef.current = false;
    }
  }, []);

  const pingAndValidate = useCallback(async (force = false) => {
    const accessToken = Cookies.get("access-token") || localStorage.getItem("access-token");
    if (isMockToken(accessToken)) {
      return true;
    }

    const now = Date.now();
    if (!force && now - lastPingAt < PING_DEDUPE_MS) {
      return true;
    }
    lastPingAt = now;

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
      pingAndValidate(true);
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

    if (!accessToken || isMockToken(accessToken)) {
      return undefined;
    }

    pingAndValidate();
    startPingInterval();

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopPingInterval();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [pingAndValidate, startPingInterval, stopPingInterval, handleVisibilityChange]);

  return {
    pingAndValidate,
    handleTokenRefresh,
  };
};

export default useTokenManager;
