// StockRequestTable.jsx
import React, { useState, useEffect, useMemo } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { MoreHorizontal, Search, Eye, Package } from 'lucide-react';
import { toast } from 'sonner';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { useNavigate } from 'react-router-dom';
import { getStockAlert } from '../../../lib/Im_Api';
import ImageModal from '../../../components/DeshBoardComponents/common/ImageModal';
import { getApiError } from '../../../lib/error';

// Simple stat icons
const TotalRequestIcon = () => (
  <div className="p-2 bg-blue-100 rounded-lg">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  </div>
);

const ResolvedIcon = () => (
  <div className="p-2 bg-green-100 rounded-lg">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  </div>
);

const PendingIcon = () => (
  <div className="p-2 bg-yellow-100 rounded-lg">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#CA8A04" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  </div>
);

const AvgTimeIcon = () => (
  <div className="p-2 bg-purple-100 rounded-lg">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9333EA" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  </div>
);

const StockRequestTable = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [hoveredRowId, setHoveredRowId] = useState(null);
  const [stockRequests, setStockRequests] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  
  // Image Modal State
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const navigate = useNavigate();
  const rowsPerPage = 10;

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

  // Fetch data from API with pagination and filters
  const fetchData = async (page = 1) => {
    setIsLoading(true);
    try {
      const payload = {
        params: {
          page: page,
          length: rowsPerPage,
          search: searchTerm || undefined,
          stock_status: "PO_REQUESTED"
        }
      };
      
      console.log("StockRequestTable payload:", payload);
      
      const response = await getStockAlert(payload);
      
      if (response?.data) {
        // Transform API data to match table structure
        const transformedData = response.data.data.map((item, index) => ({
          id: item.product_sku || index,
          product: item.name,
          category: item.category__category_name,
          subCategory: item.subcategory__sub_category_name || '',
          brand: item.brand__brand_name,
          requestDate: new Date().toLocaleDateString('en-GB', { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
          }),
          requestQty: item.stock <= 5 ? Math.ceil(50 - item.stock) : 0,
          requestUnit: item.unit__unit_name || 'Piece',
          receivedQty: item.stock > 0 ? item.stock : '-',
          receivedUnit: item.unit__unit_name || 'Piece',
          price: `₹${item.selling_price?.toLocaleString() || 0}`,
          status: getRequestStatus(item.stock),
          original_price: item.original_price,
          sku: item.product_sku,
          expire_date: item.expire_date,
          seller_name: item.seller_name,
          dietary_preference: item.dietary_preference,
          images: item.images,
          image_urls: item.image_urls || [],
          display_images: (item.image_urls || []).filter(url => url && url !== null),
          stock: item.stock
        }));
        
        setStockRequests(transformedData);
        setTotalRecords(response.data.recordsTotal || transformedData.length);
        setTotalPages(Math.ceil((response.data.recordsTotal || transformedData.length) / rowsPerPage));
      }
    } catch (error) {
      console.error('Error fetching stock requests:', error);
      toast.error(getApiError(error, 'Failed to fetch stock requests'));
    } finally {
      setIsLoading(false);
    }
  };

  // Determine request status based on stock level
  const getRequestStatus = (stock) => {
    if (stock === 0) return 'Pending';
    if (stock <= 5) return 'Pending';
    if (stock > 5 && stock <= 20) return 'Restocked';
    return 'Restocked';
  };

  // Calculate stats from API data
  const stats = useMemo(() => {
    const totalRequests = stockRequests.length;
    const resolved = stockRequests.filter(item => item.status === 'Restocked').length;
    const pending = stockRequests.filter(item => item.status === 'Pending').length;
    const avgResolutionTime = pending > 0 ? '3.4 hrs' : '2.1 hrs';
    
    return [
      { title: 'Total Stock Request', value: totalRequests, icon: <TotalRequestIcon /> },
      { title: 'Resolved', value: resolved, icon: <ResolvedIcon /> },
      { title: 'Pending', value: pending, icon: <PendingIcon /> },
      { title: 'Avg Resolution Time', value: avgResolutionTime, icon: <AvgTimeIcon /> },
    ];
  }, [stockRequests]);

  // Fetch data when page or filters change
  useEffect(() => {
    fetchData(currentPage);
  }, [currentPage, searchTerm, categoryFilter, statusFilter]);

  // Reset to first page when any filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, categoryFilter, statusFilter]);

  // Unique categories for filter dropdown
  const categories = useMemo(() => {
    const cats = stockRequests.map((r) => r.category);
    return ['All Categories', ...new Set(cats.filter(Boolean))];
  }, [stockRequests]);

  // Status badge renderer
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#FFEDD4] text-[#CA3500]">
            Pending
          </span>
        );
      case 'Restocked':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#D4FFDF] text-[#0A880A]">
            Restocked
          </span>
        );
      case 'Reject':
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#FFE2E2] text-[#C10007]">
            Reject
          </span>
        );
      default:
        return (
          <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-gray-100 text-gray-800">
            {status}
          </span>
        );
    }
  };

  // Handle action button clicks
  const handleAction = (action, row) => {
    toast.success(`${action} clicked for ${row.product}`);
    if (action === 'View Details') {
      navigate('/dashboard/stock-view-details', { state: { row } });
    }
  };

  // Table columns
  const columns = [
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
      render: (row) => <span className="text-sm font-medium">{row.price}</span>,
    },
    {
      header: 'STATUS',
      accessor: 'status',
      minWidth: '120px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center',
      render: (row) => getStatusBadge(row.status),
    },
    {
      header: 'ACTION',
      accessor: 'action',
      minWidth: '80px',
      headerClassName: 'justify-center flex',
      cellClassName: 'flex justify-center items-center relative',
      render: (row) => (
        <div className="relative">
          <button 
            className="p-1 rounded-lg border border-bordrColor hover:bg-gray-100"
            onClick={() => setHoveredRowId(hoveredRowId === row.id ? null : row.id)}
          >
            <MoreHorizontal size={18} className="text-gray-600" />
          </button>
          {hoveredRowId === row.id && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10 py-1">
              <button
                onClick={() => {
                  handleAction('View Details', row);
                  setHoveredRowId(null);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              >
                <Eye size={16} />
                View Details
              </button>
              {row.status === 'Pending' && (
                <button
                  onClick={() => {
                    handleAction('Update in Stock', row);
                    setHoveredRowId(null);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                >
                  <Package size={16} />
                  Update in Stock
                </button>
              )}
            </div>
          )}
        </div>
      ),
    },
  ];

  // Pagination
  const currentData = stockRequests.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  

  return (
    <div className="mt-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl py-2 px-4 border border-gray-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{stat.title}</span>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Search and Filter Bar */}
      <div className="flex bg-white flex-wrap items-center gap-3 mb-4 p-4 border border-bordrColor rounded-2xl">
        <div className="relative flex-1 min-w-60">
          <Search
            size={18}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search products, Brand, Category..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        data={currentData}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={totalPages}
        isLoading={isLoading}
        totalResults={totalRecords}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        maxHeight="500px"
      />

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
    </div>
  );
};

export default StockRequestTable;