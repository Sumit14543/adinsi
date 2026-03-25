import React, { useState, useEffect, useCallback } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { ChevronDown, Trash2, Loader2, ImageIcon, Filter, X } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';
import { getProducts, deleteProduct, getCategories, getSubcategories, getBrands } from '../../../lib/Im_Api';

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
  const [filterSubcategories, setFilterSubcategories] = useState([]); // subcategories for selected category in filter dialog

  // Delete confirmation
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();
  const rowsPerPage = 5;

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch categories for dropdown
  const fetchCategories = async () => {
    try {
      const res = await getCategories({ length: 100 });
      if (res?.status === 200) {
        const data = res.data.data || [];
        setCategories(data);
      }
    } catch (error) {
      console.error('Failed to load categories', error);
    }
  };

  // Fetch brands
  const fetchBrands = async () => {
    try {
      const res = await getBrands({ length: 100 });
      if (res?.status === 200) {
        setBrands(res.data.data || []);
      }
    } catch (error) {
      console.error('Failed to load brands', error);
    }
  };

  // Fetch subcategories (optionally filtered by category)
  const fetchSubcategories = async (categoryId = null) => {
    try {
      const params = {};
      if (categoryId) {
        params.category = categoryId;
      } else if (categoryFilter !== 'All Categories') {
        const selectedCategory = categories.find(c => c.category_name === categoryFilter);
        if (selectedCategory) {
          params.category = selectedCategory.id;
        }
      }
      const res = await getSubcategories({ ...params, length: 100 });
      if (res?.status === 200) {
        const data = res.data.data || [];
        setSubcategories(data);
      }
    } catch (error) {
      console.error('Failed to load subcategories', error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchBrands();
  }, []);

  useEffect(() => {
    fetchSubcategories();
  }, [categoryFilter]);

  // Fetch products with pagination and filters
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        length: rowsPerPage,
        search: debouncedSearchTerm || undefined, // main search uses 'search'
      };

      // Existing category filter by name
      if (categoryFilter !== 'All Categories') {
        params.category_name = categoryFilter;
      }
      // Existing subcategory filter by name
      if (subcategoryFilter !== 'All Subcategories') {
        params.subcategory_name = subcategoryFilter;
      }

      // Advanced filters (IDs)
      if (advancedFilters.name) {
        params.name = advancedFilters.name; // specific name filter from advanced dialog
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
      } else {
        toast.error('Failed to fetch products');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('An error occurred while fetching products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, rowsPerPage, debouncedSearchTerm, categoryFilter, subcategoryFilter, advancedFilters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Reset to page 1 when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, categoryFilter, subcategoryFilter, statusFilter, advancedFilters]);

  // Client-side status filter
  const getStatus = (product) => {
    if (product.stock === 0) return 'Out of Stock';
    if (product.stock <= 5) return 'Low Stock';
    return 'In Stock';
  };

  const filteredProducts = products.filter((product) => {
    const productStatus = getStatus(product);
    return statusFilter === 'All Status' || productStatus === statusFilter;
  });

  // Helper to format price
  const formatIndianPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Stats (based on current page data)
  const stats = [
    { title: 'Total Products', value: totalResults },
    { title: 'In-Stock Products', value: products.filter(p => getStatus(p) === 'In Stock').length },
    { title: 'Out of Stock', value: products.filter(p => getStatus(p) === 'Out of Stock').length },
    { title: 'Low Stock', value: products.filter(p => getStatus(p) === 'Low Stock').length },
    { title: 'Total Categories', value: new Set(products.map(p => p.category__category_name)).size },
    { title: 'Total Brands', value: new Set(products.map(p => p.brand__brand_name)).size },
  ];

  // Table columns
  const columns = [
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'name',
      minWidth: '250px',
      headerClassName: 'pl-5',
      render: (row) => {
        const firstImageKey = row.images?.[0];
        const imageUrl = firstImageKey ? `https://api.adinsi.com/media/${firstImageKey}` : null;
        return (
          <div className="flex items-center gap-3 ml-3">
            <div className="w-10 h-10 flex-shrink-0 rounded bg-gray-100 flex items-center justify-center overflow-hidden">
              {imageUrl ? (
                <img src={imageUrl} alt={row.name} className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="w-5 h-5 text-gray-400" />
              )}
            </div>
            <div>
              <h1 className="font-normal text-[16px] text-dark leading-6">{row.name}</h1>
              <h1 className="font-normal text-sm text-[#6A7282] leading-5">{row.product_sku}</h1>
            </div>
          </div>
        );
      },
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
        // tags are not present in current API response; placeholder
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
            className="p-2 text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleEditProduct(row)}
            title="Edit"
          >
            <EditIcon width={16} height={16} />
          </button>
          <button
            className="p-2 text-dark rounded-xl border border-bordrColor hover:bg-gray-50"
            onClick={() => handleDeleteProduct(row)}
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // Handlers
  const handleAddClick = () => {
    navigate('/dashboard/add-product');
  };

  const handleEditProduct = (row) => {
    navigate('/dashboard/add-product', { state: { product: row } });
  };

  const handleDeleteProduct = (row) => {
    setProductToDelete(row);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    setIsDeleting(true);
    try {
      await deleteProduct(productToDelete.id);
      toast.success(`${productToDelete.name} has been deleted.`);
      await fetchProducts();
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete product');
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

  // Advanced filter handlers
  const handleOpenFilterDialog = () => {
    // Reset form to current advanced filters
    setFilterForm({
      name: advancedFilters.name || '',
      category_id: advancedFilters.category_id || '',
      subcategory_id: advancedFilters.subcategory_id || '',
      brand_id: advancedFilters.brand_id || '',
      is_expire: advancedFilters.is_expire || false,
    });
    // If a category is selected, load its subcategories
    if (advancedFilters.category_id) {
      loadSubcategoriesForCategory(advancedFilters.category_id);
    } else {
      setFilterSubcategories([]);
    }
    setIsFilterDialogOpen(true);
  };

  const loadSubcategoriesForCategory = async (categoryId) => {
    try {
      const res = await getSubcategories({ category: categoryId, length: 100 });
      if (res?.status === 200) {
        setFilterSubcategories(res.data.data || []);
      } else {
        setFilterSubcategories([]);
      }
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
    // Build advanced filters object, removing empty values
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

  // Prepare filter options
  const categoryOptions = ['All Categories', ...categories.map(cat => cat.category_name)];
  const subcategoryOptions = ['All Subcategories', ...subcategories.map(sub => sub.sub_category_name)];

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title="Dashboard" des="Real-time inventory overview" />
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

      {/* Stats Cards */}
      <div className="grid grid-cols-6 gap-3 mt-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white px-6 py-4 rounded-2xl border border-bordrColor flex-col justify-between flex"
          >
            <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item.title}</h1>
            <p className="font-bold text-2xl leading-8 text-gray-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search + Filters */}
      <div className="bg-white border border-bordrColor rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap">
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

        {/* Category Filter */}
        <div className="relative group">
          <div className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>{categoryFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
            {categoryOptions.map((cat, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => {
                  setCategoryFilter(cat);
                  setCurrentPage(1);
                }}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>

        {/* Subcategory Filter */}
        <div className="relative group">
          <div className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>{subcategoryFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
            {subcategoryOptions.map((sub, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => {
                  setSubcategoryFilter(sub);
                  setCurrentPage(1);
                }}
              >
                {sub}
              </div>
            ))}
          </div>
        </div>

        {/* Status Filter */}
        <div className="relative group">
          <div className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>{statusFilter}</h1>
            <ChevronDown width={16} height={16} stroke="#000" />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-10">
            {statusOptions.map((status, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => {
                  setStatusFilter(status);
                  setCurrentPage(1);
                }}
              >
                {status}
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Filter Button */}
        <div
          onClick={handleOpenFilterDialog}
          className="border px-5 py-2 flex items-center gap-3 rounded-lg border-bordrColor cursor-pointer hover:bg-gray-50"
        >
          <Filter className="text-gray-800 w-4 h-4" />
          <h1>Filter</h1>
        </div>
      </div>

      {/* Data Table */}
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
    </div>
  );
};

export default Products;