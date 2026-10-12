import React, { useState, useEffect } from 'react';
import Title from '../../../components/DeshBoardComponents/common/Title';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { PlusIcon, SearchIcon, EditIcon } from '../../../assets/SvgIcons/SvgIcons';
import { toast } from 'sonner';
import { ChevronDown, Trash2, Loader2 } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { useNavigate } from 'react-router-dom';
import Dialog from '../../../components/DeshBoardComponents/common/Dialog';

// Sample inventory data with tags as arrays
const sampleInventoryData = [
  {
    id: 'SKU-001',
    name: 'Wireless Headset Pro',
    sku: 'SKU-001',
    category: 'Electronics',
    subcategory: 'Audio',
    brand: 'SoundMax',
    stock: 45,
    unit: 'Piece',
    price: 499,
    tags: ['electronics', 'audio'],
    status: 'in_stock',
  },
  {
    id: 'SKU-002',
    name: 'Ergonomic Keyboard',
    sku: 'SKU-002',
    category: 'Electronics',
    subcategory: 'Accessories',
    brand: 'KeyTech',
    stock: 3,
    unit: 'Piece',
    price: 499,
    tags: ['electronics', 'accessories'],
    status: 'low_stock',
  },
  {
    id: 'SKU-003',
    name: 'Organic Coffee Beans',
    sku: 'SKU-003',
    category: 'Food & Beverages',
    subcategory: '',
    brand: 'BeanCraft',
    stock: 0,
    unit: 'Kg',
    price: 0,
    tags: ['organic', 'food'],
    status: 'out_of_stock',
  },
  {
    id: 'SKU-004',
    name: 'Stainless Water Bottle',
    sku: 'SKU-004',
    category: 'Kitchen',
    subcategory: 'Drinkware',
    brand: 'HydroPlus',
    stock: 3,
    unit: 'Piece',
    price: 1299,
    tags: ['kitchen', 'eco-friendly'],
    status: 'in_stock',
  },
  {
    id: 'SKU-005',
    name: 'Vitamin C Supplement',
    sku: 'SKU-005',
    category: 'Health',
    subcategory: 'Vitamins',
    brand: 'VitaLife',
    stock: 3,
    unit: 'Box',
    price: 859,
    tags: ['health', 'vitamins', 'supplement'],
    status: 'low_stock',
  },
];

