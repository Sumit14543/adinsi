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
            
            const isAuthEndpoint = error.config?.url?.includes('/accounts/login/') || 
                                   error.config?.url?.includes('/accounts/refresh_token/') ||
                                   error.config?.url?.includes('/accounts/ping/');
            
            if (!isAuthEndpoint) {
                const token = Cookies.get("access-token") || localStorage.getItem("access-token");
                if (typeof token === 'string' && (token.startsWith('mock_token_') || token.startsWith('mock_'))) {
                    // Do not logout or redirect if using mock token in frontend development
                    return Promise.reject(error);
                }
                Cookies.remove("access-token");
                Cookies.remove("refresh-token");
                localStorage.removeItem("access-token");
                localStorage.removeItem("refresh-token");
                localStorage.removeItem("user");
                sessionStorage.clear();
                if (typeof window !== "undefined" && !window.location.pathname.includes('/login')) {
                    window.location.href = "/login";
                }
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

export const loginApi = async (username, password) => {
    try {
        // No need to manually construct URL – axios uses baseURL + path
        console.log('Request URL:', apiClient.defaults.baseURL + '/accounts/login/');

        const response = await apiClient.post("/accounts/login/", {
            username: username,
            password: password
        });

        return {
            success: true,
            data: response.data,
            access_token: response.data.access_token,
            refresh_token: response.data.refresh_token
        };
    } catch (error) {
        console.error("Login Initiate Error:", error);
        const errorMessage = getErrorMessage(error);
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
        throw error;
    }
};

export const logoutApi = async (refresh_token) => {
    try {
        const payload = refresh_token ? { refresh_token: refresh_token } : {};
        const response = await apiClient.post(`/accounts/logout/`, payload);
        return response;
    }
    catch (error) {
        console.error('Logout Error:', error);
        return null;
    }
};

export const pingApi = async () => {
    try {
        const response = await apiClient.get("/accounts/ping/");
        return response;
    }
    catch (error) {
        console.error('Ping API Error:', error);
        throw error;
    }
};

export default apiClient;