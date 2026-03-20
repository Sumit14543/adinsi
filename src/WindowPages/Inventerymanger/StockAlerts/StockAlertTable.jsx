// StockAlertTable.jsx
import React, { useState, useEffect, useMemo } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { AlertIcon, BellIcon2, GrowIcon, LowStockIcon } from '../../../assets/SvgIcons/SvgIcons';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import RequestPO from './RequestPO';
import { toast } from 'sonner';

const StockAlertTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [inventoryData, setInventoryData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // New state for Request PO dialog
  const [isRequestPOOpen, setIsRequestPOOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const rowsPerPage = 10;

  const handleRequestPOClick = (product) => {
    setSelectedProduct(product);
    setIsRequestPOOpen(true);
  };

  const handleClosePO = () => {
    setIsRequestPOOpen(false);
    setSelectedProduct(null);
  };

  const handleSubmitPO = (product, quantity) => {
    // Here you can perform the actual PO request (API call, etc.)
    console.log('Request PO for', product.product, 'quantity:', quantity);
    // Optionally show a success message
  };


  // Exact data from the image
  const initialInventoryData = [
    {
      id: 1,
      product: 'Ergonomic Keyboard',
      category: 'Electronics',
      subCategory: 'Audio',
      brand: 'SoundMax',
      quantity: 1,
      unit: 'Piece',
      price: 499,
      status: 'Low Stock',
    },
    {
      id: 2,
      product: 'Organic Coffee Beans',
      category: 'Electronics',
      subCategory: 'Accessories',
      brand: 'KeyTech',
      quantity: 2,
      unit: 'Piece',
      price: 499,
      status: 'Low Stock',
    },
    {
      id: 3,
      product: 'Vitamin C Supplement',
      category: 'Food & Beverages',
      subCategory: '',
      brand: 'BeanCraft',
      quantity: 0,
      unit: 'Kg',
      price: 859,
      status: 'Out of Stock',
    },
    {
      id: 4,
      product: 'Stainless Water Bottle',
      category: 'Kitchen',
      subCategory: 'Drinkware',
      brand: 'HydroPlus',
      quantity: 1,
      unit: 'Piece',
      price: 1299,
      status: 'Low Stock',
    },
    {
      id: 5,
      product: 'Vitamin C Supplement',
      category: 'Health',
      subCategory: 'Vitamins',
      brand: 'VitaLife',
      quantity: 1,
      unit: 'Box',
      price: 859,
      status: 'Low Stock',
    },
    {
      id: 6,
      product: 'Vitamin C Supplement',
      category: 'Electronics',
      subCategory: 'Accessories',
      brand: 'VitaLife',
      quantity: 1,
      unit: 'Box',
      price: 859,
      status: 'Low Stock',
    },
    {
      id: 7,
      product: 'Vitamin C Supplement',
      category: 'Electronics',
      subCategory: 'Accessories',
      brand: 'VitaLife',
      quantity: 1,
      unit: 'Box',
      price: 859,
      status: 'Low Stock',
    },
    {
      id: 8,
      product: 'Vitamin C Supplement',
      category: 'Electronics',
      subCategory: 'Accessories',
      brand: 'VitaLife',
      quantity: 1,
      unit: 'Box',
      price: 859,
      status: 'Out of Stock',
    },
  ];

  // Summary cards (hardcoded values from the image)
  const badge = [
    {
      title: 'Out of Stock',
      value: 5,
      icon: (
        <div className="p-2 bg-red-100 rounded-lg">
          <AlertIcon width={20} height={20} stroke="#DC2626" />
        </div>
      ),
      des: 'Immediate action needed',
    },
    {
      title: 'Low Stock',
      value: 1,
      icon: (
        <div className="p-2 bg-yellow-100 rounded-lg">
          <LowStockIcon width={20} height={20} stroke="#CA8A04" />
        </div>
      ),
      des: 'Below min threshold',
    },
    {
      title: 'Well Stocked',
      value: 2,
      icon: (
        <div className="p-2 bg-purple-100 rounded-lg">
          <GrowIcon width={20} height={20} stroke="#9333EA" />
        </div>
      ),
      des: 'Above max threshold',
    },
    {
      title: 'Low Stock Threshold',
      value: 10,
      icon: (
        <div className="p-2 bg-blue-100 rounded-lg">
          <BellIcon2 width={20} height={20} stroke="#2563EB" />
        </div>
      ),
      des: 'Pending notifications',
    },
  ];

  useEffect(() => {
    setInventoryData(initialInventoryData);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // Reset to first page when any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedSubCategory, selectedStatus]);

  // Generate unique filter options from data
  const categoryOptions = useMemo(() => {
    const categories = inventoryData.map((item) => item.category);
    return ['All', ...new Set(categories)];
  }, [inventoryData]);

  const subCategoryOptions = useMemo(() => {
    const subCategories = inventoryData
      .map((item) => item.subCategory)
      .filter((sub) => sub !== ''); // exclude empty for now
    const uniqueSubs = ['All', ...new Set(subCategories)];
    // If there is any item with empty subCategory, add "None" option
    if (inventoryData.some((item) => item.subCategory === '')) {
      uniqueSubs.push('None');
    }
    return uniqueSubs;
  }, [inventoryData]);

  const statusOptions = useMemo(() => {
    const statuses = inventoryData.map((item) => item.status);
    return ['All', ...new Set(statuses)];
  }, [inventoryData]);

  // Filter data based on search and selected filters
  const filteredData = useMemo(() => {
    return inventoryData.filter((item) => {
      // Search filter
      const matchesSearch =
        searchTerm === '' ||
        item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase());

      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      // Subcategory filter
      let matchesSubCategory = true;
      if (selectedSubCategory !== 'All') {
        if (selectedSubCategory === 'None') {
          matchesSubCategory = item.subCategory === '';
        } else {
          matchesSubCategory = item.subCategory === selectedSubCategory;
        }
      }

      // Status filter
      const matchesStatus =
        selectedStatus === 'All' || item.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesSubCategory && matchesStatus;
    });
  }, [inventoryData, searchTerm, selectedCategory, selectedSubCategory, selectedStatus]);

  // Define table columns exactly as in the image
  const columns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '210px',
      headerClassName: 'pl-5',
      cellClassName: "pl-5",
      render: (row) => <span className="font-normal text-sm text-gray-900">{row.product}</span>,
    },
    {
      header: 'CATEGORY / SUB',
      accessor: 'category',
      minWidth: '180px',
      render: (row) => (
        <div className='flex flex-col '>
          <span className='text-[#4A5565] font-medium text-sm'>{row.category}</span>
          {row.subCategory && <span className="text-[#8C9096] text-xs font-normal">{row.subCategory}</span>}
        </div>
      ),
    },
    {
      header: 'BRAND',
      accessor: 'brand',
      minWidth: '130px',
      cellClassName: "text-[#4A5565] font-normal text-sm",

      render: (row) => <span>{row.brand}</span>,
    },
    {
      header: 'QTY/ UNIT',
      accessor: 'quantity',
      minWidth: '100px',
      cellClassName: "text-[#4A5565] font-normal text-sm",

      render: (row) => `${row.quantity}/${row.unit}`,
    },
    {
      header: 'PRICE',
      accessor: 'price',
      minWidth: '100px',
      cellClassName: "text-[#4A5565] font-normal text-sm",
      render: (row) => `₹${row.price}`,
    },
    {
      header: 'STATUS',
      accessor: 'status',
      minWidth: '120px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => {
        const statusStyles = {
          'Low Stock': 'bg-[#FFEDD4] text-[#CA3500] ',
          'Out of Stock': 'bg-[#FFE2E2] text-[#C10007] ',
        };
        return (
          <span
            className={`px-3 py-1 text-xs font-normal rounded-lg  ${statusStyles[row.status]}`}
          >
            {row.status}
          </span>
        );
      },
    },
    {
      header: 'ACTION',
      accessor: 'action',
      minWidth: '130px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          onClick={() => handleRequestPOClick(row)}
          className="text-white bg-[#16A34A] hover:bg-green-800 text-sm font-medium px-3 py-2 rounded-lg">
          +  Request PO
        </button>
      ),
    },
  ];

  // Pagination
  const getCurrentPageData = () => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return filteredData.slice(startIndex, endIndex);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (isLoading) {
    return <Skeleton2 />;
  }

  return (
    <div className="mt-0">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 mt-4">
        {badge.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 border transition-all cursor-pointer border-bordrColor"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">{item.title}</span>
              {item.icon}
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-bold">{item.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filters - Inline */}
      <div className="flex bg-white p-4 border border-bordrColor rounded-2xl flex-col md:flex-row gap-3 mb-4">
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search products, Brand, Category..."
          className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Category Filter */}
        <select
          className="p-2  border border-gray-300 text-sm font-inter text-dark rounded-lg focus:outline-none min-w-35"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categoryOptions.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>

        {/* Subcategory Filter */}
        <select
          className="p-2 border border-gray-300 text-sm font-inter text-dark rounded-lg focus:outline-none min-w-35"
          value={selectedSubCategory}
          onChange={(e) => setSelectedSubCategory(e.target.value)}
        >
          {subCategoryOptions.map((sub) => (
            <option key={sub} value={sub}>
              {sub === 'All' ? 'All Subcategories' : sub === 'None' ? 'No Subcategory' : sub}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          className="p-2 border border-gray-300 text-sm font-inter text-dark rounded-lg focus:outline-none min-w-35"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status === 'All' ? 'All Statuses' : status}
            </option>
          ))}
        </select>
      </div>

      {/* Data Table */}
      <DataTable
        data={getCurrentPageData()}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={Math.ceil(filteredData.length / rowsPerPage)}
        totalResults={filteredData.length}
        rowsPerPage={rowsPerPage}
        maxHeight="500px"
        onPageChange={handlePageChange}
      />
     // Pass toast function
      <RequestPO
        isOpen={isRequestPOOpen}
        onClose={handleClosePO}
        product={selectedProduct}
        onSubmit={handleSubmitPO}
        showToast={(message) => toast.success(message)}
      />
    </div>

  );
};

export default StockAlertTable;