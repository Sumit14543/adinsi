import axios from "axios";
import Cookies from "js-cookie";
import { pushLoading, popLoading } from "./loadingBus";
import { getAllSupplier, getSupplierById, addSupplier, updateSupplier } from "./dummyData";
const BASE_URL = 'http://api.adinsi.com/';
const dev_url = 'https://api.adinsi.com';

// const dev_url= '/api';
const apiClient = axios.create({
  baseURL: dev_url,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get("access-token") || localStorage.getItem("access-token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error("Authentication error: Token may be expired or invalid");
      const token = Cookies.get("access-token") || localStorage.getItem("access-token");
      if (typeof token === 'string' && (token.startsWith('mock_token_') || token.startsWith('mock_'))) {
        return Promise.reject(error);
      }
      Cookies.remove("access-token");
      sessionStorage.clear();
      if (typeof window !== "undefined" && !window.location.pathname.includes('/login')) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

const L1USER_PATTERN = "/accounts/L1user";

apiClient.interceptors.request.use((config) => {
  if ((config.url || "").includes(L1USER_PATTERN) && !config.metadata?.skipGlobalLoading) {
    config.metadata = { ...(config.metadata || {}), l1Loading: true };
    pushLoading();
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    if (response.config?.metadata?.l1Loading) popLoading();
    return response;
  },
  (error) => {
    if (error.config?.metadata?.l1Loading) popLoading();
    return Promise.reject(error);
  }
);

export const CreateCloudStore = async (payload) => {
  try {
    const response = await apiClient.post(`/accounts/cloudstore/`, payload);
    return response;
  } catch (error) {
    console.error('Create Cloud Store Error:', error);
    throw error;
  }
};

export const UpdateCloudStoreStatus = async (id, payload) => {
  try {
    const response = await apiClient.patch(`/accounts/cloudstore/${id}/`, payload);
    return response;
  } catch (error) {
    console.error('Update Cloud Store Status Error:', error);
    throw error;
  }
};

export const UpdateCloudStore = async (id, payload) => {
  try {
    const response = await apiClient.put(`/accounts/cloudstore/${id}/`, payload);
    return response;
  } catch (error) {
    console.error('Update Cloud Store Error:', error);
    throw error;
  }
};

export const GetCloudStoreDetail = async (id) => {
  try {
    const response = await apiClient.get(`/accounts/cloudstore/${id}/`);
    return response;
  } catch (error) {
    console.error('Get Cloud Store Detail Error:', error);
    throw error;
  }
};

export const GetCloudStores = async ({ page = 1, length = 10, is_active = true, cs_code_name, cs_addr, user_name, mobile, email } = {}) => {
  try {
    const params = new URLSearchParams();
    params.append('page', page);
    params.append('length', length);

    if (is_active !== undefined && is_active !== null) params.append('is_active', is_active);
    if (cs_code_name) params.append('cs_code_name', cs_code_name);
    if (cs_addr) params.append('cs_addr', cs_addr);
    if (user_name) params.append('user_name', user_name);
    if (mobile) params.append('mobile', mobile);
    if (email) params.append('email', email);

    const response = await apiClient.get(`/accounts/cloudstore/?${params.toString()}`);
    return response;
  } catch (error) {
    console.error('Get Cloud Stores Error:', error);
    throw error;
  }
};

const isMockOrEmptyToken = () => {
  const token = Cookies.get("access-token") || localStorage.getItem("access-token");
  return !token || (typeof token === 'string' && (token.startsWith('mock_token_') || token.startsWith('mock_')));
};

export const GetSuppliers = async ({ page = 1, length = 10, is_active = true, search } = {}) => {
  if (isMockOrEmptyToken()) {
    return getAllSupplier({ page, length, is_active, search });
  }
  try {
    const params = new URLSearchParams();
    params.append('page', page);
    params.append('length', length);

    if (is_active !== undefined && is_active !== null && is_active !== '') params.append('is_active', is_active);
    if (search) params.append('search', search);

    const response = await apiClient.get(`/accounts/supplier/?${params.toString()}`);
    return response;
  } catch (error) {
    console.error('Get Suppliers Error:', error);
    if (error?.response?.status === 401 || error?.response?.data?.code === 'token_not_valid') {
      return getAllSupplier({ page, length, is_active, search });
    }
    throw error;
  }
};

export const CreateSupplier = async (payload) => {
  if (isMockOrEmptyToken()) {
    return addSupplier(payload);
  }
  try {
    const response = await apiClient.post(`/accounts/supplier/`, payload);
    return response;
  } catch (error) {
    console.error('Create Supplier Error:', error);
    if (error?.response?.status === 401 || error?.response?.data?.code === 'token_not_valid') {
      return addSupplier(payload);
    }
    throw error;
  }
};

export const UpdateSupplierStatus = async (slug, payload) => {
  if (isMockOrEmptyToken()) {
    return updateSupplier(slug, payload);
  }
  try {
    const response = await apiClient.patch(`/accounts/supplier/${slug}/`, payload);
    return response;
  } catch (error) {
    console.error('Update Supplier Status Error:', error);
    if (error?.response?.status === 401 || error?.response?.data?.code === 'token_not_valid') {
      return updateSupplier(slug, payload);
    }
    throw error;
  }
};

export const GetSupplierDetail = async (slug) => {
  if (isMockOrEmptyToken()) {
    return getSupplierById(slug);
  }
  try {
    const response = await apiClient.get(`/accounts/supplier/${slug}/`);
    return response;
  } catch (error) {
    console.error('Get Supplier Detail Error:', error);
    if (error?.response?.status === 401 || error?.response?.data?.code === 'token_not_valid') {
      return getSupplierById(slug);
    }
    throw error;
  }
};

export const UpdateSupplier = async (slug, payload) => {
  if (isMockOrEmptyToken()) {
    return updateSupplier(slug, payload);
  }
  try {
    const response = await apiClient.put(`/accounts/supplier/${slug}/`, payload);
    return response;
  } catch (error) {
    console.error('Update Supplier Error:', error);
    if (error?.response?.status === 401 || error?.response?.data?.code === 'token_not_valid') {
      return updateSupplier(slug, payload);
    }
    throw error;
  }
};

let statesCache = null;

export const GetL1Users = async ({ page = 1, length = 10, is_active = true, user_type, search } = {}) => {
  try {
    const params = new URLSearchParams();
    params.append('page', page);
    params.append('length', length);

    if (is_active !== undefined && is_active !== null && is_active !== '') params.append('is_active', is_active);
    if (user_type) params.append('user_type', user_type);
    if (search) params.append('search', search);

    const response = await apiClient.get(`/accounts/L1user/?${params.toString()}`, { metadata: { skipGlobalLoading: true } });
    return response;
  } catch (error) {
    console.error('Get L1 Users Error:', error);
    throw error;
  }
};

export const CreateL1User = async (payload) => {
  try {
    const response = await apiClient.post(`/accounts/L1user/`, payload);
    return response;
  } catch (error) {
    console.error('Create L1 User Error:', error);
    throw error;
  }
};

export const GetL1UserDetail = async (id) => {
  try {
    const response = await apiClient.get(`/accounts/L1user/${id}/`);
    return response;
  } catch (error) {
    console.error('Get L1 User Detail Error:', error);
    throw error;
  }
};

export const UpdateL1UserStatus = async (id, payload) => {
  try {
    const response = await apiClient.patch(`/accounts/L1user/${id}/`, payload);
    return response;
  } catch (error) {
    console.error('Update L1 User Status Error:', error);
    throw error;
  }
};

export const UpdateL1User = async (id, payload) => {
  try {
    const response = await apiClient.put(`/accounts/L1user/${id}/`, payload);
    return response;
  } catch (error) {
    console.error('Update L1 User Error:', error);
    throw error;
  }
};

export const GetStates = async () => {
  try {
    if (statesCache) return statesCache;

    const response = await apiClient.get(`/helper/states/`);
    const data = response.data?.data;

    if (Array.isArray(data) && data.length > 0) {
      statesCache = data.map((s) => s?.value || s?.key);
      return statesCache;
    }

    return [];
  } catch (error) {
    console.error('Get States Error:', error);
    return [];
  }
};
