// src/pages/Dashboard/EditBanner.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import Title from '../../../components/DeshBoardComponents/common/Title';
import BackButton from '../../../components/DeshBoardComponents/BackButton';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { FiUploadCloud, FiX, FiLoader, FiTrash2 } from 'react-icons/fi';
import { Image as ImageIcon, Calendar, Package } from 'lucide-react';
import { getBannerDetail, updateBanner, getBannerProducts, S3_Uplaod_Photo, getSuggestion } from '../../../lib/dummyData';
import ImageModal from '../../../WindowPages/StoreAdmin/Inventery/ImageModal';
import { gmtToIst, istToGmt } from '../../../utils/dateTimeUtils'; // ✅ Import centralized helpers
import { getApiError } from '../../../lib/error';

// Helper to extract image URL from various possible fields
const getProductImageUrl = (product) => {
  if (product.image_urls && product.image_urls.length > 0) return product.image_urls[0];
  if (product.image_url) return product.image_url;
  return null;
};

// Helper to get all image URLs for a product (for modal)
const getAllProductImages = (product) => {
  if (product.image_urls && Array.isArray(product.image_urls) && product.image_urls.length > 0) {
    return product.image_urls;
  }
  if (product.image_url) return [product.image_url];
  if (product.product_image) return [product.product_image];
  if (product.thumbnail) return [product.thumbnail];
  return [];
};

