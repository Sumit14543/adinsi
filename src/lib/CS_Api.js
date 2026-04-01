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

export const CsUserReg = async (first_name,last_name,email,mobile,user_type) => {
    try {
        const response = await apiClient.post(`/accounts/cs_user/${user_type}/`,{
            first_name:first_name,
            last_name:last_name,
            mobile:mobile,
            email:email,
            user_type:user_type

        });
        toast.success("User Created  successfully!");
        return response;
    }
    catch (error) {
        console.error('User Create  Error:', error);
        toast.error(getErrorMessage(error));
        throw error;
    }
};

export const CSgetAllusers = async (page = 1, length = 10,  filters = {}) => {
    try {
        const params = new URLSearchParams();
        params.append('page', page);
        params.append('length', length);
        

        // Optional filters
        if (filters.user_name) params.append('user_name', filters.user_name);
        if (filters.mobile) params.append('mobile', filters.mobile);
        if (filters.email) params.append('email', filters.email);
        
        const response = await apiClient.get(`/accounts/cs_user/IM/?${params.toString()}`);
        return response;
    } catch (error) {
        console.error("Get Stores Error:", error);
        throw error;
    }
};

export const CSupdateUser = async ({ id, first_name, last_name, user_type, is_active }) => {
  try {
    const payload = {
      first_name,
      last_name,
      user_type,
    };
    if (is_active !== undefined) payload.status = is_active; // only include if provided

    console.log("payload:",payload)

    const response = await apiClient.put(`/accounts/user_cs/${user_type}/${id}/`, payload);
    toast.success("User updated successfully!");
    return response;
  } catch (error) {
    console.error('User Update Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

export const CsUserById = async (payload) => {
  try {
    

    console.log("payload:",payload)

    const response = await apiClient.get(`/accounts/user_cs/${payload.user_type}/${payload.id}/`);
    toast.success("User searched by id successfully!");
    return response;
  } catch (error) {
    console.error('User searched by id  Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

export const CsGetAllDeliveryBoys = async (payload) => {
  try {
    console.log("payload:", payload);
    
    // The payload should contain params for the GET request
    const response = await apiClient.get(`/accounts/cs_user/DM/`, {
      params: payload.params // This will add query parameters to the URL
    });
    
    return response;
  } catch (error) {
    console.error('Fetch Delivery Partners Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};


