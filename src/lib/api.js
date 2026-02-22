import axios from "axios";
import Cookies from "js-cookie";

const BASE_URL = '/api' // 'http://api.adinsi.com/'; // or use '/api' with proxy

const apiClient = axios.create({
    baseURL: BASE_URL,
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

// Response interceptor - FIXED
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {  // Added missing error parameter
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

export const loginApi = async (username, password) => {
    try {
        const response = await apiClient.post("/accounts/login/", {
            email_or_username: username,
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
        return {
            success: false,
            error: error.response?.data?.message || error.message || "Login failed",
            status: error.response?.status
        };
    }
};

export const getAllStores = async () => {
    try {
        const response = await apiClient.get('/accounts/admin_reg/')
        return response;

    }
    catch (error) {
        console.error("Login Initiate Error:", error);
        throw error;
    }
}

export default apiClient;


export const AddNewStore = async (payload) => {
    try {
        const response = await apiClient.post('/accounts/admin_reg/', payload);
        return response;

    }
    catch (error) {
        console.error('Add new store Erroe:', error);
        throw error;
    }
}

export const UpdateCloudeStore = async (id,payload) => {
    try {
        const response = await apiClient.put(`/accounts/cloudstore/${id}/`, payload);
        return response;

    }
    catch (error) {
        console.error('Add new store Erroe:', error);
        throw error;
    }
}

export const CloudeStoreById = async (id) => {
    try {
        const response = await apiClient.get(`/accounts/cloudstore/${id}/`);
        return response;

    }
    catch (error) {
        console.error('Add new store Erroe:', error);
        throw error;
    }
}



export const DeleteClodeStore = async (id) => {
    try {
        const response = await apiClient.delete(`/accounts/cloudstore/${id}/`, );
        return response;

    }
    catch (error) {
        console.error('Add new store Erroe:', error);
        throw error;
    }
}