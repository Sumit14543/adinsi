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
           error.response?.non_field_errors || 
           error.non_field_errors || 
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

        toast.success('File uploaded successfully!');
        return response;
    } catch (error) {
        console.error('File upload error:', error);
        toast.error(getErrorMessage(error) || 'Failed to upload file');
        throw error;
    }
};

// Get all units
export const getUnits = async () => {
  try {
    const response = await apiClient.get('/prod/units/');
    return response;
  } catch (error) {
    console.error('Get Units Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Add a new unit
export const addUnit = async (unit_name, unit_value, unit_type, description) => {
  try {
    const response = await apiClient.post('/prod/units/', {
      unit_name,
      unit_value,
      unit_type,
      description,
    });
    toast.success('Unit added successfully!');
    return response;
  } catch (error) {
    console.error('Add Unit Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to add unit');
    throw error;
  }
};

// Update an existing unit
export const updateUnit = async (id, data) => {
  try {
    const response = await apiClient.put(`/prod/units/${id}/`, data);
    toast.success('Unit updated successfully!');
    return response;
  } catch (error) {
    console.error('Update Unit Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to update unit');
    throw error;
  }
};

// Delete a unit
export const deleteUnit = async (id) => {
  try {
    const response = await apiClient.delete(`/prod/units/${id}/`);
    toast.success('Unit deleted successfully!');
    return response;
  } catch (error) {
    console.error('Delete Unit Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to delete unit');
    throw error;
  }
};