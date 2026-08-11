import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { AlertIcon, BellIcon2, GrowIcon, LowStockIcon } from '../../../assets/SvgIcons/SvgIcons';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import RequestPO from './RequestPO';
import { toast } from 'sonner';
import { getStockAlert } from '../../../lib/dummyData';
import { FilterIcon, Package, X } from 'lucide-react';
import ImageModal from '../../../components/DeshBoardComponents/common/ImageModal';
import FormForSerachData from './FormForSerachData';
import { getApiError } from '../../../lib/error';

const StockAlertTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [inventoryData, setInventoryData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedTab, setSelectedTab] = useState('Stock Alert');

  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});

  // New state for Request PO dialog
  const [isRequestPOOpen, setIsRequestPOOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Image Modal State
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const rowsPerPage = 10;

  const tabs = [
    {
      title: 'Stock Alert',
      badge: 0
    },
    {
      title: 'Restock',
      badge: 3
    }
  ];

  // Debounce search term with 1 second delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      console.log("Search triggered after 1 second:", searchTerm);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  // Reset to first page when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm !== undefined) {
      setCurrentPage(1);
    }
  }, [debouncedSearchTerm]);

  // Add this function to handle filter application
  const handleApplyFilters = (filters) => {
    console.log("Filters applied in parent:", filters);
    setActiveFilters(filters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handleRequestPOClick = (product) => {
    setSelectedProduct(product);
    setIsRequestPOOpen(true);
  };

  const handleClosePO = () => {
    setIsRequestPOOpen(false);
    setSelectedProduct(null);
  };

  const handleSubmitPO = (product, quantity) => {
    console.log('Request PO for', product.name, 'quantity:', quantity);
  };

  // Handle page change
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearchTerm('');
    setDebouncedSearchTerm('');
    setCurrentPage(1);
  };

  // Handle image click to open modal
  const handleImageClick = (images, index) => {
    if (images && images.length > 0) {
      setModalImages(images);
      setCurrentImageIndex(index);
      setIsImageModalOpen(true);
    } else {
      toast.info('No images available for this product');
    }
  };

  // Close image modal
  const handleCloseModal = () => {
    setIsImageModalOpen(false);
    setModalImages([]);
    setCurrentImageIndex(0);
  };

  // Next image
  const handleNextImage = () => {
    if (currentImageIndex < modalImages.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    }
  };

  // Previous image
  const handlePrevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    }
  };

  // Determine request status based on stock level (for Restock tab)
  const getRequestStatus = (stock) => {
    if (stock === 0) return 'Pending';
    if (stock <= 5) return 'Pending';
    if (stock > 5 && stock <= 20) return 'Restocked';
    return 'Restocked';
  };

  // Update the fetchData function to include proper transformation
  const fetchData = async (page = 1) => {
    setIsLoading(true);
    try {
      const params = {
        page: page,
        length: rowsPerPage,
        search: debouncedSearchTerm || undefined,
        ...(selectedTab === 'Restock' && { stock_status: 'PO_REQUESTED' })
      };

      // Add active filters to params - ensure we're sending IDs
      if (activeFilters.category_id) {
        params.category_id = activeFilters.category_id;
      }
      if (activeFilters.subcategory_id) {
        params.subcategory_id = activeFilters.subcategory_id;
      }
      if (activeFilters.brand_id) {
        params.brand_id = activeFilters.brand_id;
      }
      if (activeFilters.name) {
        params.name = activeFilters.name;
      }
      if (activeFilters.dietary_preference) {
        params.dietary_preference = activeFilters.dietary_preference;
      }
      if (activeFilters.is_expire) {
        params.is_expire = activeFilters.is_expire;
      }

      const payload = { params };
      console.log("Final API payload:", payload);

      const response = await getStockAlert(payload);
      console.log("API response:", response.data);

      if (response?.data?.data) {
        const transformedData = response.data.data.map((item, index) => ({
          id: item.product_sku || index,
          product: item.name,
          category: item.category__category_name,
          subCategory: item.subcategory__sub_category_name || '',
          brand: item.brand__brand_name,
          quantity: item.stock,
          unit: item.unit__unit_name || 'Piece',
          price: item.selling_price,
          status: selectedTab === 'Restock'
            ? getRequestStatus(item.stock)
            : (item.stock === 0 ? 'Out of Stock' : (item.stock <= 5 ? 'Low Stock' : 'Well Stocked')),
          original_price: item.original_price,
          sku: item.product_sku,
          expire_date: item.expire_date,
          seller_name: item.seller_name,
          dietary_preference: item.dietary_preference,
          images: item.images,
          image_urls: item.image_urls || [],
          display_images: (item.image_urls || []).filter(url => url && url !== null),
          stock: item.stock,
          // Additional fields for Restock tab
          requestDate: new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          }),
          requestQty: item.stock <= 5 ? Math.ceil(50 - item.stock) : 0,
          requestUnit: item.unit__unit_name || 'Piece',
          receivedQty: item.stock > 0 ? item.stock : '-',
          receivedUnit: item.unit__unit_name || 'Piece'
        }));

        setInventoryData(transformedData);
        setTotalRecords(response.data.recordsTotal || transformedData.length);
        setTotalPages(Math.ceil((response.data.recordsTotal || transformedData.length) / rowsPerPage));
      } else {
        // Handle empty data
        setInventoryData([]);
        setTotalRecords(0);
        setTotalPages(1);
      }
    } catch (error) {
      console.error('Error fetching stock alerts:', error);
      toast.error(getApiError(error, 'Failed to fetch stock alerts'));
      setInventoryData([]);
      setTotalRecords(0);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate summary statistics from API data
  const summaryStats = useMemo(() => {
    const outOfStock = inventoryData.filter(item => item.status === 'Out of Stock').length;
    const lowStock = inventoryData.filter(item => item.status === 'Low Stock').length;
    const wellStocked = inventoryData.filter(item => item.status === 'Well Stocked').length;
    const lowStockThreshold = inventoryData.filter(item => item.quantity <= 10 && item.quantity > 0).length;
    const pending = inventoryData.filter(item => item.status === 'Pending').length;
    const restocked = inventoryData.filter(item => item.status === 'Restocked').length;

    return { outOfStock, lowStock, wellStocked, lowStockThreshold, pending, restocked };
  }, [inventoryData]);

  // Different badge configurations based on selected tab
  const stockAlertBadge = [
    {
      title: 'Out of Stock',
      value: summaryStats.outOfStock,
      icon: (
        <div className="p-2 bg-red-100 rounded-lg">
          <AlertIcon width={20} height={20} stroke="#DC2626" />
        </div>
      ),
      des: 'Immediate action needed',
    },
    {
      title: 'Low Stock',
      value: summaryStats.lowStock,
      icon: (
        <div className="p-2 bg-yellow-100 rounded-lg">
          <LowStockIcon width={20} height={20} stroke="#CA8A04" />
        </div>
      ),
      des: 'Below min threshold',
    },
    {
      title: 'Well Stocked',
      value: summaryStats.wellStocked,
      icon: (
        <div className="p-2 bg-purple-100 rounded-lg">
          <GrowIcon width={20} height={20} stroke="#9333EA" />
        </div>
      ),
      des: 'Above max threshold',
    },
    {
      title: 'Low Stock Threshold',
      value: summaryStats.lowStockThreshold,
      icon: (
        <div className="p-2 bg-blue-100 rounded-lg">
          <BellIcon2 width={20} height={20} stroke="#2563EB" />
        </div>
      ),
      des: 'Pending notifications',
    },
  ];

  const restockBadge = [
    {
      title: 'Total Stock Request',
      value: inventoryData.length,
      icon: (
        <div className="p-2 bg-blue-100 rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        </div>
      ),
      des: 'Total requests',
    },
    {
      title: 'Resolved',
      value: summaryStats.restocked,
      icon: (
        <div className="p-2 bg-green-100 rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
      ),
      des: 'Completed requests',
    },
    {
      title: 'Pending',
      value: summaryStats.pending,
      icon: (
        <div className="p-2 bg-yellow-100 rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#CA8A04" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
      ),
      des: 'Awaiting action',
    },
    {
      title: 'Avg Resolution Time',
      value: summaryStats.pending > 0 ? '3.4 hrs' : '2.1 hrs',
      icon: (
        <div className="p-2 bg-purple-100 rounded-lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
      ),
      des: 'Average time to resolve',
    },
  ];

  const badge = selectedTab === 'Stock Alert' ? stockAlertBadge : restockBadge;

  // Update the useEffect dependencies
  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage, debouncedSearchTerm, selectedTab, activeFilters]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, selectedTab, activeFilters]);

  // Define table columns based on selected tab
  const stockAlertColumns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '280px',
      headerClassName: 'pl-5',
      cellClassName: "pl-5",
      render: (row) => (
        <div className="flex items-center gap-3">
          {/* Product Image */}
          <div
            className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden cursor-pointer flex-shrink-0 border border-green-200 hover:border-blue-500 transition-all"
            onClick={() => handleImageClick(row.display_images, 0)}
          >
            {row.display_images && row.display_images.length > 0 ? (
              <img
                src={row.display_images[0]}
                alt={row.product}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-200"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="2" y="2" width="20" height="20" rx="2.18"%3E%3C/rect%3E%3Cpath d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"%3E%3C/path%3E%3C/svg%3E';
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-green-100">
                <Package size={28} className="text-green-400" />
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <div className="font-normal text-sm text-gray-900 truncate">{row.product}</div>
            {row.display_images && row.display_images.length > 1 && (
              <div className="flex gap-1 mt-1">
                {row.display_images.slice(0, 3).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-1.5 h-1.5 rounded-full bg-gray-300 cursor-pointer hover:bg-blue-500 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageClick(row.display_images, idx);
                    }}
                  />
                ))}
                {row.display_images.length > 3 && (
                  <span className="text-xs text-gray-400 ml-1">+{row.display_images.length - 3}</span>
                )}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      header: 'CATEGORY / SUB',
      accessor: 'category',
      minWidth: '180px',
      render: (row) => (
        <div className='flex flex-col'>
          <span className='text-[#4A5565] font-medium text-sm'>{row.category || 'N/A'}</span>
          {row.subCategory && <span className="text-[#8C9096] text-xs font-normal">{row.subCategory}</span>}
        </div>
      ),
    },
    {
      header: 'BRAND',
      accessor: 'brand',
      minWidth: '130px',
      cellClassName: "text-[#4A5565] font-normal text-sm",
      render: (row) => <span>{row.brand || 'N/A'}</span>,
    },
    {
      header: 'QTY/ UNIT',
      accessor: 'quantity',
      minWidth: '100px',
      cellClassName: "text-[#4A5565] font-normal text-sm",
      render: (row) => `${row.quantity}/${row.unit || 'Piece'}`,
    },
    {
      header: 'PRICE',
      accessor: 'price',
      minWidth: '100px',
      cellClassName: "text-[#4A5565] font-normal text-sm",
      render: (row) => `₹${row.price?.toLocaleString() || 0}`,
    },
    {
      header: 'STATUS',
      accessor: 'status',
      minWidth: '120px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => {
        const statusStyles = {
          'Low Stock': 'bg-[#FFEDD4] text-[#CA3500]',
          'Out of Stock': 'bg-[#FFE2E2] text-[#C10007]',
          'Well Stocked': 'bg-[#E0F2FE] text-[#0369A1]',
        };
        return (
          <span
            className={`px-3 py-1 text-xs font-normal rounded-lg ${statusStyles[row.status] || 'bg-gray-100 text-gray-600'}`}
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
          className="text-white bg-[#16A34A] hover:bg-green-800 text-sm font-medium px-3 py-2 rounded-lg transition-colors">
          + Request PO
        </button>
      ),
    },
  ];

  const restockColumns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '260px',
      headerClassName: 'pl-5',
      render: (row) => (
        <div className="flex items-center gap-3 pl-5">
          {/* Product Image */}
          <div
            className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden cursor-pointer flex-shrink-0 border border-green-200 hover:border-blue-500 transition-all"
            onClick={() => handleImageClick(row.display_images, 0)}
          >
            {row.display_images && row.display_images.length > 0 ? (
              <img
                src={row.display_images[0]}
                alt={row.product}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-200"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="2" y="2" width="20" height="20" rx="2.18"%3E%3C/rect%3E%3Cpath d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"%3E%3C/path%3E%3C/svg%3E';
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-green-100">
                <Package size={28} className="text-green-400" />
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <div className="font-normal text-sm text-gray-900 truncate">{row.product}</div>
            {row.display_images && row.display_images.length > 1 && (
              <div className="flex gap-1 mt-1">
                {row.display_images.slice(0, 3).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-1.5 h-1.5 rounded-full bg-gray-300 cursor-pointer hover:bg-blue-500 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageClick(row.display_images, idx);
                    }}
                  />
                ))}
                {row.display_images.length > 3 && (
                  <span className="text-xs text-gray-400 ml-1">+{row.display_images.length - 3}</span>
                )}
              </div>
            )}
          </div>
        </div>
      ),
    },
    {
      header: 'CATEGORY',
      accessor: 'category',
      minWidth: '120px',
      render: (row) => (
        <span className="text-sm text-[#4A5565] font-medium font-inter">{row.category || 'N/A'}</span>
      ),
    },
    {
      header: 'REQUEST DATE',
      accessor: 'requestDate',
      minWidth: '120px',
      render: (row) => (
        <span className="text-sm text-[#4A5565] font-medium font-inter">{row.requestDate}</span>
      ),
    },
    {
      header: 'REQUEST QTY / UNIT',
      accessor: 'requestQty',
      minWidth: '150px',
      render: (row) => (
        <span className="text-sm font-normal text-[#4A5565]">
          {row.requestQty > 0 ? `${row.requestQty}/${row.requestUnit}` : 'Auto PO Required'}
        </span>
      ),
    },
    {
      header: 'CURRENT STOCK',
      accessor: 'stock',
      minWidth: '120px',
      render: (row) => (
        <span className="text-sm font-normal text-[#4A5565]">
          {row.stock}/{row.requestUnit}
        </span>
      ),
    },
    {
      header: 'PRICE',
      accessor: 'price',
      minWidth: '100px',
      render: (row) => <span className="text-sm font-medium">₹{row.price}</span>,
    },
    {
      header: 'STATUS',
      accessor: 'status',
      minWidth: '120px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => {
        const statusStyles = {
          'Pending': 'bg-[#FFEDD4] text-[#CA3500]',
          'Restocked': 'bg-[#D4FFDF] text-[#0A880A]',
        };
        return (
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-lg ${statusStyles[row.status] || 'bg-gray-100 text-gray-600'}`}
          >
            {row.status}
          </span>
        );
      },
    },
    {
      header: 'ACTION',
      accessor: 'action',
      minWidth: '80px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => (
        <button
          onClick={() => {
            toast.success(`View details for ${row.product}`);
          }}
          className="text-white bg-[#16A34A] hover:bg-green-800 text-sm font-medium px-3 py-2 rounded-lg transition-colors">
          View Details
        </button>
      ),
    },
  ];

  const columns = selectedTab === 'Stock Alert' ? stockAlertColumns : restockColumns;

  // Optional: Add loading indicator for search
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchTerm) {
      setIsSearching(true);
      const timer = setTimeout(() => {
        setIsSearching(false);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setIsSearching(false);
    }
  }, [searchTerm]);

  return (
    <div className="mt-0">
      <div className="flex flex-col lg:flex-row gap-3 mb-4">
        {/* Tabs */}
        <div className="flex">
          <div className='inline-flex gap-2 bg-[#E1E2E080] px-3 py-2 rounded-2xl'>
            {tabs.map((item, index) => (
              <button
                key={index}
                onClick={() => setSelectedTab(item.title)}
                className={`px-8 py-2 w-40 relative rounded-xl ${selectedTab === item.title ? 'text-dark bg-white' : 'text-[#7E6F67]'} transition-all duration-100 focus:outline-none`}
              >
                {item.title}
                {
                  item.badge > 0 && <span className='w-5 h-5 justify-center font-medium items-center text-white text-xs flex absolute -top-1 -right-2 bg-[#00A63E] rounded-full'>
                    {item.badge}
                  </span>
                }
              </button>
            ))}
          </div>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-1 gap-3">
          {/* Search Input with clear icon and loading indicator */}
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search products, Brand, Category..."
              className="w-full p-2 border h-13 border-gray-300 bg-white rounded-lg focus:outline-none pr-20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* Clear button (X icon) - shows only when there's text */}
            {searchTerm && (
              <button
                onClick={handleClearSearch}
                className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}

            {/* Loading spinner */}
            {isSearching && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-green-600"></div>
              </div>
            )}
          </div>

          <div
            className='bg-white flex justify-center items-center border-2 hover:bg-gray-100 border-bordrColor rounded-xl px-4 cursor-pointer focus:outline-none'
            onClick={() => setIsFilterModalOpen(true)}
          >
            <FilterIcon size={20} color='gray' />
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="flex flex-wrap gap-4 mb-4">
        {badge.map((item, index) => (
          <div
            key={index}
            className="min-w-[200px] flex-1 bg-white rounded-xl py-2 px-4 border transition-all cursor-pointer border-bordrColor hover:shadow-md"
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

      {/* Data Table */}
      <DataTable
        data={inventoryData}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={totalPages}
        isLoading={isLoading}
        totalResults={totalRecords}
        rowsPerPage={rowsPerPage}
        maxHeight="500px"
        onPageChange={handlePageChange}
      />

      {selectedTab === 'Stock Alert' && (
        <RequestPO
          isOpen={isRequestPOOpen}
          onClose={handleClosePO}
          product={selectedProduct}
          onSubmit={handleSubmitPO}
          showToast={(message) => toast.success(message)}
        />
      )}

      {/* Image Modal */}
      {isImageModalOpen && (
        <ImageModal
          images={modalImages}
          currentIndex={currentImageIndex}
          onClose={handleCloseModal}
          onNext={handleNextImage}
          onPrev={handlePrevImage}
        />
      )}

      <FormForSerachData
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        onApplyFilters={handleApplyFilters}
        initialFilters={activeFilters}
      />
    </div>
  );
};

export default StockAlertTable;