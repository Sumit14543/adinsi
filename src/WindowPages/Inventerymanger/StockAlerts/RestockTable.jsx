// StockRequestTable.jsx
import React, { useState, useEffect, useMemo } from 'react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { MoreHorizontal, Search, Eye, Package } from 'lucide-react';
import { toast } from 'sonner';
import Skeleton2 from '../../../components/DeshBoardComponents/common/Skeleton2';
import { useNavigate } from 'react-router-dom';

// Simple stat icons (unchanged)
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
  const [alertTypeFilter, setAlertTypeFilter] = useState('Alert Type ▼'); // dummy
  const [dateRange, setDateRange] = useState('Date Range'); // dummy
  const [hoveredRowId, setHoveredRowId] = useState(null); // track which row's action is hovered
  const navigate = useNavigate();

  // Updated data with Indian Rupees (₹)
  const allRequests = useMemo(
    () => [
      {
        id: 1,
        product: 'Ergonomic Keyboard',
        category: 'Electronics',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Piece',
        receivedQty: '-',
        receivedUnit: '',
        price: '₹499',
        status: 'Pending',
      },
      {
        id: 2,
        product: 'Organic Coffee Beans',
        category: 'Food',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Piece',
        receivedQty: '40',
        receivedUnit: 'Piece',
        price: '₹499',
        status: 'Restocked',
      },
      {
        id: 3,
        product: 'Vitamin C Supplement',
        category: 'Health',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Kg',
        receivedQty: '-',
        receivedUnit: '',
        price: '₹859',
        status: 'Pending',
      },
      {
        id: 4,
        product: 'Stainless Water Bottle',
        category: 'Accessories',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Piece',
        receivedQty: '50',
        receivedUnit: 'Piece',
        price: '₹1299',
        status: 'Pending',
      },
      {
        id: 5,
        product: 'Vitamin C Supplement',
        category: 'Health',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Box',
        receivedQty: '-',
        receivedUnit: '',
        price: '₹859',
        status: 'Reject',
      },
      {
        id: 6,
        product: 'Vitamin C Supplement',
        category: 'Health',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Box',
        receivedQty: '-',
        receivedUnit: '',
        price: '₹859',
        status: 'Pending',
      },
      {
        id: 7,
        product: 'Vitamin C Supplement',
        category: 'Health',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Box',
        receivedQty: '40',
        receivedUnit: 'Box',
        price: '₹859',
        status: 'Restocked',
      },
      {
        id: 8,
        product: 'Vitamin C Supplement',
        category: 'Health',
        requestDate: '10 Jan 2025',
        requestQty: '50',
        requestUnit: 'Box',
        receivedQty: '50',
        receivedUnit: 'Box',
        price: '₹859',
        status: 'Restocked',
      },
    ],
    []
  );

  // Stats data (unchanged)
  const stats = [
    { title: 'Total Stock Request', value: 28, icon: <TotalRequestIcon /> },
    { title: 'Resolved', value: 22, icon: <ResolvedIcon /> },
    { title: 'Pending', value: 4, icon: <PendingIcon /> },
    { title: 'Avg Resolution Time', value: '3.4 hrs', icon: <AvgTimeIcon /> },
  ];

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Unique categories for filter dropdown
  const categories = useMemo(() => {
    const cats = allRequests.map((r) => r.category);
    return ['All Categories', ...new Set(cats)];
  }, [allRequests]);

  // Filter data
  const filteredData = useMemo(() => {
    return allRequests.filter((item) => {
      const matchesSearch = item.product
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === 'All Status' || item.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'All Categories' || item.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [allRequests, searchTerm, statusFilter, categoryFilter]);

  // Reset page on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, categoryFilter]);

  // Status badge renderer (unchanged)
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
          <span className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#FFE2E2] text-[#C10007] ">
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
    navigate('/dashboard/stock-view-details',{state:{row}})
    
    // You can add custom logic here (e.g., open a modal)
  };

  // Table columns
  const columns = [
    {
      header: 'PRODUCT',
      accessor: 'product',
      minWidth: '200px',
      headerClassName: 'pl-5',
      render: (row) => (
        <span className="text-sm font-normal text-[#101828] pl-5">{row.product}</span>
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
          {row.requestQty}/{row.requestUnit}
        </span>
      ),
    },
    {
      header: 'RECEIVED QTY / UNIT',
      accessor: 'receivedQty',
      minWidth: '150px',
      render: (row) => (
        <span className="text-sm font-normal text-[#4A5565]">
          {row.receivedQty}
          {row.receivedUnit && `/${row.receivedUnit}`}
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
      cellClassName: 'flex justify-center items-center relative', // added relative for popover positioning
      render: (row) => (
        <div
          className="relative"
          onClick={() => setHoveredRowId(row.id)}
        
          // onMouseLeave={() => setHoveredRowId(null)}
        >
          <button className="p-1 rounded-lg border border-bordrColor hover:bg-gray-100">
            <MoreHorizontal size={18} className="text-gray-600" />
          </button>
          {hoveredRowId === row.id && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10 py-1">
              <button
                onClick={() => handleAction('View Details', row)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2"
              >
                <Eye size={16} />
                View Details
              </button>
              {row.status === 'Pending' && (
                <button
                  onClick={() => handleAction('Update in Stock', row)}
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
  const rowsPerPage = 10;
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);
  const currentData = filteredData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (isLoading) {
    return <Skeleton2 />;
  }

  return (
    <div className="mt-4">
      {/* Stats Cards (unchanged) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 border border-gray-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{stat.title}</span>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Search and Filter Bar (unchanged) */}
      <div className="flex bg-white flex-wrap items-center gap-3 mb-4 p-4 border border-bordrColor rounded-2xl">
        <div className="relative flex-1 min-w-[240px]">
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
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
        >
          <option>Date Range</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm"
          value={alertTypeFilter}
          onChange={(e) => setAlertTypeFilter(e.target.value)}
        >
          <option>Alert Type</option>
          <option>Low Stock</option>
          <option>Expiring</option>
        </select>
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-sm"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All Status</option>
          <option>Pending</option>
          <option>Restocked</option>
          <option>Reject</option>
        </select>
      </div>

      {/* Data Table */}
      <DataTable
        data={currentData}
        columns={columns}
        showPagination={true}
        currentPage={currentPage}
        totalPages={totalPages}
        totalResults={filteredData.length}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        maxHeight="500px"
      />
    </div>
  );
};

export default StockRequestTable;