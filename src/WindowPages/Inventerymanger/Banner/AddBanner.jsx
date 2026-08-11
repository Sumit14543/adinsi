import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import { FiUploadCloud, FiX, FiLoader, FiSearch, FiCheck } from 'react-icons/fi';
import { Image as ImageIcon, Calendar } from 'lucide-react';
import { createBanner, getBannerProducts, S3_Uplaod_Photo, getSuggestion } from '../../../lib/dummyData';
import { istToGmt } from '../../../utils/dateTimeUtils'; // ✅ Import conversion function
import { getApiError } from '../../../lib/error';

const AddBanner = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  // Form state
  const [bannerName, setBannerName] = useState('');
  const [priority, setPriority] = useState(0);
  const [productList, setProductList] = useState([]);
  const [startTime, setStartTime] = useState('');
  const [expiryTime, setExpiryTime] = useState('');
  
  // Filter states
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [productSearch, setProductSearch] = useState('');
  
  // Products state
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  
  // Image state
  const [bannerImage, setBannerImage] = useState(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  // Loading state
  const [loading, setLoading] = useState(false);
  const [loadingFilters, setLoadingFilters] = useState(false);

  const rowsPerPage = 10;

  // Fetch categories and subcategories on mount
  useEffect(() => {
    fetchFilters();
  }, []);

  const fetchFilters = async () => {
    setLoadingFilters(true);
    try {
      const response = await getSuggestion({
        params: {
          length: 100,
          page: 1
        }
      });
      
      if (response?.status === 200) {
        const data = response.data;
        if (data.categories) setCategories(data.categories);
        if (data.subcategories) setSubcategories(data.subcategories);
      }
    } catch (error) {
      console.error('Error fetching filters:', error);
      toast.error(getApiError(error, 'Failed to load categories'));
    } finally {
      setLoadingFilters(false);
    }
  };

  // Fetch products based on filters using getBannerProducts API
  const fetchProducts = useCallback(async () => {
    setProductsLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
      };
      
      if (productSearch) params.search = productSearch;
      if (selectedCategory) params.category_id = selectedCategory;
      if (selectedSubcategory) params.subcategory_id = selectedSubcategory;
      
      const response = await getBannerProducts({ params });
      
      if (response?.status === 200) {
        const data = response.data;
        setProducts(data.products || data.data || []);
        setTotalProducts(data.recordsTotal || data.total || 0);
        setTotalPages(Math.ceil((data.recordsTotal || data.total || 0) / rowsPerPage));
      } else {
        setProducts([]);
        setTotalProducts(0);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(getApiError(error, 'Failed to load products'));
      setProducts([]);
    } finally {
      setProductsLoading(false);
    }
  }, [currentPage, productSearch, selectedCategory, selectedSubcategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [productSearch, selectedCategory, selectedSubcategory]);

  const getFilteredSubcategories = () => {
    if (!selectedCategory) return [];
    return subcategories.filter(sub => sub.category__id === parseInt(selectedCategory));
  };

  const handleProductSelect = (product) => {
    const isSelected = productList.some(p => p.slug === product.slug);
    if (isSelected) {
      setProductList(productList.filter(p => p.slug !== product.slug));
      toast.info(`Removed ${product.name}`);
    } else {
      setProductList([...productList, product]);
      toast.success(`Added ${product.name}`);
    }
  };

  const handleRemoveProduct = (productSlug, productName) => {
    setProductList(productList.filter(p => p.slug !== productSlug));
    toast.info(`Removed ${productName}`);
  };

  const handleSelectAllCurrentPage = () => {
    const newProducts = [...productList];
    let addedCount = 0;
    products.forEach(product => {
      if (!newProducts.some(p => p.slug === product.slug)) {
        newProducts.push(product);
        addedCount++;
      }
    });
    setProductList(newProducts);
    if (addedCount > 0) toast.success(`Added ${addedCount} products from current page`);
  };

  const handleClearAll = () => {
    setProductList([]);
    toast.info('All products cleared');
  };

  const uploadImage = async (file) => {
    setImageUploading(true);
    try {
      const response = await S3_Uplaod_Photo(file);
      const { key, presigned_url } = response.data;
      setBannerImage({
        file,
        uploaded: true,
        key: key,
        url: presigned_url,
        loading: false
      });
      toast.success('Image uploaded successfully');
      return key;
    } catch (error) {
      console.error('Upload failed:', error);
      toast.error(getApiError(error, 'Failed to upload image'));
      setBannerImage(null);
      return null;
    } finally {
      setImageUploading(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Image size should be less than 10MB');
        return;
      }
      setBannerImage({
        file,
        uploaded: false,
        key: null,
        url: URL.createObjectURL(file),
        loading: true
      });
      await uploadImage(file);
    }
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        if (file.size > 10 * 1024 * 1024) {
          toast.error('Image size should be less than 10MB');
          return;
        }
        setBannerImage({
          file,
          uploaded: false,
          key: null,
          url: URL.createObjectURL(file),
          loading: true
        });
        await uploadImage(file);
      } else {
        toast.error('Please upload an image file');
      }
    }
  }, []);

  const removeImage = (e) => {
    e.stopPropagation();
    setBannerImage(null);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const getNowISO = () => {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  };

  const [minDateTime, setMinDateTime] = useState(getNowISO());
  const handleFocus = () => setMinDateTime(getNowISO());

  const validateForm = () => {
    if (!bannerName.trim()) {
      toast.error('Banner name is required');
      return false;
    }
    if (!bannerImage?.uploaded) {
      toast.error('Please upload a banner image');
      return false;
    }
    if (productList.length === 0) {
      toast.error('Please select at least one product');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const payload = {
        banner_name: bannerName,
        banner_image: bannerImage.key,
        product_list: productList.map(p => p.id),
        priority: priority
      };
      
      // ✅ Convert local IST datetime to UTC before sending
      if (startTime) {
        payload.start_time = istToGmt(startTime);
      }
      if (expiryTime) {
        payload.expiry_time = istToGmt(expiryTime);
      }
      
      const response = await createBanner(payload);
      
      if (response?.status === 200 || response?.status === 201) {
        toast.success(`Banner "${bannerName}" created successfully with ${productList.length} products`);
        navigate('/dashboard/banner');
      } else {
        toast.error(getApiError(response, 'Failed to create banner'));
      }
    } catch (error) {
      console.error('Error creating banner:', error);
      toast.error(error.response?.data?.message || 'Failed to create banner');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/dashboard/banner');
  };

  return (
    <div className="px-4 md:px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-50">
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <Title title="Add New Banner" />
      </div>

      <form onSubmit={handleSubmit} className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8 space-y-8">
          {/* Banner Name and Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Banner Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={bannerName}
                onChange={(e) => setBannerName(e.target.value)}
                required
                disabled={loading}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                placeholder="Enter banner name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(parseInt(e.target.value))}
                disabled={loading}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
              >
                <option value={0}>Low (0)</option>
                <option value={1}>Normal (1)</option>
                <option value={2}>High (2)</option>
                <option value={3}>Highest (3)</option>
              </select>
            </div>
          </div>

          {/* Category and Subcategory Filters */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter Products</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setSelectedSubcategory('');
                  }}
                  disabled={loadingFilters}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.category_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subcategory
                </label>
                <select
                  value={selectedSubcategory}
                  onChange={(e) => setSelectedSubcategory(e.target.value)}
                  disabled={!selectedCategory || loadingFilters}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                >
                  <option value="">All Subcategories</option>
                  {getFilteredSubcategories().map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.sub_category_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Product Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Products
            </label>
            <div className="relative">
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Search by product name..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 pr-10 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
              />
              <FiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          {/* Products List */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Select Products <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                {products.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSelectAllCurrentPage}
                    className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Select All Current Page
                  </button>
                )}
                {productList.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-xs text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear All ({productList.length})
                  </button>
                )}
              </div>
            </div>
            
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              {productsLoading ? (
                <div className="p-8 text-center">
                  <FiLoader className="w-6 h-6 animate-spin mx-auto text-gray-400" />
                  <p className="text-sm text-gray-500 mt-2">Loading products...</p>
                </div>
              ) : products.length > 0 ? (
                <>
                  <div className="max-h-80 overflow-y-auto">
                    {products.map((product) => {
                      const isSelected = productList.some(p => p.slug === product.slug);
                      return (
                        <div
                          key={product.slug || product.id}
                          onClick={() => handleProductSelect(product)}
                          className={`w-full px-4 py-3 cursor-pointer hover:bg-gray-50 flex items-center justify-between border-b border-gray-100 last:border-0 transition-colors ${
                            isSelected ? 'bg-green-50' : ''
                          }`}
                        >
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">{product.name}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <p className="text-xs text-gray-500">SKU: {product.product_sku}</p>
                              {product.category__category_name && (
                                <p className="text-xs text-gray-500">
                                  Category: {product.category__category_name}
                                </p>
                              )}
                            </div>
                          </div>
                          {isSelected && (
                            <FiCheck className="text-green-600 w-5 h-5 ml-2 shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  {totalPages > 1 && (
                    <div className="bg-gray-50 px-4 py-3 border-t border-gray-200 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      <span className="text-sm text-gray-600">
                        Page {currentPage} of {totalPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-8 text-center">
                  <p className="text-sm text-gray-500">No products found</p>
                  {(selectedCategory || selectedSubcategory || productSearch) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('');
                        setSelectedSubcategory('');
                        setProductSearch('');
                      }}
                      className="mt-2 text-sm text-green-600 hover:text-green-700"
                    >
                      Clear filters
                    </button>
                  )}
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Click on any product to select/deselect
            </p>
          </div>

          {/* Selected Products Tags */}
          {productList.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm font-medium text-gray-700">Selected ({productList.length}):</span>
              {productList.slice(0, 10).map((product) => (
                <span
                  key={product.slug}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm"
                >
                  {product.name}
                  <button
                    type="button"
                    onClick={() => handleRemoveProduct(product.slug, product.name)}
                    className="hover:text-blue-900 ml-1"
                  >
                    <FiX size={14} />
                  </button>
                </span>
              ))}
              {productList.length > 10 && (
                <span className="text-xs text-gray-500 ml-2">
                  +{productList.length - 10} more
                </span>
              )}
            </div>
          )}

          {/* Schedule Section - Optional */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-500" />
              Schedule (Optional)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Start Time
                </label>
                <input
                  type="datetime-local"
                  value={startTime}
                  min={minDateTime}
                  onFocus={handleFocus}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && new Date(val) < new Date()) {
                      toast.error('Start time cannot be in the past');
                      e.target.value = startTime;
                      return;
                    }
                    if (val && expiryTime && new Date(val) >= new Date(expiryTime)) {
                      toast.error('Start time must be before expiry time');
                      e.target.value = startTime;
                      return;
                    }
                    setStartTime(val);
                  }}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Expiry Time
                </label>
                <input
                  type="datetime-local"
                  value={expiryTime}
                  min={minDateTime}
                  onFocus={handleFocus}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val && new Date(val) < new Date()) {
                      toast.error('Expiry time cannot be in the past');
                      e.target.value = expiryTime;
                      return;
                    }
                    if (val && startTime && new Date(val) <= new Date(startTime)) {
                      toast.error('Expiry time must be after start time');
                      e.target.value = expiryTime;
                      return;
                    }
                    setExpiryTime(val);
                  }}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none transition"
                />
              </div>
            </div>
          </div>

          {/* Banner Image Upload */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-gray-500" />
              Banner Image <span className="text-red-500 text-sm">*</span>
            </h3>
            <p className="text-sm text-gray-500 mb-3">Recommended size: 1920x500px. Max size: 10MB</p>
            
            <div
              className={`relative border-2 border-dashed rounded-xl transition-colors ${
                dragActive
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-300 hover:border-green-400'
              } ${loading ? 'opacity-50 pointer-events-none' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={loading || imageUploading}
                className="hidden"
              />

              {!bannerImage && (
                <div 
                  className="text-center cursor-pointer py-16 px-6"
                  onClick={openFileDialog}
                >
                  <FiUploadCloud className="mx-auto h-16 w-16 text-gray-400" />
                  <p className="mt-3 text-sm text-gray-600">
                    <span className="font-semibold text-green-600">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 10MB</p>
                  <p className="text-xs text-gray-400 mt-1">Recommended: 1920x500px for best display</p>
                </div>
              )}

              {bannerImage && (
                <div className="relative">
                  <div className="relative w-full min-h-75 rounded-lg overflow-hidden bg-gray-100">
                    <img
                      src={bannerImage.url}
                      alt="banner-preview"
                      className="w-full h-full object-cover"
                      style={{ minHeight: '300px', maxHeight: '500px' }}
                    />
                    {bannerImage.loading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <FiLoader className="w-8 h-8 text-white animate-spin" />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={removeImage}
                      disabled={loading || bannerImage.loading}
                      className="absolute top-3 right-3 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors disabled:opacity-30 shadow-lg"
                    >
                      <FiX className="w-5 h-5" />
                    </button>
                    {bannerImage.uploaded && (
                      <div className="absolute bottom-3 left-3 bg-green-500 text-white px-3 py-1 rounded-lg text-sm shadow-lg">
                        ✓ Image uploaded
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || imageUploading}
            className="px-6 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition flex items-center gap-2"
          >
            {loading && <FiLoader className="w-5 h-5 animate-spin" />}
            {loading ? 'Creating...' : `Create Banner (${productList.length} products)`}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBanner;