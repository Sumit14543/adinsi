import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";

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
        //    error.response?.non_field_errors || 
        //    error.non_field_errors || 
        "An unexpected error occurred";
};

export const loginApi = async (username, password) => {
    try {
        // No need to manually construct URL – axios uses baseURL + path
        console.log('Request URL:', apiClient.defaults.baseURL + '/accounts/login/');

        const response = await apiClient.post("/accounts/login/", {
            email_or_username: username,
            password: password
        });

        toast.success("Login successful!");

        return {
            success: true,
            data: response.data,
            access_token: response.data.access_token,
            refresh_token: response.data.refresh_token
        };
    } catch (error) {
        console.error("Login Initiate Error:", error);
        const errorMessage = getErrorMessage(error);
        toast.error(errorMessage);
        return {
            success: false,
            error: errorMessage,
            status: error.response?.status
        };
    }
};

export const refreshtokenApi = async (refresh_token) => {
    try {
        const response = await apiClient.post(`/accounts/refresh_token/`,{
            refresh_token:refresh_token
        });
        return response;
    }
    catch (error) {
        console.error('Referesh Token  Error:', error);
        toast.error(getErrorMessage(error));
        throw error;
    }
};

export const logoutApi = async (refresh_token) => {
    try {
        const response = await apiClient.post(`/accounts/logout/`,{
            refresh_token:refresh_token
        });
        return response;
    }
    catch (error) {
        console.error('Logout Error:', error);
        toast.error(getErrorMessage(error));
        throw error;
    }
};
// lib/api.js
export const getAllStores = async (page = 1, length = 10, is_active = null, filters = {}) => {
    try {
        const params = new URLSearchParams();
        params.append('page', page);
        params.append('length', length);
        if (is_active !== null) params.append('is_active', is_active);

        // Optional filters
        if (filters.cs_code_name) params.append('cs_code_name', filters.cs_code_name);
        if (filters.cs_addr) params.append('cs_addr', filters.cs_addr);
        if (filters.user_name) params.append('user_name', filters.user_name);
        if (filters.mobile) params.append('mobile', filters.mobile);
        if (filters.email) params.append('email', filters.email);

        const response = await apiClient.get(`/accounts/admin_reg/?${params.toString()}`);
        return response;
    } catch (error) {
        console.error("Get Stores Error:", error);
        throw error;
    }
};

export const AddNewStore = async (payload) => {
    try {
        const response = await apiClient.post('/accounts/admin_reg/', payload);
        toast.success("Store added successfully!");
        return response;
    }
    catch (error) {
        console.log('Add new store Error:', error.response?.data?.non_field_errors[0]);
        // toast.error(getErrorMessage(error));
        throw error;
    }
};

export const UpdateCloudeStore = async (id, payload) => {
    try {
        const response = await apiClient.put(`/accounts/cloudstore/${id}/`, payload);
        toast.success("Store updated successfully!");
        return response;
    }
    catch (error) {
        console.error('Update store Error:', error);
        toast.error(getErrorMessage(error));
        throw error;
    }
};

export const CloudeStoreById = async (id) => {
    try {
        const response = await apiClient.get(`/accounts/cloudstore/${id}/`);
        return response;
    }
    catch (error) {
        console.error('Get store by ID Error:', error);
        toast.error(getErrorMessage(error));
        throw error;
    }
};

export const DeleteClodeStore = async (id) => {
    try {
        const response = await apiClient.delete(`/accounts/cloudstore/${id}/`);
        toast.success("Store deleted successfully!");
        return response;
    }
    catch (error) {
        console.error('Delete store Error:', error);
        toast.error(getErrorMessage(error));
        throw error;
    }
};

export default apiClient;