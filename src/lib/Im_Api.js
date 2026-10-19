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

// Helper function to extract error message
const getErrorMessage = (error) => {
  return error.response?.data?.non_field_errors ||
    error.response?.non_field_errors ||
    error.non_field_errors ||
    error.response?.data?.message ||
    error.response?.data?.detail ||
    "An unexpected error occurred";
};

export const S3_Uplaod_Photo = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file); // 'file' is the key expected by the API

    const response = await apiClient.post('/helper/s3file_api/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log('response s3 :', response)

    return response;
  } catch (error) {
    console.error('File upload error:', error);
    throw error;
  }
};

export const getUserProfile = async () => {
  try {
    const response = await apiClient.get('/accounts/profile/');
    return response;
  } catch (error) {
    console.error('Get User Profile Error:', error);
    throw error;
  }
};

// In your Im_Api.js file
export const updateUserProfile = async (payload) => {
  try {
    const response = await apiClient.put('/accounts/profile/', payload);
    return response;
  } catch (error) {
    console.error('Update User Profile Error:', error);
    throw error;
  }
};

export const getSuggestion = async (payload) => {
  try {
    // payload should contain params object with query parameters
    const response = await apiClient.get('/prod/suggestion/', {
      params: payload.params || payload
    });
    return response;
  } catch (error) {
    console.error('Get Suggestion Error:', error);
    throw error;
  }
};
