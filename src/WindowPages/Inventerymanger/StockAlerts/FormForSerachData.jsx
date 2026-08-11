// FormForSerachData.jsx
import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { toast } from 'sonner';
import { getSuggestion } from '../../../lib/dummyData';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getApiError } from '../../../lib/error';

const FormForSerachData = ({ isOpen, onClose, onApplyFilters, initialFilters = {} }) => {
  const [formData, setFormData] = useState({
    name: '',
    category_id: '',
    subcategory_id: '',
    brand_id: '',
    dietary_preference: '',
    is_expire: false
  });

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch categories, subcategories, and brands from suggestion API
  useEffect(() => {
    if (isOpen) {
      fetchFilterOptions();
      // Reset form data when dialog opens
      setFormData({
        name: initialFilters.name || '',
        category_id: initialFilters.category_id || '',
        subcategory_id: initialFilters.subcategory_id || '',
        brand_id: initialFilters.brand_id || '',
        dietary_preference: initialFilters.dietary_preference || '',
        is_expire: initialFilters.is_expire || false
      });
    }
  }, [isOpen, initialFilters]);

  const fetchFilterOptions = async () => {
    setIsLoading(true);
    try {
      const response = await getSuggestion({ params: { length: 100 } });
      
      console.log("Suggestion API Response:", response?.data);
      
      if (response?.data) {
        // Set categories from response
        if (response.data.categories && Array.isArray(response.data.categories)) {
          setCategories(response.data.categories);
          console.log("Categories loaded:", response.data.categories);
        }

        // Set subcategories from response
        if (response.data.subcategories && Array.isArray(response.data.subcategories)) {
          setSubCategories(response.data.subcategories);
          console.log("SubCategories loaded:", response.data.subcategories);
        }

        // Set brands from response
        if (response.data.brands && Array.isArray(response.data.brands)) {
          setBrands(response.data.brands);
          console.log("Brands loaded:", response.data.brands);
        }
      }
    } catch (error) {
      console.error('Error fetching filter options:', error);
      toast.error(getApiError(error, 'Failed to load filter options'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Build filter payload
    const filters = {};
    
    if (formData.name) filters.name = formData.name;
    if (formData.category_id) filters.category_id = parseInt(formData.category_id);
    if (formData.subcategory_id) filters.subcategory_id = parseInt(formData.subcategory_id);
    if (formData.brand_id) filters.brand_id = parseInt(formData.brand_id);
    if (formData.dietary_preference) filters.dietary_preference = formData.dietary_preference;
    if (formData.is_expire) filters.is_expire = formData.is_expire;
    
    console.log("Applying filters with IDs:", filters);
    
    onApplyFilters(filters);
    onClose();
    toast.success('Filters applied successfully');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      category_id: '',
      subcategory_id: '',
      brand_id: '',
      dietary_preference: '',
      is_expire: false
    });
    onApplyFilters({});
    onClose();
    toast.success('Filters reset successfully');
  };

  // Footer buttons
  const footerButtons = (
    <div className="flex gap-3">
      <button
        type="submit"
        form="filter-form"
        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
      >
        <Search size={18} />
        Apply Filters
      </button>
      <button
        type="button"
        onClick={handleReset}
        className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
      >
        Reset All
      </button>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Advanced Filters"
      size="lg"
      showCloseButton={true}
      closeOnClickOutside={true}
      closeOnEsc={true}
      footer={footerButtons}
    >
      <form id="filter-form" onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Product Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>

        {/* Category, Subcategory, Brand - Same Line */}
        <div className="grid grid-cols-3 gap-3">
          {/* Category Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              disabled={isLoading}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>

          {/* Sub Category Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sub Category
            </label>
            <select
              name="subcategory_id"
              value={formData.subcategory_id}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              disabled={isLoading}
            >
              <option value="">All Subcategories</option>
              {subCategories.map((subCategory) => (
                <option key={subCategory.id} value={subCategory.id}>
                  {subCategory.sub_category_name}
                </option>
              ))}
            </select>
          </div>

          {/* Brand Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Brand
            </label>
            <select
              name="brand_id"
              value={formData.brand_id}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              disabled={isLoading}
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.brand_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dietary Preference and Expire Checkbox - Same Line */}
        <div className="grid grid-cols-2 gap-3">
          {/* Dietary Preference */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dietary Preference
            </label>
            <select
              name="dietary_preference"
              value={formData.dietary_preference}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">All</option>
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
              <option value="Vegan">Vegan</option>
            </select>
          </div>

          {/* Expire Checkbox */}
          <div className="flex items-end">
            <div className="flex items-center gap-2 pb-2">
              <input
                type="checkbox"
                name="is_expire"
                id="is_expire"
                checked={formData.is_expire}
                onChange={handleChange}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <label htmlFor="is_expire" className="text-sm font-medium text-gray-700">
                Show Expiring Products Only
              </label>
            </div>
          </div>
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="text-center py-4">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
            <p className="text-sm text-gray-500 mt-2">Loading options...</p>
          </div>
        )}
      </form>
    </Dialog>
  );
};

export default FormForSerachData;