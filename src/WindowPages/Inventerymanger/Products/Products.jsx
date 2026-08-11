import React, { useState, useEffect, useCallback, useRef } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { ChevronDown, Trash2, Loader2, ImageIcon, Filter } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getProducts, deleteProduct, getSuggestion } from '../../../lib/dummyData';
import ImageModal from '../../StoreAdmin/Inventery/ImageModal'; // adjust path as needed
import { getApiError } from '../../../lib/error';

const Products = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Filter states
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [subcategoryFilter, setSubcategoryFilter] = useState('All Subcategories');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [statusOptions] = useState(['All Status', 'In Stock', 'Low Stock', 'Out of Stock']);

  // Dropdown state
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  // Advanced filter dialog
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);
  const [filterForm, setFilterForm] = useState({
    name: '',
    category_id: '',
    subcategory_id: '',
    brand_id: '',
    is_expire: false,
  });
  const [advancedFilters, setAdvancedFilters] = useState({});
  const [filterSubcategories, setFilterSubcategories] = useState([]);

  // Image error states - track which images failed to load
  const [failedImages, setFailedImages] = useState({});

  // Image modal state
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalCurrentIndex, setModalCurrentIndex] = useState(0);
  const [modalProductName, setModalProductName] = useState('');

  // Delete confirmation
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();
  const rowsPerPage = 10;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch all dropdown data from suggestion API
  const fetchDropdownData = async () => {
    try {
      const response = await getSuggestion({
        params: {
          length: 100,
          page: 1
        }
      });

      if (response?.status === 200) {
        const data = response.data;

        if (data.categories && Array.isArray(data.categories)) {
          setCategories(data.categories);
        }

        if (data.subcategories && Array.isArray(data.subcategories)) {
          setSubcategories(data.subcategories);
        }

        if (data.brands && Array.isArray(data.brands)) {
          setBrands(data.brands);
        }
      }
    } catch (error) {
      console.error('Failed to load dropdown data', error);
      toast.error(getApiError(error, 'Failed to load filter options'));
    }
  };

  useEffect(() => {
    fetchDropdownData();
  }, []);

  // Fetch products with pagination and filters
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        search: debouncedSearchTerm || undefined,
      };

      if (categoryFilter !== 'All Categories') {
        params.category_name = categoryFilter;
      }
      if (subcategoryFilter !== 'All Subcategories') {
        params.subcategory_name = subcategoryFilter;
      }

      if (advancedFilters.name) {
        params.name = advancedFilters.name;
      }
      if (advancedFilters.category_id) {
        params.category_id = advancedFilters.category_id;
      }
      if (advancedFilters.subcategory_id) {
        params.subcategory_id = advancedFilters.subcategory_id;
      }
      if (advancedFilters.brand_id) {
        params.brand_id = advancedFilters.brand_id;
      }
      if (advancedFilters.is_expire !== undefined) {
        params.is_expire = advancedFilters.is_expire;
      }

      const response = await getProducts(params);
      if (response?.status === 200) {
        const responseData = response.data;
        const data = responseData.data || [];
        const total = responseData.recordsTotal || 0;
        setProducts(data);
        setTotalResults(total);
        setTotalPages(Math.ceil(total / rowsPerPage));
        // Reset failed images when new products load
        setFailedImages({});
      } else {
        toast.error(getApiError(response, 'Failed to fetch products'));
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error(getApiError(error, 'An error occurred while fetching products'));
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm, categoryFilter, subcategoryFilter, advancedFilters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, categoryFilter, subcategoryFilter, statusFilter, advancedFilters]);

  const getStatus = (product) => {
    if (product.stock === 0) return 'Out of Stock';
    if (product.stock <= 5) return 'Low Stock';
    return 'In Stock';
  };

  const filteredProducts = products.filter((product) => {
    const productStatus = getStatus(product);
    return statusFilter === 'All Status' || productStatus === statusFilter;
  });

  const activeFilterCount = [
    advancedFilters.name,
    advancedFilters.category_id,
    advancedFilters.subcategory_id,
    advancedFilters.brand_id,
    advancedFilters.is_expire,
    categoryFilter !== 'All Categories' ? categoryFilter : null,
    subcategoryFilter !== 'All Subcategories' ? subcategoryFilter : null,
    statusFilter !== 'All Status' ? statusFilter : null,
    debouncedSearchTerm || null,
  ].filter(Boolean).length;

  const formatIndianPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Get image URL helper (single thumbnail)
  const getImageUrl = (row, index = 0) => {
    if (row.image_urls && row.image_urls.length > index && row.image_urls[index]) {
      return row.image_urls[index];
    }
    return null;
  };

  // Get all image URLs for a product (for modal)
  const getAllProductImages = (product) => {
    if (product.image_urls && Array.isArray(product.image_urls) && product.image_urls.length > 0) {
      return product.image_urls;
    }
    if (product.image_url) return [product.image_url];
    return [];
  };

  // Handle image error - don't manipulate DOM directly, just update state
  const handleImageError = (productId, imageIndex) => {
    setFailedImages(prev => ({
      ...prev,
      [`${productId}-${imageIndex}`]: true
    }));
  };

  // Handle image click to open modal
  const handleImageClick = (product) => {
    const allImages = getAllProductImages(product);
    if (!allImages.length) return;
    setModalImages(allImages);
    setModalCurrentIndex(0);
    setModalProductName(product.name);
    setImageModalOpen(true);
  };

  // Stats
  const stats = [
    { title: 'Total Products', value: totalResults },
    { title: 'In-Stock Products', value: products.filter(p => getStatus(p) === 'In Stock').length },
    { title: 'Out of Stock', value: products.filter(p => getStatus(p) === 'Out of Stock').length },
    { title: 'Low Stock', value: products.filter(p => getStatus(p) === 'Low Stock').length },
    { title: 'Total Categories', value: new Set(products.map(p => p.category__category_name)).size },
    { title: 'Total Brands', value: new Set(products.map(p => p.brand__brand_name)).size },
  ];

  // Product Image Component (clickable)
  const ProductImage = ({ product }) => {
    const imageUrl = getImageUrl(product);
    const hasFailed = failedImages[`${product.id}-0`];

    if (!imageUrl || hasFailed) {
      return (
        <div className="w-10 h-10 flex-shrink-0 rounded bg-gray-100 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
          <ImageIcon className="w-5 h-5 text-gray-400" />
        </div>
      );
    }

    return (
      <div
        className="w-10 h-10 flex-shrink-0 rounded bg-gray-100 flex items-center justify-center overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
        onClick={() => handleImageClick(product)}
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={() => handleImageError(product.id, 0)}
        />
      </div>
    );
  };

  // Table columns
  const columns = [
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'name',
      minWidth: '250px',
      headerClassName: 'pl-5',
      render: (row) => (
        <div className="flex items-center gap-3 ml-3">
          <ProductImage product={row} />
          <div>
            <h1 className="font-normal text-[16px] text-dark leading-6">{row.name}</h1>
            <h1 className="font-normal text-sm text-[#6A7282] leading-5">{row.product_sku}</h1>
          </div>
        </div>
      ),
    },
    {
      id: 'category_sub',
      header: 'CATEGORY / SUB',
      accessor: 'category__category_name',
      minWidth: '150px',
      render: (row) => (
        <div className="flex-col justify-start items-center h-full">
          <span className="font-normal text-[14px] text-dark">{row.category__category_name || '-'}</span>
          <h1 className="font-normal text-sm text-[#6A7282] leading-5">{row.subcategory__sub_category_name || '-'}</h1>
        </div>
      ),
    },
    {
      id: 'brand',
      header: 'BRAND',
      accessor: 'brand__brand_name',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <span className="font-normal text-[14px] text-dark">{row.brand__brand_name || '-'}</span>
        </div>
      ),
    },
    {
      id: 'qty_unit',
      header: 'QTY/ UNIT',
      accessor: 'stock',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <p className="font-normal text-[16px] leading-6 text-dark">
            {row.stock} / {row.unit__unit_name || '-'}
          </p>
        </div>
      ),
    },
    {
      id: 'price',
      header: 'PRICE',
      accessor: 'selling_price',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <p className="font-normal text-[16px] leading-6 text-dark">
            {formatIndianPrice(row.selling_price)}
          </p>
        </div>
      ),
    },
    {
      id: 'tags',
      header: 'TAGS',
      accessor: 'tags',
      render: (row) => {
        if (row.tags && row.tags.length > 0) {
          return (
            <div className="flex flex-wrap gap-1">
              {row.tags.slice(0, 2).map((tag, idx) => (
                <span key={idx} className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                  {tag}
                </span>
              ))}
              {row.tags.length > 2 && (
                <span className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-600">
                  +{row.tags.length - 2}
                </span>
              )}
            </div>
          );
        }
        return <span className="text-gray-400 text-xs">No tags</span>;
      },
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: 'flex justify-start',
      render: (row) => {
        const status = getStatus(row);
        const statusColor = status === 'In Stock' ? 'text-[#008236] bg-[#DCFCE7]' :
          status === 'Low Stock' ? 'text-[#F54900] bg-[#FEF3C7]' :
            'text-[#6B7280] bg-[#F3F4F6]';
        return (
          <div className="flex justify-start items-center h-full">
            <span className={`px-4 py-2 rounded-full flex justify-center items-center ${statusColor}`}>
              <p className="font-normal text-sm leading-4">{status}</p>
            </span>
          </div>
        );
      },
    },
    {
      id: 'action',
      header: 'ACTION',
      accessor: 'action',
      headerClassName: 'flex justify-center',
      render: (row) => (
        <div className="flex justify-center items-center h-full gap-2">
          <button
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleEditProduct(row)}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            className="w-8 h-8 flex items-center justify-center text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleDeleteProduct(row)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  const handleAddClick = () => {
    navigate('/dashboard/add-product');
  };

  const handleEditProduct = (row) => {
    console.log("id and slug:", row);
    navigate('/dashboard/add-product', {
      state: {
        productId: row.id,
        productSlug: row.slug
      }
    });
  };

  const handleDeleteProduct = (row) => {
    setProductToDelete(row);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    setIsDeleting(true);
    try {
      await deleteProduct(productToDelete.id, productToDelete.slug);
      toast.success(`${productToDelete.name} has been deleted.`);
      await fetchProducts();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error(getApiError(error, 'Failed to delete product'));
    } finally {
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setProductToDelete(null);
    }
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const handleOpenFilterDialog = () => {
    setFilterForm({
      name: advancedFilters.name || '',
      category_id: advancedFilters.category_id || '',
      subcategory_id: advancedFilters.subcategory_id || '',
      brand_id: advancedFilters.brand_id || '',
      is_expire: advancedFilters.is_expire || false,
    });
    if (advancedFilters.category_id) {
      loadSubcategoriesForCategory(advancedFilters.category_id);
    } else {
      setFilterSubcategories([]);
    }
    setIsFilterDialogOpen(true);
  };

  const loadSubcategoriesForCategory = async (categoryId) => {
    try {
      const filtered = subcategories.filter(sub => sub.category__id === parseInt(categoryId));
      setFilterSubcategories(filtered);
    } catch (error) {
      console.error('Failed to load subcategories', error);
      setFilterSubcategories([]);
    }
  };

  const handleCategoryChange = (categoryId) => {
    setFilterForm({ ...filterForm, category_id: categoryId, subcategory_id: '' });
    if (categoryId) {
      loadSubcategoriesForCategory(categoryId);
    } else {
      setFilterSubcategories([]);
    }
  };

  const handleApplyFilters = () => {
    const newFilters = {};
    if (filterForm.name.trim()) newFilters.name = filterForm.name.trim();
    if (filterForm.category_id) newFilters.category_id = filterForm.category_id;
    if (filterForm.subcategory_id) newFilters.subcategory_id = filterForm.subcategory_id;
    if (filterForm.brand_id) newFilters.brand_id = filterForm.brand_id;
    if (filterForm.is_expire !== undefined && filterForm.is_expire !== null) newFilters.is_expire = filterForm.is_expire;

    setAdvancedFilters(newFilters);
    setCurrentPage(1);
    setIsFilterDialogOpen(false);
  };

  const handleClearFilters = () => {
    setAdvancedFilters({});
    setFilterForm({
      name: '',
      category_id: '',
      subcategory_id: '',
      brand_id: '',
      is_expire: false,
    });
    setFilterSubcategories([]);
    setIsFilterDialogOpen(false);
    setCurrentPage(1);
  };

  const categoryOptions = ['All Categories', ...categories.map(cat => cat.category_name)];

  const getFilteredSubcategories = () => {
    if (categoryFilter === 'All Categories') {
      return ['All Subcategories', ...subcategories.map(sub => sub.sub_category_name)];
    }
    const selectedCategory = categories.find(c => c.category_name === categoryFilter);
    if (selectedCategory) {
      const filtered = subcategories.filter(sub => sub.category__id === selectedCategory.id);
      return ['All Subcategories', ...filtered.map(sub => sub.sub_category_name)];
    }
    return ['All Subcategories'];
  };

  const subcategoryOptions = getFilteredSubcategories();

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      <div className="flex items-center justify-between">
        <Title title="Products Management" des="Add, edit and delete products" />
        <div className="flex items-center gap-4">
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className="bg-[#00A63E] rounded-lg"
            hoverClass="hover:bg-green-700"
            title="Add Product"
            onClick={handleAddClick}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mt-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="min-w-37.5 flex-1 bg-white px-6 py-4 rounded-2xl border border-bordrColor flex-col justify-between flex"
          >
            <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
            <p className="font-bold text-2xl leading-8 text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div ref={dropdownRef} className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap relative z-20">
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="relative">
          <div
            onClick={() => setOpenDropdown(openDropdown === 'category' ? null : 'category')}
            className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white"
          >
            <h1>{categoryFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          {openDropdown === 'category' && (
            <div className="absolute w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10 max-h-60 overflow-y-auto">
              {categoryOptions.map((cat, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                  onClick={() => {
                    setCategoryFilter(cat);
                    setSubcategoryFilter('All Subcategories');
                    setCurrentPage(1);
                    setOpenDropdown(null);
                  }}
                >
                  {cat}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <div
            onClick={() => setOpenDropdown(openDropdown === 'subcategory' ? null : 'subcategory')}
            className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white"
          >
            <h1>{subcategoryFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          {openDropdown === 'subcategory' && (
            <div className="absolute w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10 max-h-60 overflow-y-auto">
              {subcategoryOptions.map((sub, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                  onClick={() => {
                    setSubcategoryFilter(sub);
                    setCurrentPage(1);
                    setOpenDropdown(null);
                  }}
                >
                  {sub}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative">
          <div
            onClick={() => setOpenDropdown(openDropdown === 'status' ? null : 'status')}
            className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white"
          >
            <h1>{statusFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          {openDropdown === 'status' && (
            <div className="absolute w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
              {statusOptions.map((status, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                  onClick={() => {
                    setStatusFilter(status);
                    setCurrentPage(1);
                    setOpenDropdown(null);
                  }}
                >
                  {status}
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          onClick={handleOpenFilterDialog}
          className="relative border px-5 py-2 flex items-center gap-3 rounded-lg border-bordrColor cursor-pointer hover:bg-gray-50"
        >
          <Filter className="text-gray-800 w-4 h-4" />
          <h1>Filter</h1>
          {activeFilterCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </div>

        {activeFilterCount > 0 && (
          <div
            onClick={() => {
              setAdvancedFilters({});
              setCategoryFilter('All Categories');
              setSubcategoryFilter('All Subcategories');
              setStatusFilter('All Status');
              setSearchTerm('');
              setDebouncedSearchTerm('');
            }}
            className="border px-5 py-2 flex items-center gap-3 rounded-lg border-red-300 text-red-600 cursor-pointer hover:bg-red-50"
          >
            <h1>Reset</h1>
          </div>
        )}
      </div>

      <div className="mt-4">
        <DataTable
          title="Products Inventory"
          data={filteredProducts}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No products found"
          rowsPerPage={rowsPerPage}
        />
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        isOpen={isDeleteDialogOpen}
        onClose={cancelDelete}
        title="Delete Product"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={cancelDelete}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              disabled={isDeleting}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        }
      >
        <p className="text-gray-600">
          Are you sure you want to delete{' '}
          <span className="font-semibold">{productToDelete?.name}</span>? This action cannot be
          undone.
        </p>
      </Dialog>

      {/* Advanced Filter Dialog */}
      <Dialog
        isOpen={isFilterDialogOpen}
        onClose={() => setIsFilterDialogOpen(false)}
        title="Advanced Filters"
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Clear All
            </button>
            <button
              onClick={handleApplyFilters}
              className="px-4 py-2 text-sm font-medium text-white bg-[#00A63E] rounded-lg hover:bg-green-700"
            >
              Search
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={filterForm.name}
              onChange={(e) => setFilterForm({ ...filterForm, name: e.target.value })}
              placeholder="Enter product name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={filterForm.category_id}
              onChange={(e) => handleCategoryChange(e.target.value)}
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Subcategory</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={filterForm.subcategory_id}
              onChange={(e) => setFilterForm({ ...filterForm, subcategory_id: e.target.value })}
              disabled={!filterForm.category_id}
            >
              <option value="">All Subcategories</option>
              {filterSubcategories.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.sub_category_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              value={filterForm.brand_id}
              onChange={(e) => setFilterForm({ ...filterForm, brand_id: e.target.value })}
            >
              <option value="">All Brands</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.brand_name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              id="is_expire"
              className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              checked={filterForm.is_expire}
              onChange={(e) => setFilterForm({ ...filterForm, is_expire: e.target.checked })}
            />
            <label htmlFor="is_expire" className="ml-2 text-sm text-gray-700">
              Expired Products
            </label>
          </div>
        </div>
      </Dialog>

      {/* Image Modal for product preview */}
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

export default Products;