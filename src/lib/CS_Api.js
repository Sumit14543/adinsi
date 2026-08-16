import axios from "axios";
import Cookies from "js-cookie";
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
      Cookies.remove("access-token");
      sessionStorage.clear();
      if (typeof window !== "undefined" && !window.location.pathname.includes('/login')) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Helper function to extract error message
const getErrorMessage = (error) => {
  return error.response?.data?.non_field_errors ||
    error.response?.data?.message ||
    error.response?.data?.detail ||
    "An unexpected error occurred";
};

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

export const GetCloudStores = async ({ page = 1, length = 10, is_active, cs_code_name, cs_addr, user_name, mobile, email } = {}) => {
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

export const DEFAULT_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];

let statesCache = null;

export const GetL1Users = async ({ page = 1, length = 10 } = {}) => {
  try {
    const response = await apiClient.get(`/accounts/L1user/?page=${page}&length=${length}`);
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

    statesCache = [...DEFAULT_STATES];
    return statesCache;
  } catch (error) {
    console.error('Get States Error:', error);
    statesCache = [...DEFAULT_STATES];
    return statesCache;
  }
};