const EditBanner = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef(null);
  const { bannerSlug } = location.state || {};

  // Form state
  const [bannerName, setBannerName] = useState('');
  const [priority, setPriority] = useState(0);
  const [productList, setProductList] = useState([]);
  const [startTime, setStartTime] = useState('');
  const [expiryTime, setExpiryTime] = useState('');
  const [bannerImageKey, setBannerImageKey] = useState('');
  const [isActive, setIsActive] = useState(false);

  // Available products state (server-side pagination)
  const [availableProducts, setAvailableProducts] = useState([]);
  const [availableLoading, setAvailableLoading] = useState(false);
  const [availableCurrentPage, setAvailableCurrentPage] = useState(1);
  const [availableTotalResults, setAvailableTotalResults] = useState(0);
  const [availableTotalPages, setAvailableTotalPages] = useState(1);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Selected products client-side pagination
  const [selectedPage, setSelectedPage] = useState(1);
  const selectedRowsPerPage = 10;

  // Image state for banner
  const [bannerImage, setBannerImage] = useState(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Image modal state
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalCurrentIndex, setModalCurrentIndex] = useState(0);
  const [modalProductName, setModalProductName] = useState('');

  // Loading states
  const [loading, setLoading] = useState(false);
  const [loadingBanner, setLoadingBanner] = useState(true);
  const [loadingFilters, setLoadingFilters] = useState(false);

  const rowsPerPage = 10;

  // Fetch banner detail (with GMT -> IST conversion)
  useEffect(() => {
    if (!bannerSlug) {
      toast.error('No banner specified');
      navigate('/dashboard/banner');
      return;
    }
    const fetchBannerDetail = async () => {
      setLoadingBanner(true);
      try {
        const response = await getBannerDetail(bannerSlug, { params: { page: 1, length: 10 } });
        if (response?.status === 200) {
          const data = response.data;
          setBannerName(data.banner_name);
          setPriority(data.priority ?? 0);
          // ✅ Convert GMT/UTC times to IST for datetime-local inputs
          if (data.start_time) setStartTime(gmtToIst(data.start_time));
          if (data.expiry_time) setExpiryTime(gmtToIst(data.expiry_time));
          setIsActive(data.is_active ?? false);
          if (data.image_url || data.banner_image) {
            setBannerImage({
              file: null,
              uploaded: true,
              key: data.banner_image,
              url: data.image_url,
              loading: false
            });
            setBannerImageKey(data.banner_image);
          }
          if (data.product_items && data.product_items.length > 0) {
            const mapped = data.product_items.map(item => ({
              id: item.id,
              name: item.name,
              product_sku: item.product_sku || '',
              category__category_name: item.category__category_name,
              selling_price: item.selling_price,
              image_url: item.image_url,
              product_image: item.product_image,
              thumbnail: item.thumbnail,
              images: item.images,
              image_urls: item.image_urls || []
            }));
            setProductList(mapped);
          }
        } else {
          toast.error(getApiError(response, 'Failed to load banner details'));
          navigate('/dashboard/banner');
        }
      } catch (error) {
        console.error(error);
        toast.error(getApiError(error, 'Failed to load banner'));
        navigate('/dashboard/banner');
      } finally {
        setLoadingBanner(false);
      }
    };
    fetchBannerDetail();
  }, [bannerSlug, navigate]);

  // Fetch categories & subcategories
  useEffect(() => {
    const fetchFilters = async () => {
      setLoadingFilters(true);
      try {
        const res = await getSuggestion({ params: { length: 100, page: 1 } });
        if (res?.status === 200) {
          setCategories(res.data.categories || []);
          setSubcategories(res.data.subcategories || []);
        }
      } catch (error) {
        console.error(error);
        toast.error(getApiError(error, 'Failed to load categories'));
      } finally {
        setLoadingFilters(false);
      }
    };
    fetchFilters();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(productSearch), 500);
    return () => clearTimeout(timer);
  }, [productSearch]);

  // Fetch available products
  const fetchAvailableProducts = useCallback(async () => {
    setAvailableLoading(true);
    try {
      const params = {
        page: availableCurrentPage,
        length: rowsPerPage,
      };
      if (debouncedSearch) params.search = debouncedSearch;
      if (selectedCategory) params.category_id = selectedCategory;
      if (selectedSubcategory) params.subcategory_id = selectedSubcategory;

      const response = await getBannerProducts({ params });
      if (response?.status === 200) {
        const data = response.data;
        const products = (data.products || data.data || []).map(p => ({
          ...p,
          image_urls: p.image_urls || []
        }));
        setAvailableProducts(products);
        setAvailableTotalResults(data.recordsTotal || data.total || 0);
        setAvailableTotalPages(Math.ceil((data.recordsTotal || data.total || 0) / rowsPerPage));
      } else {
        setAvailableProducts([]);
        setAvailableTotalResults(0);
        setAvailableTotalPages(1);
      }
    } catch (error) {
      console.error(error);
      toast.error(getApiError(error, 'Failed to load products'));
      setAvailableProducts([]);
    } finally {
      setAvailableLoading(false);
    }
  }, [availableCurrentPage, debouncedSearch, selectedCategory, selectedSubcategory]);

  useEffect(() => {
    fetchAvailableProducts();
  }, [fetchAvailableProducts]);

  useEffect(() => {
    setAvailableCurrentPage(1);
  }, [debouncedSearch, selectedCategory, selectedSubcategory]);

  const getFilteredSubcategories = () => {
    if (!selectedCategory) return [];
    return subcategories.filter(sub => sub.category__id === parseInt(selectedCategory));
  };

  // Product selection handlers
  const handleProductSelect = (product) => {
    const isSelected = productList.some(p => p.id === product.id);
    if (isSelected) {
      setProductList(prev => prev.filter(p => p.id !== product.id));
      toast.info(`Removed ${product.name}`);
    } else {
      setProductList(prev => [...prev, product]);
      toast.success(`Added ${product.name}`);
    }
  };

  const handleRemoveProduct = (productId, productName) => {
    setProductList(prev => prev.filter(p => p.id !== productId));
    toast.info(`Removed ${productName}`);
  };

  const handleClearAll = () => {
    setProductList([]);
    toast.info('All products cleared');
  };

  // Image upload handlers
  const uploadImage = async (file) => {
    setImageUploading(true);
    try {
      const response = await S3_Uplaod_Photo(file);
      const { key, presigned_url } = response.data;
      setBannerImage({ file: null, uploaded: true, key, url: presigned_url, loading: false });
      setBannerImageKey(key);
      toast.success('Image uploaded');
      return key;
    } catch (error) {
      console.error(error);
      toast.error(getApiError(error, 'Upload failed'));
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
        toast.error('Max size 10MB');
        return;
      }
      setBannerImage({ file, uploaded: false, key: null, url: URL.createObjectURL(file), loading: true });
      await uploadImage(file);
    }
  };

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  }, []);

  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error('Max size 10MB');
        return;
      }
      setBannerImage({ file, uploaded: false, key: null, url: URL.createObjectURL(file), loading: true });
      await uploadImage(file);
    } else {
      toast.error('Please upload an image');
    }
  }, []);

  const removeImage = () => {
    setBannerImage(null);
    setBannerImageKey('');
  };

  const openFileDialog = () => fileInputRef.current?.click();

  const validateForm = () => {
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
        product_list: productList.map(p => p.id),
        // ✅ Convert local IST datetime to GMT/UTC before sending
        start_time: startTime ? istToGmt(startTime) : null,
        expiry_time: expiryTime ? istToGmt(expiryTime) : null,
        banner_image: bannerImageKey,
        is_active: isActive
      };
      if (!payload.start_time) delete payload.start_time;
      if (!payload.expiry_time) delete payload.expiry_time;
      const response = await updateBanner(bannerSlug, payload);
      if (response?.status === 200 || response?.status === 201) {
        toast.success(`Banner "${bannerName}" updated`);
        navigate('/dashboard/banner');
      } else {
        toast.error(getApiError(response, 'Update failed'));
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => navigate('/dashboard/banner');

  const getNowISO = () => {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  };

  const [minDateTime, setMinDateTime] = useState(getNowISO());
  const handleFocus = () => setMinDateTime(getNowISO());

  // Image click handler using ImageModal
  const handleImageClick = (product, clickedImageUrl) => {
    const allImages = getAllProductImages(product);
    if (!allImages.length) return;
    
    let index = 0;
    if (clickedImageUrl) {
      index = allImages.findIndex(img => img === clickedImageUrl);
      if (index === -1) index = 0;
    }
    setModalImages(allImages);
    setModalCurrentIndex(index);
    setModalProductName(product.name);
    setImageModalOpen(true);
  };

  // Shared product image cell component
  const ProductImageCell = ({ row, className = '' }) => {
    const imgUrl = getProductImageUrl(row);
    return (
      <div
        className={`w-12 h-12 rounded bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity ${className}`}
        onClick={() => handleImageClick(row, imgUrl)}
      >
        {imgUrl ? (
          <img src={imgUrl} alt={row.name} className="w-full h-full object-cover" />
        ) : (
          <Package size={26} className="text-gray-400" />
        )}
      </div>
    );
  };

  // Columns for Available Products table
  const availableColumns = [
    {
      id: 'image',
      header: 'Image',
      minWidth: '70px',
      headerClassName: 'ml-8',
      render: (row) => <ProductImageCell row={row} className="ml-6" />
    },
    {
      id: 'name',
      header: 'Product Name',
      accessor: 'name',
      minWidth: '200px',
      render: (row) => (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{row.name}</span>
          {productList.some(p => p.id === row.id) && (
            <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Selected</span>
          )}
        </div>
      )
    },
    {
      id: 'sku',
      header: 'SKU',
      accessor: 'product_sku',
      minWidth: '120px',
      render: (row) => <span className="text-sm text-gray-600">{row.product_sku || '-'}</span>
    },
    {
      id: 'category',
      header: 'Category',
      accessor: 'category__category_name',
      minWidth: '150px',
      render: (row) => <span className="text-sm">{row.category__category_name || '-'}</span>
    },
    {
      id: 'price',
      header: 'Price',
      accessor: 'selling_price',
      minWidth: '100px',
      render: (row) => <span className="text-sm">₹{row.selling_price?.toLocaleString() || '-'}</span>
    },
    {
      id: 'action',
      header: 'Action',
      minWidth: '100px',
      render: (row) => {
        const isSelected = productList.some(p => p.id === row.id);
        return (
          <button
            type="button"
            onClick={() => handleProductSelect(row)}
            className={`px-3 py-1 rounded-md text-sm font-medium transition ${isSelected
              ? 'bg-red-50 text-red-600 hover:bg-red-100'
              : 'bg-green-50 text-green-600 hover:bg-green-100'
              }`}
          >
            {isSelected ? 'Remove' : 'Add'}
          </button>
        );
      }
    }
  ];

  // Columns for Selected Products table
  const selectedColumns = [
    {
      id: 'image',
      header: 'Image',
      minWidth: '70px',
      headerClassName: 'ml-8',
      render: (row) => <ProductImageCell row={row} className="ml-8" />
    },
    {
      id: 'name',
      header: 'Product Name',
      accessor: 'name',
      minWidth: '200px',
      render: (row) => <span className="text-sm font-medium">{row.name}</span>
    },
    {
      id: 'sku',
      header: 'SKU',
      accessor: 'product_sku',
      minWidth: '120px',
      render: (row) => <span className="text-sm text-gray-600">{row.product_sku || '-'}</span>
    },
    {
      id: 'category',
      header: 'Category',
      accessor: 'category__category_name',
      minWidth: '150px',
      render: (row) => <span className="text-sm">{row.category__category_name || '-'}</span>
    },
    {
      id: 'price',
      header: 'Price',
      accessor: 'selling_price',
      headerClassName: 'item-center flex-1 justify-center items-center text-center pl-20',
      cellClassName: 'w-full h-full flex justify-center items-center',
      minWidth: '100px',
      render: (row) => <span className="text-sm">₹{row.selling_price?.toLocaleString() || '-'}</span>
    },
    {
      id: 'action',
      header: 'Action ',
      minWidth: '50px',
      headerClassName: 'text-right flex-1 pr-5 text-end justify-end pr-4 items-end',
      cellClassName: 'w-full h-full flex justify-end pr-10 items-end',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleRemoveProduct(row.id, row.name)}
          className="flex p-2 border border-gray-200 rounded-xl bg-white text-red-500 hover:text-red-700"
        >
          <FiTrash2 size={16} />
        </button>
      )
    }
  ];

  // Client-side pagination for selected products
  const selectedTotal = productList.length;
  const selectedTotalPages = Math.ceil(selectedTotal / selectedRowsPerPage);
  const paginatedSelected = productList.slice(
    (selectedPage - 1) * selectedRowsPerPage,
    selectedPage * selectedRowsPerPage
  );

  if (loadingBanner) {
    return (
      <div className="flex items-center justify-center h-64">
        <FiLoader className="w-8 h-8 animate-spin text-green-600" />
        <span className="ml-2">Loading banner details...</span>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-50">
      {/* Header with BackButton, Title, and Active Status Toggle inline */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <BackButton />
          <Title title="Edit Banner" />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600">Active</span>
          <button
            type="button"
            onClick={() => setIsActive(!isActive)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isActive ? 'bg-green-600' : 'bg-gray-300'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isActive ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="w-full mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 md:p-8 space-y-8">
          {/* Banner Name & Priority - same row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Banner Name</label>
              <input type="text" value={bannerName} disabled className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 text-gray-500 cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select value={priority} disabled className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 text-gray-500 cursor-not-allowed">
                <option value={0}>Low (0)</option>
                <option value={1}>Normal (1)</option>
                <option value={2}>High (2)</option>
                <option value={3}>Highest (3)</option>
              </select>
            </div>
          </div>

          {/* Schedule */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-500" />
              Schedule (Optional)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-1">Start Time</label>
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
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Expiry Time</label>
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
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
                />
              </div>
            </div>
          </div>

          {/* Available Products Section */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold mb-4">Available Products</h3>
            <div className="mb-4 flex flex-wrap gap-3">
              <select
                value={selectedCategory}
                onChange={(e) => { setSelectedCategory(e.target.value); setSelectedSubcategory(''); }}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">All Categories</option>
                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.category_name}</option>)}
              </select>
              <select
                value={selectedSubcategory}
                onChange={(e) => setSelectedSubcategory(e.target.value)}
                disabled={!selectedCategory}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="">All Subcategories</option>
                {getFilteredSubcategories().map(sub => <option key={sub.id} value={sub.id}>{sub.sub_category_name}</option>)}
              </select>
              <div className="relative flex-1 max-w-sm">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm"
                />
                <FiLoader className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
              </div>
            </div>
            <DataTable
              data={availableProducts}
              columns={availableColumns}
              showPagination={true}
              currentPage={availableCurrentPage}
              totalPages={availableTotalPages}
              totalResults={availableTotalResults}
              onPageChange={setAvailableCurrentPage}
              isLoading={availableLoading}
              rowsPerPage={rowsPerPage}
              maxHeight="400px"
              emptyMessage="No products found"
            />
          </div>

          {/* Selected Products Section */}
          <div className="border-t border-gray-200 pt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Selected Products ({selectedTotal})</h3>
              {selectedTotal > 0 && (
                <button type="button" onClick={handleClearAll} className="text-sm text-red-600 hover:text-red-700">Clear all</button>
              )}
            </div>
            {selectedTotal === 0 ? (
              <div className="border border-gray-200 rounded-lg p-8 text-center text-gray-500 bg-white">
                No products selected. Click "Add" from the available products list.
              </div>
            ) : (
              <>
                <DataTable
                  data={paginatedSelected}
                  columns={selectedColumns}
                  showPagination={false}
                  maxHeight="400px"
                />
                {selectedTotalPages > 1 && (
                  <div className="mt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setSelectedPage(p => Math.max(1, p - 1))}
                      disabled={selectedPage === 1}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-600">Page {selectedPage} of {selectedTotalPages}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedPage(p => Math.min(selectedTotalPages, p + 1))}
                      disabled={selectedPage === selectedTotalPages}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Banner Image Upload - reduced size */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-gray-500" />
              Banner Image <span className="text-red-500 text-sm">*</span>
            </h3>
            <div
              className={`relative border-2 border-dashed rounded-xl transition-colors ${dragActive ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400'}`}
              onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
            >
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} disabled={loading || imageUploading} className="hidden" />
              {!bannerImage ? (
                <div className="text-center cursor-pointer py-12 px-6" onClick={openFileDialog}>
                  <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                </div>
              ) : (
                <div className="relative">
                  <div className="relative w-full max-h-48 rounded-lg overflow-hidden bg-gray-100 flex justify-center">
                    <img src={bannerImage.url} alt="preview" className="w-auto h-54 object-contain" />
                    {bannerImage.loading && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <FiLoader className="w-8 h-8 text-white animate-spin" />
                      </div>
                    )}
                    <button type="button" onClick={removeImage} className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600">
                      <FiX className="w-4 h-4" />
                    </button>
                    {bannerImage.uploaded && (
                      <div className="absolute bottom-2 left-2 bg-green-500 text-white px-2 py-0.5 rounded text-xs">✓ Uploaded</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-200">
          <button type="button" onClick={handleCancel} disabled={loading} className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100">Cancel</button>
          <button type="submit" disabled={loading || imageUploading} className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
            {loading && <FiLoader className="w-5 h-5 animate-spin" />}
            {loading ? 'Updating...' : `Update Banner (${productList.length} products)`}
          </button>
        </div>
      </form>

      {/* Image Modal for product images */}
      <ImageModal
        isOpen={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        images={modalImages}
        initialIndex={modalCurrentIndex}
        productName={modalProductName}
      />
    </div>
  );
};

export default EditBanner;