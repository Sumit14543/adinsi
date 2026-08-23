import React, { useCallback, useEffect, useState } from 'react'
import Title from '../../../components/DeshBoardComponents/common/Title'
import Filter from '../../../components/DeshBoardComponents/common/Filter';
import DataTable from '../../../components/DeshBoardComponents/DataTable';
import { PhoneIcon, LocationIcon, PlusIcon } from '../../../assets/SvgIcons/SvgIcons';
import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import HeaderButton from '../../../components/DeshBoardComponents/common/HeaderButton';
import { toast } from 'sonner';
import Skeleton from '../../../components/DeshBoardComponents/common/Skeleton';
import { GetSuppliers, UpdateSupplierStatus } from '../../../lib/CS_Api';
import { getApiError } from '../../../lib/error';

const Suppliers = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [suppliersData, setSuppliersData] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [togglingId, setTogglingId] = useState(null);
  const navigate = useNavigate();
  const rowsPerPage = 10;

  const fetchData = useCallback(async (page) => {
    setLoading(true);
    try {
      const response = await GetSuppliers({ page, length: rowsPerPage });
      const payload = response.data;
      setSuppliersData(payload.data || []);
      setTotalResults(payload.recordsFiltered ?? payload.recordsTotal ?? 0);
    } catch (error) {
      console.error('Failed to fetch suppliers:', error);
      toast.error(getApiError(error, 'Failed to load suppliers'));
      setSuppliersData([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(currentPage);
  }, [fetchData, currentPage]);

  const handleSearch = (value) => {
    setSearchTerm(value || '');
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const activeCount = suppliersData.filter((s) => s.is_active).length;
  const inactiveCount = suppliersData.filter((s) => !s.is_active).length;

  const tabs = [
    { id: 'all', label: 'All', count: suppliersData.length },
    { id: 'active', label: 'Active', count: activeCount },
    { id: 'inactive', label: 'Inactive', count: inactiveCount },
  ];

  const badge = [
    {
      title: "Total Suppliers",
      value: totalResults,
    },
    {
      title: "Active Suppliers",
      value: activeCount,
    },
    {
      title: "Inactive Suppliers",
      value: inactiveCount,
    },
    {
      title: "Total Purchases",
      value: suppliersData.reduce((sum, s) => sum + (s.total_purchase || 0), 0),
    },
  ];

  const getvalueColor = (title) => {
    switch (title) {
      case "Total Suppliers":
        return "text-dark";
      case "Active Suppliers":
        return "text-[#00A63E]";
      case "Inactive Suppliers":
        return "text-[#4A5565]";
      case "Total Purchases":
        return "text-[#9810FA]";
      default:
        return 'text-dark';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount || 0);
  };

  const handleViewDetails = (row) => {
    navigate('/dashboard/suppliers-details', { state: { supplier_slug: row.supp_slug } });
  };

  const handleStatusToggle = async (row) => {
    const newStatus = !row.is_active;
    setTogglingId(row.id);
    try {
      const response = await UpdateSupplierStatus(row.supp_slug, { is_active: newStatus });
      const message = response.data?.message || 'Supplier status updated successfully.';
      setSuppliersData(prev => prev.map(s => s.id === row.id ? { ...s, is_active: newStatus } : s));
      toast.success(message);
    } catch (error) {
      console.error('Failed to update supplier status:', error);
      toast.error(getApiError(error, 'Failed to update supplier status'));
    } finally {
      setTogglingId(null);
    }
  };

  const filteredSuppliers = suppliersData.filter(item => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' ||
      item.supp_name?.toLowerCase().includes(q) ||
      item.supp_email?.toLowerCase().includes(q) ||
      item.supp_mobile?.includes(searchTerm);

    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'active' && item.is_active) ||
      (activeTab === 'inactive' && !item.is_active);

    return matchesSearch && matchesTab;
  });

  const totalPages = Math.ceil(totalResults / rowsPerPage) || 1;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const columns = [
    {
      id: 'supplier',
      header: 'Supplier',
      accessor: 'supp_name',
      minWidth: '200px',
      cellClassName: "text-sm pl-3 font-medium text-gray-900",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex flex-col min-w-0">
          <span className="font-inter font-medium text-sm text-dark leading-5 truncate" title={row.supp_name}>{row.supp_name || 'N/A'}</span>
          <span className="font-inter font-normal text-[#7E6F67] text-[12px] leading-4 truncate">{row.supplier_scope ? row.supplier_scope.replaceAll('_', ' ').toLowerCase() : 'N/A'}</span>
        </div>
      )
    },
    {
      id: 'location',
      header: 'Location',
      accessor: 'supp_city',
      minWidth: '130px',
      cellClassName: "px-0",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className='flex items-start gap-2'>
          <LocationIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
          <div className="flex flex-col">
            <span className='font-inter font-normal text-sm text-[#7E6F67]'>{row.supp_city || 'N/A'},</span>
            <span className="font-inter font-normal text-sm text-[#7E6F67]">{row.supp_pin || 'N/A'}</span>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      header: 'Contact',
      accessor: 'contact',
      minWidth: '180px',
      cellClassName: "",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex gap-2">
          <PhoneIcon width={14} height={14} stroke={'#7E6F67'} className="mt-1 flex-shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className='flex items-center gap-2'>
              <div className={`w-1.75 h-1.75 ${row?.supp_mobile_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>{row.supp_mobile || 'N/A'}</p>
            </span>
            <span className='flex items-center gap-2'>
              <div className={`w-1.75 h-1.75 ${row?.supp_email_verified ? 'bg-green ' : 'bg-red-500'} rounded-full `}></div>
              <p className='font-inter font-normal text-sm text-[#7E6F67] leading-5'>
                {row.supp_email ? (row.supp_email.length > 14 ? `${row.supp_email.substring(0, 14)}...` : row.supp_email) : 'N/A'}
              </p>
            </span>
          </div>
        </div>
      )
    },
    {
      id: 'gst',
      header: 'GST Number',
      accessor: 'supp_gst',
      minWidth: '170px',
      cellClassName: "",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex justify-center">
          <span className="font-inter font-medium text-sm text-dark truncate" title={row.supp_gst}>{row.supp_gst || 'N/A'}</span>
        </div>
      )
    },
    {
      id: 'purchases',
      header: 'Purchases',
      accessor: 'total_purchase',
      minWidth: '100px',
      cellClassName: "",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex justify-center">
          <span className="font-inter font-medium text-sm text-dark">{formatCurrency(row.total_purchase)}</span>
        </div>
      )
    },
    {
      id: 'status',
      header: 'Status',
      accessor: 'is_active',
      minWidth: '80px',
      headerClassName: "items-center flex justify-center",
      cellClassName: "flex items-center justify-center",
      render: (row) => (
        <button
          type="button"
          onClick={() => handleStatusToggle(row)}
          disabled={togglingId === row.id}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            row.is_active ? 'bg-green' : 'bg-gray-300'
          } ${togglingId === row.id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          title={row.is_active ? 'Active' : 'Inactive'}
        >
          <span
            className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
              row.is_active ? 'translate-x-[22px]' : 'translate-x-[3px]'
            }`}
          />
        </button>
      )
    },
    {
      id: 'actions',
      header: 'Actions',
      accessor: 'actions',
      minWidth: '80px',
      cellClassName: "flex justify-center text-center",
      headerClassName: "flex justify-center",
      render: (row) => (
        <div className="flex justify-center">
          <button
            onClick={() => handleViewDetails(row)}
            className="text-dark border flex items-center gap-2 border-gray-200 px-4 py-1.5 rounded-xl hover:bg-gray-50 transition-colors text-sm"
          >
            <Eye width={16} height={16} />
            View
          </button>
        </div>
      )
    }
  ];

  const handleAdd = () => {
    navigate('/dashboard/suppliers-add-edit');
  };

  return (
    <div className='w-full h-full px-5 py-3 overflow-y-auto hide-scrollbar gap-4 flex flex-col bg-gray-100'>
      {/* Header */}
      <div className='flex items-center justify-between px-4'>
        <Title title={'Suppliers'} des={'Manage supplier database and relationships'} />
        <HeaderButton
          title={'Add Supplier'}
          icon={<PlusIcon width={16} height={16} />}
          className={'bg-[#00C900] rounded-2xl px-4'}
          titleClass={'text-white font-normal text-sm leading-5'}
          hoverClass='hover:bg-green-600'
          onClick={() => handleAdd()}
        />
      </div>

      {/* Status Cards */}
      <div className='grid grid-cols-4 gap-4 mt-4'>
        {badge.map((item, index) => (
          <div key={index} className='bg-white flex flex-col justify-between px-6 py-3 gap-2 w-full border-2 rounded-2xl border-gray-200'>
            <h1 className='font-normal text-[#4A5565] text-sm leading-5'>{item?.title}</h1>
            <p className={`font-bold text-2xl leading-8 ${getvalueColor(item.title)}`}>
              {item.title === "Total Purchases" ? `₹${item.value.toLocaleString()}` : item.value}
            </p>
          </div>
        ))}
      </div>

      <Filter 
        tabs={tabs}
        defaultTab="all"
        onFilterChange={(filters) => handleTabChange(filters.tab)}
        onSearch={handleSearch}
        showSearch={true}
        searchPlaceholder="Search suppliers..."
      />

      {/* Data Table */}
      <div className='mt-2'>
        {loading ? (
          <Skeleton />
        ) : (
          <DataTable
            title="Suppliers List"
            data={filteredSuppliers}
            columns={columns}
            showPagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            totalResults={totalResults}
            onPageChange={handlePageChange}
            emptyMessage="No suppliers found"
            rowsPerPage={rowsPerPage}
            maxHeight="600px"
          />
        )}
      </div>
    </div>
  )
}

export default Suppliers;