const DashBoard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [inventoryData, setInventoryData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter states
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [subcategoryFilter, setSubcategoryFilter] = useState('All Subcategories');
  const [statusFilter, setStatusFilter] = useState('All Status');

  // For Add/Edit modal (not used currently, but kept for future)
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dialogMode, setDialogMode] = useState('add');

  // Delete confirmation states
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();

  // Helper to format price in INR
  const formatIndianPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Stats with dynamic colors
  const getValueColor = (title) => {
    switch (title) {
      case 'Total Products':
        return 'text-gray-900';
      case 'In-Stock Products':
        return 'text-green-600';
      case 'Out of Stock':
        return 'text-red-600';
      case 'Tending to Out of Stock':
        return 'text-orange-500';
      case 'Total Categories':
        return 'text-blue-600';
      case 'Total Brands':
        return 'text-purple-600';
      default:
        return 'text-dark';
    }
  };

  const stats = [
    {
      title: 'Total Products',
      value: inventoryData.length,
    },
    {
      title: 'In-Stock Products',
      value: inventoryData.filter((item) => item.status === 'in_stock').length,
    },
    {
      title: 'Out of Stock',
      value: inventoryData.filter((item) => item.status === 'out_of_stock').length,
    },
    {
      title: 'Tending to Out of Stock',
      value: inventoryData.filter((item) => item.status === 'low_stock').length,
    },
    {
      title: 'Total Categories',
      value: new Set(inventoryData.map((item) => item.category)).size,
    },
    {
      title: 'Total Brands',
      value: new Set(inventoryData.map((item) => item.brand)).size,
    },
  ];

  // Fetch inventory data (simulated)
  const fetchInventory = async () => {
    setLoading(true);
    setTimeout(() => {
      setInventoryData(sampleInventoryData);
      setTotalResults(sampleInventoryData.length);
      setTotalPages(Math.ceil(sampleInventoryData.length / 5));
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Get unique filter options
  const categories = ['All Categories', ...new Set(inventoryData.map((item) => item.category))];
  const subcategories = [
    'All Subcategories',
    ...new Set(inventoryData.map((item) => item.subcategory).filter(Boolean)),
  ];
  const statusOptions = ['All Status', 'In Stock', 'Low Stock', 'Out of Stock'];

  // Filter logic
  const filteredInventory = inventoryData.filter((item) => {
    const matchesSearch =
      searchTerm === '' ||
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      categoryFilter === 'All Categories' || item.category === categoryFilter;

    const matchesSubcategory =
      subcategoryFilter === 'All Subcategories' || item.subcategory === subcategoryFilter;

    const matchesStatus =
      statusFilter === 'All Status' ||
      (statusFilter === 'In Stock' && item.status === 'in_stock') ||
      (statusFilter === 'Low Stock' && item.status === 'low_stock') ||
      (statusFilter === 'Out of Stock' && item.status === 'out_of_stock');

    return matchesSearch && matchesCategory && matchesSubcategory && matchesStatus;
  });

  const paginatedData = filteredInventory.slice((currentPage - 1) * 5, currentPage * 5);

  // Handlers
  const handleAddClick = () => {
    navigate('/dashboard/add-product');
  };

const handleEditProduct = (row) => {
  navigate('/dashboard/add-product', { state: { product: row } });
};

  // Handlers
  const handleDeleteProduct = (row) => {
    setProductToDelete(row);      // <-- Uncomment this line
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (!productToDelete) return; // <-- Uncomment this guard clause

    setIsDeleting(true);
    // Simulate API call with 2-second delay
    setTimeout(() => {
      setInventoryData((prev) => prev.filter((item) => item.id !== productToDelete.id));
      toast.success(`${productToDelete.name} has been deleted.`);
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
      setProductToDelete(null);
    }, 2000);
  };

  const cancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const handleCloseDialog = () => {
    setIsAddProductOpen(false);
    setSelectedProduct(null);
  };

  const getStockStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_stock':
        return 'text-[#008236] bg-[#DCFCE7]';
      case 'low_stock':
        return 'text-[#F54900] bg-[#FEF3C7]';
      case 'out_of_stock':
        return 'text-[#6B7280] bg-[#F3F4F6]';
      default:
        return 'text-[#364153] bg-[#F3F4F6]';
    }
  };

  const getStockStatusText = (status) => {
    switch (status?.toLowerCase()) {
      case 'in_stock':
        return 'In Stock';
      case 'low_stock':
        return 'Low Stock';
      case 'out_of_stock':
        return 'Out of Stock';
      default:
        return status;
    }
  };

  // Table columns
  const columns = [
    {
      id: 'product',
      header: 'PRODUCT',
      accessor: 'name',
      minWidth: '230px',
      headerClassName: 'pl-5',
      render: (row) => (
        <div className="flex items-center gap-3 ml-3">
          <div>
            <h1 className="font-normal text-[16px] text-dark leading-6">{row.name}</h1>
            <h1 className="font-normal text-sm text-[#6A7282] leading-5">{row.sku}</h1>
          </div>
        </div>
      ),
    },
    {
      id: 'category_sub',
      header: 'CATEGORY / SUB',
      accessor: 'category',
      minWidth: '150px',
      render: (row) => (
        <div className="flex-col justify-start items-center h-full">
          <span className="font-normal text-[14px] text-dark">{row.category}</span>
          <h1 className="font-normal text-sm text-[#6A7282] leading-5">{row.subcategory}</h1>
        </div>
      ),
    },
    {
      id: 'brand',
      header: 'BRAND',
      accessor: 'brand',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <span className="font-normal text-[14px] text-dark">{row.brand}</span>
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
            {row.stock}/{row.unit}
          </p>
        </div>
      ),
    },
    {
      id: 'price',
      header: 'PRICE',
      accessor: 'price',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <p className="font-normal text-[16px] leading-6 text-dark">{formatIndianPrice(row.price)}</p>
        </div>
      ),
    },
    {
      id: 'tag',
      header: 'TAG',
      accessor: 'tags',
      render: (row) => (
        <div className="flex flex-wrap gap-1 items-center h-full max-w-50">
          {row.tags?.map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-1 text-xs rounded-full bg-violet-100 text-violet-800 whitespace-nowrap"
            >
              {tag}
            </span>
          ))}
        </div>
      ),
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      headerClassName: 'flex justify-start',
      render: (row) => (
        <div className="flex justify-start items-center h-full">
          <span
            className={`px-4 py-2 rounded-full flex justify-center items-center ${getStockStatusColor(
              row?.status
            )}`}
          >
            <p className="font-normal text-sm leading-4">{getStockStatusText(row?.status)}</p>
          </span>
        </div>
      ),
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

  return (
    <div className="px-6 py-3 w-full h-full overflow-y-auto hide-scrollbar bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title title={'Dashboard'} des={'Real-time inventory overview'} />
        <div className="flex items-center gap-4">
          <HeaderButton
            icon={<PlusIcon width={16} height={16} />}
            className={'bg-[#00A63E] rounded-lg'}
            hoverClass={'hover:bg-green-700'}
            title={'Add Product'}
            onClick={handleAddClick}
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="flex flex-wrap gap-3 mt-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="min-w-[150px] max-w-[200px] flex-1 bg-white px-6 py-4 rounded-2xl border border-bordrColor flex-col justify-between flex"
          >
            <h1 className="font-normal text-[#4A5565] text-sm leading-5">{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getValueColor(item.title)}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search + Filters */}
      <div className="relative z-20 bg-light border-bordrColor border rounded-2xl mt-4 p-3 flex items-center gap-3 flex-wrap">
        {/* Search Input */}
        <div className="flex-1 min-w-50 px-4 py-2 flex gap-3 items-center border rounded-xl border-bordrColor">
          <SearchIcon width={16} height={16} stroke={'#99A1AF'} />
          <input
            type="text"
            placeholder="Search products, SKU......"
            className="w-full outline-none bg-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div className="relative group">
          <div className="flex items-center border min-w-40 justify-between border-bordrColor rounded-xl px-4 py-2 cursor-pointer bg-white">
            <h1>{categoryFilter}</h1>
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => setCategoryFilter(cat)}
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
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50">
            {subcategories.map((sub, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => setSubcategoryFilter(sub)}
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
            <ChevronDown width={16} height={16} stroke={'#000'} />
          </div>
          <div className="absolute hidden group-hover:block hover:block w-full mt-1 bg-white border border-bordrColor rounded-xl shadow-lg z-50">
            {statusOptions.map((status, idx) => (
              <div
                key={idx}
                className="px-4 py-2 hover:bg-gray-50 cursor-pointer first:rounded-t-xl last:rounded-b-xl"
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="mt-4">
        <DataTable
          title="Products Inventory"
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredInventory.length}
          onPageChange={(page) => setCurrentPage(page)}
          isLoading={loading}
          emptyMessage="No products found"
          rowsPerPage={5}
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
    </div>
  );
};

export default DashBoard;