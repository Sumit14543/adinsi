import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../../../components/DeshBoardComponents/common/Title';
import { SearchIcon, ViewIcon } from '../../../assets/SvgIcons/SvgIcons';
import { ChevronDown, CheckCircle2, XCircle, Clock } from 'lucide-react';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { getStoredProductRequests } from './productRequestsData';

const ProductRequests = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Load requests from stored data
  const [requests, setRequests] = useState(() => getStoredProductRequests());

  // Re-fetch stored requests when component mounts or gains focus
  useEffect(() => {
    setRequests(getStoredProductRequests());
    const onFocus = () => setRequests(getStoredProductRequests());
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  // Navigate to dedicated Details page
  const handleViewDetails = (reqItem) => {
    navigate('/dashboard/product-requests-details', {
      state: { request: reqItem, id: reqItem.id }
    });
  };

  // Filtered requests
  const filteredRequests = useMemo(() => {
    const searchLower = searchTerm.trim().toLowerCase();

    return requests.filter(r => {
      const matchesStatus =
        statusFilter === 'All Status' || r.status === statusFilter;

      const matchesSearch =
        !searchLower ||
        r.id.toLowerCase().includes(searchLower) ||
        r.name.toLowerCase().includes(searchLower) ||
        (r.supplierName && r.supplierName.toLowerCase().includes(searchLower)) ||
        r.category.toLowerCase().includes(searchLower) ||
        (r.subcategory && r.subcategory.toLowerCase().includes(searchLower)) ||
        (r.variation && r.variation.toLowerCase().includes(searchLower)) ||
        (r.unit && r.unit.toLowerCase().includes(searchLower)) ||
        (r.productTag && r.productTag.toLowerCase().includes(searchLower)) ||
        r.requestedBy.toLowerCase().includes(searchLower) ||
        (r.storeCode && r.storeCode.toLowerCase().includes(searchLower));

      return matchesStatus && matchesSearch;
    });
  }, [requests, statusFilter, searchTerm]);

  // Statistics
  const stats = useMemo(() => {
    const total = requests.length;
    const pending = requests.filter(r => r.status === 'PENDING').length;
    const approved = requests.filter(r => r.status === 'APPROVED').length;
    const rejected = requests.filter(r => r.status === 'REJECTED').length;
    return { total, pending, approved, rejected };
  }, [requests]);

  // Table Columns
  const columns = [
    {
      id: 'id',
      header: 'REQUEST ID',
      accessor: 'id',
      minWidth: '120px',
      headerClassName: 'text-left pl-4 whitespace-nowrap',
      cellClassName: 'font-inter text-sm font-medium text-dark pl-4 whitespace-nowrap',
      render: (row) => (
        <button
          type="button"
          onClick={() => handleViewDetails(row)}
          className="font-inter text-sm font-medium text-dark hover:text-[#008236] hover:underline cursor-pointer text-left"
          title="View Request Details"
        >
          {row.id}
        </button>
      )
    },
    {
      id: 'name',
      header: 'PRODUCT NAME',
      accessor: 'name',
      minWidth: '220px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-dark whitespace-nowrap">{row.name}</span>
      )
    },
    {
      id: 'category',
      header: 'CATEGORY',
      accessor: 'category',
      minWidth: '150px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-dark whitespace-nowrap">{row.category || '-'}</span>
      )
    },
    {
      id: 'subcategory',
      header: 'SUBCATEGORY',
      accessor: 'subcategory',
      minWidth: '150px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => (
        <span className="font-inter font-normal text-sm text-[#7E6F67] whitespace-nowrap">{row.subcategory && row.subcategory !== 'N/A' ? row.subcategory : '-'}</span>
      )
    },
    {
      id: 'requestedBy',
      header: 'STORE NAME',
      accessor: 'requestedBy',
      minWidth: '200px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap py-2',
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-inter font-normal text-sm text-dark whitespace-nowrap">{row.requestedBy}</span>
          <span className="font-inter font-normal text-xs text-[#7E6F67] leading-4 whitespace-nowrap">{row.storeCode || 'ADN32SQ0X0337'}</span>
        </div>
      )
    },
    {
      id: 'date',
      header: 'DATE',
      accessor: 'date',
      minWidth: '110px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => <span className="font-inter font-normal text-xs text-[#7E6F67] whitespace-nowrap">{row.date}</span>
    },
    {
      id: 'status',
      header: 'STATUS',
      accessor: 'status',
      minWidth: '130px',
      headerClassName: 'whitespace-nowrap',
      cellClassName: 'whitespace-nowrap',
      render: (row) => {
        if (row.status === 'APPROVED') {
          return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#DCFCE7] text-[#008236] whitespace-nowrap font-inter leading-4">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#008236]" />
              Approved
            </span>
          );
        }
        if (row.status === 'REJECTED') {
          return (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#FEE2E2] text-[#E7000B] whitespace-nowrap font-inter leading-4">
              <XCircle className="w-3.5 h-3.5 text-[#E7000B]" />
              Rejected
            </span>
          );
        }
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-normal rounded-full bg-[#FEF3C7] text-[#D97706] whitespace-nowrap font-inter leading-4">
            <Clock className="w-3.5 h-3.5 text-[#D97706]" />
            Pending
          </span>
        );
      }
    },
    {
      id: 'actions',
      header: 'ACTIONS',
      minWidth: '80px',
      headerClassName: 'whitespace-nowrap flex justify-center text-center',
      cellClassName: 'whitespace-nowrap flex justify-center text-center',
      render: (row) => (
        <div
          onClick={() => handleViewDetails(row)}
          className="flex justify-center items-center cursor-pointer"
          title="View Request Details"
        >
          <button
            type="button"
            className="flex items-center justify-center p-1.5 hover:bg-gray-100 rounded-lg text-[#7E6F67] hover:text-[#008236] transition-colors cursor-pointer"
          >
            <ViewIcon width={20} height={20} />
          </button>
        </div>
      )
    }
  ];

  const itemsPerPage = 10;
  const paginatedData = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.max(1, Math.ceil(filteredRequests.length / itemsPerPage));

  return (
    <div className="px-6 py-4 w-full h-full overflow-y-auto hide-scrollbar bg-background-color font-inter">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Title
          title="Product Requests"
          des="Review & approve product, category and subcategory requests submitted by stores"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
        <div className="bg-white p-4 border border-gray-200 rounded-2xl flex flex-col justify-between">
          <span className="font-inter font-normal text-sm text-[#4A5565] leading-5">Total Requests</span>
          <span className="font-inter font-bold text-2xl leading-8 text-dark mt-2">{stats.total}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded-2xl flex flex-col justify-between">
          <span className="font-inter font-normal text-sm text-[#4A5565] leading-5">Pending Approval</span>
          <span className="font-inter font-bold text-2xl leading-8 text-[#D97706] mt-2">{stats.pending}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded-2xl flex flex-col justify-between">
          <span className="font-inter font-normal text-sm text-[#4A5565] leading-5">Approved</span>
          <span className="font-inter font-bold text-2xl leading-8 text-[#00A63E] mt-2">{stats.approved}</span>
        </div>
        <div className="bg-white p-4 border border-gray-200 rounded-2xl flex flex-col justify-between">
          <span className="font-inter font-normal text-sm text-[#4A5565] leading-5">Rejected</span>
          <span className="font-inter font-bold text-2xl leading-8 text-[#E7000B] mt-2">{stats.rejected}</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 flex items-center gap-3 flex-wrap mt-6 shadow-xs">
        <div className="flex-1 min-w-60 px-4 py-2 flex gap-3 items-center border rounded-xl border-gray-200 bg-white">
          <SearchIcon width={16} height={16} stroke="#99A1AF" />
          <input
            type="text"
            placeholder="Search by ID, product, category, or store..."
            className="w-full outline-none bg-transparent text-sm font-inter text-dark placeholder:text-[#99A1AF]"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* Status Dropdown Filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-dark focus:outline-none focus:border-gray-400 cursor-pointer min-w-40 font-inter"
          >
            <option value="All Status">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
          <ChevronDown width={16} height={16} stroke="#000" className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className="mt-4 w-full overflow-x-auto">
        <DataTable
          data={paginatedData}
          columns={columns}
          showPagination={true}
          currentPage={currentPage}
          totalPages={totalPages}
          totalResults={filteredRequests.length}
          onPageChange={setCurrentPage}
          rowsPerPage={itemsPerPage}
          emptyMessage="No product or category requests found"
          maxHeight="600px"
          hideScrollBar={false}
        />
      </div>
    </div>
  );
};

export default ProductRequests;
