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
    console.log('response s3 :', response)

    toast.success('File uploaded successfully!');
    return response;
  } catch (error) {
    console.error('File upload error:', error);
    toast.error(getErrorMessage(error) || 'Failed to upload file');
    throw error;
  }
};

// Get all units
export const getUnits = async (params = {}) => {
  try {
    const response = await apiClient.get('/prod/units/', { params });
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


// Get all brands with pagination and search
export const getBrands = async (params = {}) => {
  try {
    const response = await apiClient.get('/prod/brand/', { params });
    return response;
  } catch (error) {
    console.error('Get Brands Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};
export const addBrand = async (payload) => {
  console.log('payload:', payload)
  try {
    const response = await apiClient.post('/prod/brand/', payload);
    toast.success('Brand added successfully!');
    return response;
  } catch (error) {
    console.error('Add Unit Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to add unit');
    throw error;
  }
};

export const updateBrand = async (id, data) => {
  try {
    const response = await apiClient.put(`/prod/brand/${id}/`, data);
    toast.success('Brand updated successfully!');
    return response;
  } catch (error) {
    console.error('Update Brand Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to update brand');
    throw error;
  }
};

export const deleteBrand = async (id) => {
  try {
    const response = await apiClient.delete(`/prod/brand/${id}/`);
    toast.success('Brand deleted successfully!');
    return response;
  } catch (error) {
    console.error('Delete Brand Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to delete brand');
    throw error;
  }
};


// Categories APIs
export const getCategories = async (params = {}) => {
  try {
    const response = await apiClient.get('/prod/categories/', { params });
    return response;
  } catch (error) {
    console.error('Get Categories Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

export const addCategory = async (payload) => {
  try {
    const response = await apiClient.post('/prod/categories/', payload);
    toast.success('Category added successfully!');
    return response;
  } catch (error) {
    console.error('Add Category Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to add category');
    throw error;
  }
};

export const updateCategory = async (id, data) => {
  try {
    const response = await apiClient.put(`/prod/categories/${id}/`, data);
    toast.success('Category updated successfully!');
    return response;
  } catch (error) {
    console.error('Update Category Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to update category');
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try {
    const response = await apiClient.delete(`/prod/categories/${id}/`);
    toast.success('Category deleted successfully!');
    return response;
  } catch (error) {
    console.error('Delete Category Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to delete category');
    throw error;
  }
};

// Sub-categories APIs
export const getSubcategories = async (params = {}) => {
  try {
    const response = await apiClient.get('/prod/sub-categories/', { params });
    return response;
  } catch (error) {
    console.error('Get Subcategories Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

export const addSubcategory = async (payload) => {
  try {
    const response = await apiClient.post('/prod/sub-categories/', payload);
    toast.success('Subcategory added successfully!');
    return response;
  } catch (error) {
    console.error('Add Subcategory Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to add subcategory');
    throw error;
  }
};

export const updateSubcategory = async (id, data) => {
  try {
    const response = await apiClient.put(`/prod/sub-categories/${id}/`, data);
    toast.success('Subcategory updated successfully!');
    return response;
  } catch (error) {
    console.error('Update Subcategory Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to update subcategory');
    throw error;
  }
};

export const deleteSubcategory = async (id) => {
  try {
    const response = await apiClient.delete(`/prod/sub-categories/${id}/`);
    toast.success('Subcategory deleted successfully!');
    return response;
  } catch (error) {
    console.error('Delete Subcategory Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to delete subcategory');
    throw error;
  }
};

// Products APIs
export const addProduct = async (payload) => {
  try {
    const response = await apiClient.post('/prod/product/', payload);
    toast.success('Product added successfully!');
    return response;
  } catch (error) {
    console.error('Add Product Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to add product');
    throw error;
  }
};

export const updateProduct = async (id, payload) => {
  try {
    const response = await apiClient.put(`/prod/product/${id}/`, payload);
    toast.success('Product updated successfully!');
    return response;
  } catch (error) {
    console.error('Update Product Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to update product');
    throw error;
  }
};

// Get all products with pagination and search
export const getProducts = async (params = {}) => {
  try {
    const response = await apiClient.get('/prod/product/', { params });
    return response;
  } catch (error) {
    console.error('Get Products Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const response = await apiClient.delete(`/prod/product/${id}/`);
    toast.success('Product deleted successfully!');
    return response;
  } catch (error) {
    console.error('Delete Product Error:', error);
    toast.error(getErrorMessage(error) || 'Failed to delete product');
    throw error;
  }
};

export const getUserProfile = async () => {
  try {
    const response = await apiClient.get('/accounts/profile/');
    return response;
  } catch (error) {
    console.error('Get User Profile Error:', error);
    toast.error(getErrorMessage(error));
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
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Im_Api.js
export const getStockAlert = async (payload) => {
  try {
    // payload should contain params object with query parameters
    const response = await apiClient.get('/prod/product_stock/', {
      params: payload.params || payload
    });
    return response;
  } catch (error) {
    console.error('Get Stock Alert Error:', error);
    toast.error(getErrorMessage(error));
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
    console.error('Get Stock Alert Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};
// Add this new function for banner product suggestions
export const getBannerProducts = async (payload) => {
  try {
    const response = await apiClient.get('/prod/banner_sugg/', {
      params: payload.params || payload
    });
    return response;
  } catch (error) {
    console.error('Get Banner Products Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Add this to your Im_Api.js file

export const getAllBanner = async (payload) => {
  try {
    const response = await apiClient.get('/prod/banner/', {
      params: payload.params || payload
    });
    return response;
  } catch (error) {
    console.error('Get Banner Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Update the deleteBanner function in Im_Api.js
export const deleteBanner = async (payload) => {
  try {
    const response = await apiClient.delete('/prod/banner/', {
      data: payload // Send banner_ids in the request body
    });
    return response;
  } catch (error) {
    console.error('Delete Banner Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

export const createBanner = async (payload) => {
  try {
    const response = await apiClient.post('/prod/banner/', payload);
    return response;
  } catch (error) {
    console.error('Create Banner Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Get single product by slug for editing
// Add this to your Im_Api.js file

// Get product by both ID and slug (for editing)
export const getProductByIdAndSlug = async (id, slug) => {
  try {
    const response = await apiClient.get(`/prod/product/${id}/${slug}/`);
    return response;
  } catch (error) {
    console.error('Get Product By ID and Slug Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Keep the existing getProductBySlug for backward compatibility
export const getProductBySlug = async (slug) => {
  try {
    const response = await apiClient.get(`/prod/product/${slug}/`);
    return response;
  } catch (error) {
    console.error('Get Product By Slug Error:', error);
    toast.error(getErrorMessage(error));
    throw error;
  }
};

// Update existing banner by ID
// Update banner using its slug (e.g., "1-banner1-623y3")
export const updateBanner = async (slug, payload) => {
  return await apiClient.put(`/prod/banner/${slug}/`, payload);
};

// Get banner details by slug
export const getBannerDetail = async (slug, config = {}) => {
  return await apiClient.get(`/prod/banner/${slug}/`, config);
};